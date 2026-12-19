#!/usr/bin/env python3
"""Audit content sections of suweiwei-notes using Python stdlib only.

Audits:
  - notes/
  - ros2/docs/
  - ros2/project_docs/

Reports:
  - file counts and byte totals per section and extension
  - forbidden / risky files (.pdf, .env, .key, .pem, certificates, etc.)
  - secret pattern scanning (separating real-looking secrets from known benign
    tutorial placeholders / UUID substrings)
  - Markdown syntax coverage counts & per-file hits:
      * mermaid fenced blocks
      * LaTeX display ($$...$$, \\[...\\]) and inline ($...$, \\(...\\)) math
      * GFM alerts (NOTE, TIP, IMPORTANT, WARNING, CAUTION)
      * task lists and tables
      * fenced code block language counts
  - image reference auditing:
      * relative image refs that resolve vs missing
      * unencoded spaces in relative image refs
      * non-web local image paths (file:///, Windows drive paths)
      * unreferenced image assets
  - file:/// link auditing grouped by target prefix

Exits non-zero if forbidden files, unclassified/real secret hits, or broken
relative image refs inside ros2/docs or ros2/project_docs are found.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any
from urllib.parse import unquote

DEFAULT_SECTIONS = ("notes", "ros2/docs", "ros2/project_docs")

FORBIDDEN_EXTENSIONS = {
    ".pdf",
    ".key",
    ".pem",
    ".p12",
    ".pfx",
    ".jks",
    ".keystore",
    ".der",
    ".crt",
    ".cer",
}

FORBIDDEN_FILENAMES = {
    ".env",
    "id_rsa",
    "id_dsa",
    "id_ecdsa",
    "id_ed25519",
    "credentials.json",
    "service_account.json",
    ".netrc",
    ".npmrc",
    ".pypirc",
}

IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp", ".avif"}

# High-confidence secret patterns.
SECRET_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("private_key_block", re.compile(r"-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----")),
    ("aws_access_key", re.compile(r"\b(?:AKIA|ASIA)[0-9A-Z]{16}\b")),
    ("github_token", re.compile(r"\b(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{20,})\b")),
    ("gitlab_token", re.compile(r"\bglpat-[A-Za-z0-9_-]{20,}\b")),
    ("slack_token", re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b")),
    ("google_api_key", re.compile(r"\bAIza[0-9A-Za-z_-]{35}\b")),
    ("openai_anthropic_key", re.compile(r"\bsk-(?:proj-|ant-|live-|test-)?[A-Za-z0-9_-]{20,}\b")),
    ("stripe_key", re.compile(r"\b(?:sk|rk)_live_[0-9A-Za-z]{20,}\b")),
    ("jwt_token", re.compile(r"\beyJ[A-Za-z0-9_-]{20,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\b")),
    ("bearer_token", re.compile(r"(?i)\bbearer\s+[A-Za-z0-9._\-]{30,}")),
    (
        "hardcoded_secret_assignment",
        re.compile(
            r"(?i)\b(?:api[_-]?key|secret[_-]?key|access[_-]?token|private[_-]?token|client[_-]?secret|aws[_-]?secret[_-]?access[_-]?key)\b"
            r"\s*[:=]\s*['\"]?([A-Za-z0-9/+_=.\-]{16,})['\"]?"
        ),
    ),
]

# Lower-confidence checks reported separately as benign/informational when matched.
INFO_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("email_address", re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")),
    ("cn_mobile_like", re.compile(r"(?<!\d)1[3-9]\d{9}(?!\d)")),
]

BENIGN_EMAILS = {
    "baizhan@163.com",
    "iwen@todo.todo",
    "iwenwiki@163.com",
}

BENIGN_SECRET_VALUES = {
    "your_api_key_here",
    "your-api-key-here",
    "xxxxxxxxxxxxxxxx",
    "replace_with_your_key",
}

HEX_UUID_CONTEXT_RE = re.compile(r"[0-9a-f]{20,}", re.IGNORECASE)
FENCE_OPEN_RE = re.compile(r"^\s{0,3}(`{3,}|~{3,})([^\r\n]*)$")
ZWSP_MERMAID_OPEN_RE = re.compile(r"^[\u200b\u200c\u200d\ufeff]+\s{0,3}(`{3,}|~{3,})\s*mermaid\b", re.IGNORECASE)
MD_LINK_OR_IMG_RE = re.compile(r"(!?)\[((?:\\.|[^\]])*)\]\(((?:\\.|[^()\r\n]|\([^()\r\n]*\))+)\)")
HTML_IMG_SRC_RE = re.compile(r"""<img\b[^>]*?\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))""", re.IGNORECASE)
FILE_URI_RE = re.compile(r"file:///[^\s)\]>\"'`]+", re.IGNORECASE)
ALERT_RE = re.compile(r"^\s*>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$", re.IGNORECASE)
TASK_LIST_RE = re.compile(r"^\s*(?:[-*+]|\d+\.)\s+\[[ xX]\]\s+")
TABLE_SEP_RE = re.compile(r"^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$")
WIN_ABS_PATH_RE = re.compile(r"^[A-Za-z]:[\\/]")
INLINE_CODE_RE = re.compile(r"(`+)(?!`)(.+?)(?<!`)\1")
BRACKET_DISPLAY_MATH_RE = re.compile(r"\\\[.+?\\\]")
PAREN_INLINE_MATH_RE = re.compile(r"\\\(.+?\\\)")
DOLLAR_DISPLAY_SINGLE_RE = re.compile(r"(?<!\\)\$\$(?!\s)(.+?)(?<!\s)\$\$")
# Match $...$ that is not $$, not escaped \$, not whitespace-padded inside, and
# avoids matching currency pairs like "$10 and $20" by rejecting leading/trailing
# pure digit currency tokens when there is no LaTeX cue.
DOLLAR_INLINE_RE = re.compile(r"(?<![\\$])\$(?!\$|\s)([^$\r\n]+?)(?<!\s|\$)\$(?!\$)")
LATEX_CUE_RE = re.compile(r"[\\^_{}=+\-*/<>()\[\]|]|^[A-Za-z]$|^[A-Za-z][A-Za-z0-9]*$")


def is_forbidden_file(path: Path) -> str | None:
    name_lower = path.name.lower()
    suffix_lower = path.suffix.lower()
    if suffix_lower in FORBIDDEN_EXTENSIONS:
        return f"forbidden_extension:{suffix_lower}"
    if name_lower in FORBIDDEN_FILENAMES or name_lower.startswith(".env."):
        return f"forbidden_filename:{path.name}"
    return None


def strip_inline_code(line: str) -> str:
    return INLINE_CODE_RE.sub("", line)


def parse_md_target(raw: str) -> str:
    """Extract URL/path target from a Markdown link/image destination."""
    s = raw.strip()
    if s.startswith("<"):
        end = s.find(">")
        if end != -1:
            return s[1:end].strip()
    # Handle optional title ("title" or 'title') at the end.
    title_match = re.match(r"""^(.*?)\s+(?:"[^"]*"|'[^']*')\s*$""", s)
    if title_match:
        return title_match.group(1).strip()
    return s


def strip_query_fragment(target: str) -> str:
    return target.split("#", 1)[0].split("?", 1)[0]


def is_remote_target(target: str) -> bool:
    low = target.lower()
    return low.startswith(("http://", "https://", "data:", "mailto:", "tel:", "#"))


def is_local_abs_target(target: str) -> bool:
    low = target.lower()
    return low.startswith("file://") or bool(WIN_ABS_PATH_RE.match(target)) or target.startswith("/")


def classify_file_uri(uri: str) -> str:
    norm = unquote(uri).replace("\\", "/")
    low = norm.lower()
    for marker, label in (
        ("pdf_reader/docs/", "pdf_reader/docs"),
        ("pdf_reader/project_docs/", "pdf_reader/project_docs"),
        ("pdf_reader/_extracted_raw/", "pdf_reader/_extracted_raw"),
        ("pdf_reader/ros2_ws/", "pdf_reader/ros2_ws"),
        ("pdf_reader/scripts/", "pdf_reader/scripts"),
        ("ros2_ws/", "ros2_ws"),
        ("_extracted_raw/", "_extracted_raw"),
    ):
        if marker in low:
            return label
    m = re.match(r"file:///([a-zA-Z]:/[^/]+)", norm)
    if m:
        return m.group(1)
    return "other"


def is_probably_inline_latex(expr: str) -> bool:
    s = expr.strip()
    if not s:
        return False
    # Reject strings containing spaces that look like plain prose between currency signs
    # e.g. "$5 to $" or "$100, and the other is $".
    if re.search(r"^\d+(?:[.,]\d+)?\s+[A-Za-z\u4e00-\u9fff]", s):
        return False
    if re.search(r"\s+\d+(?:[.,]\d+)?$", s) and "\\" not in s and "^" not in s and "_" not in s:
        return False
    # Reject bash variable expansions or pure punctuation/digits with no math cues.
    if s.startswith(("{", "(")) and not ("\\" in s or "=" in s):
        return False
    if not LATEX_CUE_RE.search(s):
        return False
    # Require either a backslash/subscript/superscript/equals/math op, or short single symbol/var.
    if any(ch in s for ch in ("\\", "^", "_", "=", "{", "}", "+", "*", "/", "<", ">", "|")):
        return True
    return len(s) <= 8 and bool(re.match(r"^[A-Za-z0-9.,\-()\[\]]+$", s))


def redact_match(text: str) -> str:
    if len(text) <= 10:
        return "***"
    return f"{text[:4]}...{text[-4:]}"


def is_benign_secret_hit(pattern_name: str, match_obj: re.Match[str], line: str) -> str | None:
    matched = match_obj.group(0)
    if pattern_name == "hardcoded_secret_assignment":
        val = match_obj.group(1).strip().strip("'\"").lower()
        if (
            val in BENIGN_SECRET_VALUES
            or val.startswith(("xxx", "your", "example", "demo", "test", "dummy", "placeholder", "fake", "paste_"))
            or set(val) <= {"*", ".", "x", "0", "-"}
            or ("<" in line and ">" in line)
        ):
            return "placeholder_assignment"
    if pattern_name == "bearer_token":
        low = matched.lower()
        if any(tok in low for tok in ("example", "placeholder", "your_", "xxxxxx", "abcdef", "123456")):
            return "placeholder_bearer"
    if pattern_name == "openai_anthropic_key":
        low = matched.lower()
        if any(tok in low for tok in ("example", "placeholder", "your", "xxxx", "1234567890")):
            return "placeholder_api_key"
    return None


def audit_secrets_in_text(rel_path: str, lines: list[str]) -> tuple[list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
    real_hits: list[dict[str, Any]] = []
    benign_secret_hits: list[dict[str, Any]] = []
    info_hits: list[dict[str, Any]] = []

    for lineno, line in enumerate(lines, start=1):
        for pat_name, regex in SECRET_PATTERNS:
            for m in regex.finditer(line):
                reason = is_benign_secret_hit(pat_name, m, line)
                entry = {
                    "file": rel_path,
                    "line": lineno,
                    "pattern": pat_name,
                    "preview": redact_match(m.group(0)),
                }
                if reason:
                    entry["reason"] = reason
                    benign_secret_hits.append(entry)
                else:
                    real_hits.append(entry)

        for pat_name, regex in INFO_PATTERNS:
            for m in regex.finditer(line):
                val = m.group(0)
                if pat_name == "email_address":
                    if val.lower() in BENIGN_EMAILS:
                        info_hits.append(
                            {"file": rel_path, "line": lineno, "pattern": pat_name, "value": val, "reason": "tutorial_placeholder_email"}
                        )
                    elif val.lower().startswith("git@") or val.lower().endswith((".example", ".test", ".local", ".todo")):
                        info_hits.append(
                            {"file": rel_path, "line": lineno, "pattern": pat_name, "value": val, "reason": "git_or_placeholder_email"}
                        )
                    elif any(tok in line.lower() for tok in ("example", "placeholder", "user@", "your@", "admin@", "test@")):
                        info_hits.append(
                            {"file": rel_path, "line": lineno, "pattern": pat_name, "value": val, "reason": "example_email"}
                        )
                    else:
                        info_hits.append(
                            {"file": rel_path, "line": lineno, "pattern": pat_name, "value": val, "reason": "review_email"}
                        )
                elif pat_name == "cn_mobile_like":
                    start = max(0, m.start() - 24)
                    end = min(len(line), m.end() + 24)
                    ctx = line[start:end]
                    if HEX_UUID_CONTEXT_RE.search(ctx):
                        info_hits.append(
                            {"file": rel_path, "line": lineno, "pattern": pat_name, "value": val, "reason": "uuid_or_hex_substring"}
                        )
                    else:
                        info_hits.append(
                            {"file": rel_path, "line": lineno, "pattern": pat_name, "value": val, "reason": "review_mobile_like"}
                        )

    return real_hits, benign_secret_hits, info_hits


def audit_markdown_file(
    repo_root: Path,
    md_path: Path,
    section_assets: set[Path],
    referenced_assets: set[Path],
) -> dict[str, Any]:
    rel_path = md_path.relative_to(repo_root).as_posix()
    raw_text = md_path.read_text(encoding="utf-8", errors="replace")
    lines = raw_text.splitlines()

    in_fence = False
    fence_char = ""
    fence_len = 0
    in_display_math = False

    mermaid_blocks = 0
    zwsp_mermaid_blocks = 0
    code_fence_langs: Counter[str] = Counter()
    latex_display_blocks = 0
    latex_inline_hits = 0
    alert_counts: Counter[str] = Counter()
    task_items = 0
    table_count = 0

    file_uri_counts: Counter[str] = Counter()
    missing_images: list[dict[str, Any]] = []
    local_abs_images: list[dict[str, Any]] = []
    unencoded_space_images: list[dict[str, Any]] = []
    valid_rel_images = 0

    def handle_image_ref(lineno: int, raw_target: str) -> None:
        nonlocal valid_rel_images
        target = parse_md_target(raw_target)
        if not target or is_remote_target(target):
            return
        if is_local_abs_target(target):
            local_abs_images.append({"file": rel_path, "line": lineno, "target": target})
            return
        if " " in target:
            unencoded_space_images.append({"file": rel_path, "line": lineno, "target": target})
        decoded = unquote(strip_query_fragment(target))
        if not decoded:
            return
        resolved = (md_path.parent / decoded).resolve()
        if resolved.is_file():
            valid_rel_images += 1
            if resolved in section_assets:
                referenced_assets.add(resolved)
        else:
            missing_images.append({"file": rel_path, "line": lineno, "target": target})

    for lineno, line in enumerate(lines, start=1):
        if in_fence:
            close_match = re.match(rf"^\s{{0,3}}{re.escape(fence_char)}{{{fence_len},}}\s*$", line)
            if close_match:
                in_fence = False
                fence_char = ""
                fence_len = 0
            continue

        zwsp_match = ZWSP_MERMAID_OPEN_RE.match(line)
        if zwsp_match:
            zwsp_mermaid_blocks += 1
            fence_token = zwsp_match.group(1)
            in_fence = True
            fence_char = fence_token[0]
            fence_len = len(fence_token)
            continue

        open_match = FENCE_OPEN_RE.match(line)
        if open_match:
            fence_token = open_match.group(1)
            info = open_match.group(2).strip()
            lang = info.split()[0].lower() if info else "(none)"
            code_fence_langs[lang] += 1
            if lang == "mermaid":
                mermaid_blocks += 1
            in_fence = True
            fence_char = fence_token[0]
            fence_len = len(fence_token)
            continue

        # Multi-line display math blocks ($$ ... $$)
        stripped = line.strip()
        if in_display_math:
            if "$$" in stripped:
                in_display_math = False
            continue
        if stripped == "$$":
            in_display_math = True
            latex_display_blocks += 1
            continue
        if stripped.startswith("$$") and not stripped.endswith("$$"):
            in_display_math = True
            latex_display_blocks += 1
            continue

        # Alerts, task lists, tables
        alert_m = ALERT_RE.match(line)
        if alert_m:
            alert_counts[alert_m.group(1).upper()] += 1
        if TASK_LIST_RE.match(line):
            task_items += 1
        if TABLE_SEP_RE.match(line):
            table_count += 1

        clean_line = strip_inline_code(line)

        # file:/// URIs anywhere outside code fences and inline code
        for fm in FILE_URI_RE.finditer(clean_line):
            file_uri_counts[classify_file_uri(fm.group(0))] += 1

        # Markdown images
        for lm in MD_LINK_OR_IMG_RE.finditer(clean_line):
            is_img, _alt, dest = lm.group(1), lm.group(2), lm.group(3)
            if is_img == "!":
                handle_image_ref(lineno, dest)

        # HTML <img> tags
        for hm in HTML_IMG_SRC_RE.finditer(clean_line):
            src = hm.group(1) or hm.group(2) or hm.group(3) or ""
            handle_image_ref(lineno, src)

        # Display math on a single line ($$...$$ or \[...\])
        line_no_disp = clean_line
        for dm in DOLLAR_DISPLAY_SINGLE_RE.finditer(clean_line):
            latex_display_blocks += 1
        line_no_disp = DOLLAR_DISPLAY_SINGLE_RE.sub("", line_no_disp)
        for bm in BRACKET_DISPLAY_MATH_RE.finditer(line_no_disp):
            latex_display_blocks += 1
        line_no_disp = BRACKET_DISPLAY_MATH_RE.sub("", line_no_disp)

        # Inline math ($...$ and \(...\))
        for pm in PAREN_INLINE_MATH_RE.finditer(line_no_disp):
            latex_inline_hits += 1
        line_no_disp = PAREN_INLINE_MATH_RE.sub("", line_no_disp)
        for im in DOLLAR_INLINE_RE.finditer(line_no_disp):
            if is_probably_inline_latex(im.group(1)):
                latex_inline_hits += 1

    real_secrets, benign_secrets, info_hits = audit_secrets_in_text(rel_path, lines)

    return {
        "file": rel_path,
        "bytes": md_path.stat().st_size,
        "lines": len(lines),
        "mermaid_blocks": mermaid_blocks,
        "zwsp_mermaid_blocks": zwsp_mermaid_blocks,
        "latex_display_blocks": latex_display_blocks,
        "latex_inline_hits": latex_inline_hits,
        "code_fence_langs": dict(code_fence_langs),
        "alerts": dict(alert_counts),
        "task_items": task_items,
        "table_count": table_count,
        "valid_rel_images": valid_rel_images,
        "missing_images": missing_images,
        "local_abs_images": local_abs_images,
        "unencoded_space_images": unencoded_space_images,
        "file_uri_counts": dict(file_uri_counts),
        "real_secrets": real_secrets,
        "benign_secrets": benign_secrets,
        "info_hits": info_hits,
    }


def audit_section(repo_root: Path, section_rel: str) -> dict[str, Any]:
    section_dir = repo_root / section_rel
    if not section_dir.is_dir():
        return {
            "section": section_rel,
            "exists": False,
            "error": f"missing directory: {section_dir.as_posix()}",
        }

    all_files = sorted(p for p in section_dir.rglob("*") if p.is_file())
    ext_counts: Counter[str] = Counter()
    forbidden_files: list[dict[str, str]] = []
    pdf_files: list[str] = []
    section_assets: set[Path] = set()
    md_files: list[Path] = []
    total_bytes = 0

    for p in all_files:
        total_bytes += p.stat().st_size
        ext = p.suffix.lower() or "(no_ext)"
        ext_counts[ext] += 1
        rel = p.relative_to(repo_root).as_posix()
        if ext == ".pdf":
            pdf_files.append(rel)
        reason = is_forbidden_file(p)
        if reason:
            forbidden_files.append({"file": rel, "reason": reason})
        if ext in IMAGE_EXTENSIONS:
            section_assets.add(p.resolve())
        if ext == ".md":
            md_files.append(p)

    referenced_assets: set[Path] = set()
    code_langs: Counter[str] = Counter()
    alerts: Counter[str] = Counter()
    file_uris: Counter[str] = Counter()
    mermaid_files: list[dict[str, Any]] = []
    zwsp_mermaid_files: list[dict[str, Any]] = []
    latex_display_files: list[dict[str, Any]] = []
    latex_inline_files: list[dict[str, Any]] = []
    missing_image_by_file: dict[str, int] = {}
    local_abs_image_by_file: dict[str, int] = {}
    unencoded_space_by_file: dict[str, int] = {}
    real_secrets: list[dict[str, Any]] = []
    benign_secrets: list[dict[str, Any]] = []
    info_hits: list[dict[str, Any]] = []

    mermaid_total = 0
    zwsp_mermaid_total = 0
    latex_display_total = 0
    latex_inline_total = 0
    task_items_total = 0
    tables_total = 0
    valid_rel_images_total = 0
    missing_images_total = 0
    local_abs_images_total = 0
    unencoded_space_total = 0

    for md_path in md_files:
        r = audit_markdown_file(repo_root, md_path, section_assets, referenced_assets)
        mermaid_total += r["mermaid_blocks"]
        zwsp_mermaid_total += r["zwsp_mermaid_blocks"]
        latex_display_total += r["latex_display_blocks"]
        latex_inline_total += r["latex_inline_hits"]
        task_items_total += r["task_items"]
        tables_total += r["table_count"]
        valid_rel_images_total += r["valid_rel_images"]
        missing_images_total += len(r["missing_images"])
        local_abs_images_total += len(r["local_abs_images"])
        unencoded_space_total += len(r["unencoded_space_images"])

        code_langs.update(r["code_fence_langs"])
        alerts.update(r["alerts"])
        file_uris.update(r["file_uri_counts"])

        if r["mermaid_blocks"]:
            mermaid_files.append({"file": r["file"], "count": r["mermaid_blocks"]})
        if r["zwsp_mermaid_blocks"]:
            zwsp_mermaid_files.append({"file": r["file"], "count": r["zwsp_mermaid_blocks"]})
        if r["latex_display_blocks"]:
            latex_display_files.append({"file": r["file"], "count": r["latex_display_blocks"]})
        if r["latex_inline_hits"]:
            latex_inline_files.append({"file": r["file"], "count": r["latex_inline_hits"]})
        if r["missing_images"]:
            missing_image_by_file[r["file"]] = len(r["missing_images"])
        if r["local_abs_images"]:
            local_abs_image_by_file[r["file"]] = len(r["local_abs_images"])
        if r["unencoded_space_images"]:
            unencoded_space_by_file[r["file"]] = len(r["unencoded_space_images"])

        real_secrets.extend(r["real_secrets"])
        benign_secrets.extend(r["benign_secrets"])
        info_hits.extend(r["info_hits"])

    unreferenced_assets = sorted(
        p.relative_to(repo_root).as_posix() for p in (section_assets - referenced_assets)
    )

    info_by_reason = Counter(h["reason"] for h in info_hits)

    return {
        "section": section_rel,
        "exists": True,
        "total_files": len(all_files),
        "total_bytes": total_bytes,
        "markdown_files": len(md_files),
        "image_files": len(section_assets),
        "extension_counts": dict(sorted(ext_counts.items())),
        "pdf_count": len(pdf_files),
        "pdf_files": pdf_files,
        "forbidden_file_count": len(forbidden_files),
        "forbidden_files": forbidden_files,
        "real_secret_count": len(real_secrets),
        "real_secrets": real_secrets,
        "benign_secret_count": len(benign_secrets),
        "benign_secrets": benign_secrets,
        "info_hit_counts": dict(sorted(info_by_reason.items())),
        "info_hits_review": [h for h in info_hits if h["reason"].startswith("review_")],
        "mermaid": {
            "total_blocks": mermaid_total,
            "file_count": len(mermaid_files),
            "files": mermaid_files,
            "zwsp_prefixed_blocks": zwsp_mermaid_total,
            "zwsp_prefixed_files": zwsp_mermaid_files,
        },
        "latex": {
            "display_blocks": latex_display_total,
            "display_file_count": len(latex_display_files),
            "display_files": latex_display_files,
            "inline_hits": latex_inline_total,
            "inline_file_count": len(latex_inline_files),
            "inline_files": latex_inline_files,
        },
        "gfm": {
            "alerts": dict(sorted(alerts.items())),
            "task_items": task_items_total,
            "tables": tables_total,
        },
        "code_fence_langs": dict(code_langs.most_common()),
        "images": {
            "valid_relative_refs": valid_rel_images_total,
            "missing_relative_refs": missing_images_total,
            "missing_by_file": missing_image_by_file,
            "local_abs_refs": local_abs_images_total,
            "local_abs_by_file": local_abs_image_by_file,
            "unencoded_space_refs": unencoded_space_total,
            "unencoded_space_by_file": unencoded_space_by_file,
            "unreferenced_assets": unreferenced_assets,
        },
        "file_uris": {
            "total": sum(file_uris.values()),
            "by_prefix": dict(sorted(file_uris.items())),
        },
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit suweiwei-notes content directories.")
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="Repository root directory (default: parent of scripts/).",
    )
    parser.add_argument(
        "--sections",
        nargs="+",
        default=list(DEFAULT_SECTIONS),
        help="Relative content section paths to audit.",
    )
    parser.add_argument(
        "--output",
        "-o",
        type=Path,
        default=None,
        help="Optional path to write the JSON summary file.",
    )
    parser.add_argument(
        "--stdout",
        action="store_true",
        help="Also print JSON to stdout when --output is specified.",
    )
    parser.add_argument(
        "--strict-images",
        action="store_true",
        help="Fail if any section (including legacy notes/) has missing relative image refs.",
    )
    args = parser.parse_args(argv)

    repo_root = args.root.resolve()
    sections_report = [audit_section(repo_root, sec) for sec in args.sections]

    totals = {
        "total_files": sum(s.get("total_files", 0) for s in sections_report),
        "total_bytes": sum(s.get("total_bytes", 0) for s in sections_report),
        "markdown_files": sum(s.get("markdown_files", 0) for s in sections_report),
        "image_files": sum(s.get("image_files", 0) for s in sections_report),
        "pdf_count": sum(s.get("pdf_count", 0) for s in sections_report),
        "forbidden_file_count": sum(s.get("forbidden_file_count", 0) for s in sections_report),
        "real_secret_count": sum(s.get("real_secret_count", 0) for s in sections_report),
        "mermaid_blocks": sum(s.get("mermaid", {}).get("total_blocks", 0) for s in sections_report),
        "zwsp_mermaid_blocks": sum(
            s.get("mermaid", {}).get("zwsp_prefixed_blocks", 0) for s in sections_report
        ),
        "latex_display_blocks": sum(s.get("latex", {}).get("display_blocks", 0) for s in sections_report),
        "latex_inline_hits": sum(s.get("latex", {}).get("inline_hits", 0) for s in sections_report),
        "missing_relative_image_refs": sum(
            s.get("images", {}).get("missing_relative_refs", 0) for s in sections_report
        ),
        "local_abs_image_refs": sum(
            s.get("images", {}).get("local_abs_refs", 0) for s in sections_report
        ),
        "unencoded_space_image_refs": sum(
            s.get("images", {}).get("unencoded_space_refs", 0) for s in sections_report
        ),
        "file_uri_total": sum(s.get("file_uris", {}).get("total", 0) for s in sections_report),
    }

    ros2_broken_imgs = sum(
        s.get("images", {}).get("missing_relative_refs", 0)
        for s in sections_report
        if s["section"].startswith("ros2/")
    )
    ros2_real_secrets = sum(
        s.get("real_secret_count", 0)
        for s in sections_report
        if s["section"].startswith("ros2/")
    )
    missing_sections = [s["section"] for s in sections_report if not s.get("exists")]

    passed = (
        not missing_sections
        and totals["pdf_count"] == 0
        and totals["forbidden_file_count"] == 0
        and totals["real_secret_count"] == 0
        and ros2_broken_imgs == 0
        and (not args.strict_images or totals["missing_relative_image_refs"] == 0)
    )

    report = {
        "repo_root": repo_root.as_posix(),
        "passed": passed,
        "checks": {
            "missing_sections": missing_sections,
            "zero_pdf_files": totals["pdf_count"] == 0,
            "zero_forbidden_files": totals["forbidden_file_count"] == 0,
            "zero_real_secrets": totals["real_secret_count"] == 0,
            "ros2_zero_real_secrets": ros2_real_secrets == 0,
            "zero_ros2_broken_images": ros2_broken_imgs == 0,
        },
        "totals": totals,
        "sections": sections_report,
    }

    payload = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output is not None:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(payload, encoding="utf-8")
        if args.stdout:
            sys.stdout.buffer.write(payload.encode("utf-8"))
    else:
        sys.stdout.buffer.write(payload.encode("utf-8"))

    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
