import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import katex from 'katex';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(REPO_ROOT, 'dist');
const THEME_DIR = path.join(REPO_ROOT, 'theme');
const NOTES_DIR = path.join(REPO_ROOT, 'notes');
const ROS2_DOCS_DIR = path.join(REPO_ROOT, 'ros2', 'docs');
const ROS2_PROJ_DIR = path.join(REPO_ROOT, 'ros2', 'project_docs');

const SITE_TITLE = '苏炜炜的个人记录';
const SITE_DESC = '个人研发经验、架构沉淀与 ROS 2 巡检机器人全栈学习归档站';
const REPO_URL = 'https://github.com/dddd56656/suweiwei-notes';
const SITE_BASE = process.env.SITE_BASE || '/suweiwei-notes/';

const LANG_ALIASES = {
  py: 'python',
  python3: 'python',
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  shellsession: 'bash',
  console: 'bash',
  ps1: 'powershell',
  pwsh: 'powershell',
  cmd: 'dos',
  bat: 'dos',
  yml: 'yaml',
  'c++': 'cpp',
  cc: 'cpp',
  cxx: 'cpp',
  hpp: 'cpp',
  hh: 'cpp',
  h: 'c',
  html: 'xml',
  htm: 'xml',
  svg: 'xml',
  vue: 'xml',
  xacro: 'xml',
  urdf: 'xml',
  sdf: 'xml',
  launch: 'xml',
  srv: 'properties',
  msg: 'properties',
  action: 'properties',
  gitignore: 'plaintext',
  dockerignore: 'plaintext',
  env: 'plaintext',
  txt: 'plaintext',
  text: 'plaintext',
  log: 'plaintext',
  conf: 'ini',
  cfg: 'ini',
  toml: 'ini',
  dockerfile: 'dockerfile',
  docker: 'dockerfile',
  cmake: 'cmake',
  vim: 'vim',
  vimrc: 'vim',
  md: 'markdown',
  jsonc: 'json',
  json5: 'json',
};

const DISPLAY_LANG_MAP = {
  srv: 'ROS srv',
  msg: 'ROS msg',
  action: 'ROS action',
  gitignore: 'gitignore',
  urdf: 'URDF / XML',
  xacro: 'Xacro / XML',
  sdf: 'SDF / XML',
  cmake: 'CMake',
  cpp: 'C++',
  python: 'Python',
  bash: 'Bash',
  powershell: 'PowerShell',
  yaml: 'YAML',
  json: 'JSON',
  xml: 'XML',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  vue: 'Vue',
  dockerfile: 'Dockerfile',
  sql: 'SQL',
  lua: 'Lua',
  ini: 'INI',
  vim: 'Vim',
  c: 'C',
  java: 'Java',
  go: 'Go',
  rust: 'Rust',
  css: 'CSS',
  scss: 'SCSS',
  markdown: 'Markdown',
  plaintext: 'Text',
  text: 'Text',
};

const ALERT_META = {
  note: {
    label: '说明 Note',
    icon: '<svg class="alert-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm6.5-.25A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>',
  },
  tip: {
    label: '提示 Tip',
    icon: '<svg class="alert-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z"/></svg>',
  },
  important: {
    label: '重要 Important',
    icon: '<svg class="alert-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/></svg>',
  },
  warning: {
    label: '注意 Warning',
    icon: '<svg class="alert-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/></svg>',
  },
  caution: {
    label: '警告 Caution',
    icon: '<svg class="alert-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>',
  },
};

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sha1(str, len = 10) {
  return crypto.createHash('sha1').update(str).digest('hex').slice(0, len);
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function safeDecode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function naturalCmp(a, b) {
  return a.localeCompare(b, 'zh-CN', { numeric: true, sensitivity: 'base' });
}

function relPrefixFor(route) {
  const parts = route.split('/').filter(Boolean);
  if (parts.length <= 1) return './';
  return '../'.repeat(parts.length - 1);
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d);
    } else if (entry.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

function collectMarkdownFiles(rootDir, { skipDirs = new Set() } = {}) {
  const out = [];
  if (!fs.existsSync(rootDir)) return out;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (skipDirs.has(entry.name)) continue;
        walk(full);
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
        out.push(full);
      }
    }
  }
  walk(rootDir);
  return out;
}

function parseLegacySidebar() {
  const sidebarPath = path.join(REPO_ROOT, '_sidebar.md');
  const map = new Map();
  const groupOrder = [];
  if (!fs.existsSync(sidebarPath)) return { map, groupOrder };
  const lines = fs.readFileSync(sidebarPath, 'utf8').split(/\r?\n/);
  let currentGroup = '其他笔记';
  let order = 0;
  for (const raw of lines) {
    const topMatch = raw.match(/^\*\s+([^\[].+?)\s*$/);
    if (topMatch) {
      currentGroup = topMatch[1].trim();
      if (!groupOrder.includes(currentGroup)) groupOrder.push(currentGroup);
      continue;
    }
    const itemMatch = raw.match(/^\s+\*\s+\[([^\]]+)\]\(([^)]+)\)\s*$/);
    if (itemMatch) {
      const rawTitle = itemMatch[1].trim();
      const rawHref = itemMatch[2].trim().replace(/^\//, '');
      const dateMatch = rawTitle.match(/[（(]更新\s*(\d{4}-\d{2}-\d{2})[）)]\s*$/);
      const updated = dateMatch ? dateMatch[1] : '';
      const cleanTitle = dateMatch ? rawTitle.slice(0, dateMatch.index).trim() : rawTitle;
      map.set(toPosix(rawHref), {
        title: cleanTitle,
        updated,
        group: currentGroup,
        order: order++,
      });
    }
  }
  return { map, groupOrder };
}

function extractTitleFromMarkdown(content, fallback) {
  const lines = content.split(/\r?\n/);
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  for (const line of lines) {
    const cleaned = line.replace(/^[\u200B\uFEFF]+/, '');
    const fm = cleaned.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fm) {
      if (!inFence) {
        inFence = true;
        fenceChar = fm[1][0];
        fenceLen = fm[1].length;
      } else if (fm[1][0] === fenceChar && fm[1].length >= fenceLen && cleaned.trim().replace(/[`~]/g, '') === '') {
        inFence = false;
      }
      continue;
    }
    if (inFence) continue;
    const h1 = line.match(/^#\s+(.+?)\s*#*\s*$/);
    if (h1) {
      return h1[1].replace(/\*\*|__|`|\*|\$/g, '').trim();
    }
  }
  return fallback;
}

function formatFolderLabel(folder) {
  if (!folder || folder === '.') return '总览索引';
  return folder.replace(/^(\d+)_/, '$1 · ');
}

function makeDocSlug(section, relWithinSection) {
  const posix = toPosix(relWithinSection);
  const parsed = path.posix.parse(posix);
  if (section === 'notes') {
    const safeName = parsed.name
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, '-')
      .replace(/^-+|-+$/g, '') || `note-${sha1(posix, 8)}`;
    return `notes/${safeName}.html`;
  }
  if (section === 'ros2-docs') {
    const dirNum = (parsed.dir.match(/^(\d+)_/) || [])[1] || '00';
    const fileTag = (parsed.name.match(/^(00|ref|\d+)/i) || [])[1]?.toLowerCase() || 'doc';
    const hash = sha1(`ros2/docs/${posix}`, 10);
    if (posix === '00_PDF逐句精读总索引.md') return 'ros2/docs/00-index.html';
    return `ros2/docs/${dirNum}-${fileTag}-${hash}.html`;
  }
  const fileTag = (parsed.name.match(/^(\d+)/) || [])[1] || 'doc';
  const hash = sha1(`ros2/project_docs/${posix}`, 10);
  if (fileTag === '00') return `ros2/project/00-overview-${hash}.html`;
  return `ros2/project/${fileTag}-${hash}.html`;
}

function estimateReadingMinutes(text) {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 420 + words / 220));
}

function makeExcerpt(rawMd, maxLen = 220) {
  const stripped = rawMd
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/^>\s*(\[![A-Z]+\])?\s*/gm, '')
    .replace(/[*_`~>|#:-]{2,}/g, ' ')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (stripped.length <= maxLen) return stripped;
  return stripped.slice(0, maxLen).trim() + '…';
}

function slugifyHeading(text, usedSet, fallbackIndex) {
  const cleaned = text
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
  let base = cleaned || `sec-${fallbackIndex}`;
  // Avoid huge IDs for long headings
  if (base.length > 64) base = base.slice(0, 48).replace(/-+$/g, '') + '-' + sha1(text, 6);
  let id = base;
  let n = 2;
  while (usedSet.has(id)) {
    id = `${base}-${n++}`;
  }
  usedSet.add(id);
  return id;
}

// ---------- Markdown-it plugins ----------

function installBrRule(md) {
  md.inline.ruler.before('escape', 'safe_br', (state, silent) => {
    const pos = state.pos;
    if (state.src.charCodeAt(pos) !== 0x3c /* < */) return false;
    const match = state.src.slice(pos).match(/^<br\s*\/?>/i);
    if (!match) return false;
    if (!silent) {
      const tok = state.push('html_inline_safe_br', '', 0);
      tok.content = '<br>';
    }
    state.pos += match[0].length;
    return true;
  });
  md.renderer.rules.html_inline_safe_br = () => '<br>';
}

function installMissingImgRules(md) {
  const renderCard = (rawJson, isBlock) => {
    let info = { label: '未知图片', reason: 'missing' };
    try {
      info = JSON.parse(Buffer.from(rawJson, 'base64url').toString('utf8'));
    } catch {
      // fallback
    }
    const title = info.reason === 'local-only' ? '本地路径配图（未随仓库上传）' : '原配图暂未随仓库归档';
    const meta = escHtml(info.label || info.alt || 'image');
    const inner =
      `<span class="missing-img-icon" aria-hidden="true">` +
      `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/>` +
      `<path d="m21 15-4.5-4.5L5 21"/></svg></span>` +
      `<span class="missing-img-body"><span class="missing-img-title">${title}</span>` +
      `<span class="missing-img-meta" title="${meta}">${meta}</span></span>`;
    return isBlock
      ? `<figure class="missing-img-card">${inner}</figure>\n`
      : `<span class="missing-img-card missing-img-card--inline">${inner}</span>`;
  };

  md.block.ruler.before('paragraph', 'missing_img_block', (state, startLine, endLine, silent) => {
    const pos = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];
    const line = state.src.slice(pos, max).trim();
    const m = line.match(/^\uE000MISSINGIMG:([A-Za-z0-9_-]+)\uE001$/);
    if (!m) return false;
    if (silent) return true;
    const tok = state.push('missing_img_block', 'figure', 0);
    tok.content = m[1];
    tok.map = [startLine, startLine + 1];
    state.line = startLine + 1;
    return true;
  });

  md.inline.ruler.before('text', 'missing_img_inline', (state, silent) => {
    const pos = state.pos;
    if (state.src.charCodeAt(pos) !== 0xe000) return false;
    const m = state.src.slice(pos).match(/^\uE000MISSINGIMG:([A-Za-z0-9_-]+)\uE001/);
    if (!m) return false;
    if (!silent) {
      const tok = state.push('missing_img_inline', 'span', 0);
      tok.content = m[1];
    }
    state.pos += m[0].length;
    return true;
  });

  md.renderer.rules.missing_img_block = (tokens, idx) => renderCard(tokens[idx].content, true);
  md.renderer.rules.missing_img_inline = (tokens, idx) => renderCard(tokens[idx].content, false);
}

function installKatexRules(md) {
  function isValidInlineOpen(src, pos) {
    const next = src.charCodeAt(pos + 1);
    if (Number.isNaN(next)) return false;
    if (next === 0x20 || next === 0x09 || next === 0x0a || next === 0x0d || next === 0x24) return false;
    return true;
  }

  function isValidInlineClose(src, pos) {
    const prev = src.charCodeAt(pos - 1);
    if (prev === 0x20 || prev === 0x09 || prev === 0x0a || prev === 0x0d) return false;
    const next = src.charCodeAt(pos + 1);
    if (next >= 0x30 && next <= 0x39) return false; // $5$10
    return true;
  }

  md.block.ruler.after('blockquote', 'math_block', (state, startLine, endLine, silent) => {
    const pos = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];
    if (pos + 2 > max) return false;
    if (state.src.slice(pos, pos + 2) !== '$$') return false;

    const rest = state.src.slice(pos + 2, max).trim();
    // Single-line $$ ... $$
    if (rest.endsWith('$$') && rest.length >= 2) {
      if (silent) return true;
      const content = rest.slice(0, -2).trim();
      const tok = state.push('math_block', 'math', 0);
      tok.block = true;
      tok.content = content;
      tok.map = [startLine, startLine + 1];
      state.line = startLine + 1;
      return true;
    }

    let nextLine = startLine;
    let found = false;
    let tail = '';
    while (++nextLine < endLine) {
      const nPos = state.bMarks[nextLine] + state.tShift[nextLine];
      const nMax = state.eMarks[nextLine];
      const lineStr = state.src.slice(nPos, nMax).trim();
      if (lineStr.endsWith('$$')) {
        found = true;
        tail = lineStr.slice(0, -2);
        break;
      }
    }
    if (!found) return false;
    if (silent) return true;

    const lines = [];
    if (rest) lines.push(rest);
    for (let i = startLine + 1; i < nextLine; i++) {
      lines.push(state.src.slice(state.bMarks[i], state.eMarks[i]));
    }
    if (tail.trim()) lines.push(tail);

    const tok = state.push('math_block', 'math', 0);
    tok.block = true;
    tok.content = lines.join('\n').trim();
    tok.map = [startLine, nextLine + 1];
    state.line = nextLine + 1;
    return true;
  }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });

  md.inline.ruler.after('escape', 'math_inline', (state, silent) => {
    const start = state.pos;
    if (state.src.charCodeAt(start) !== 0x24 /* $ */) return false;
    if (state.src.charCodeAt(start + 1) === 0x24) return false; // skip $$
    if (start > 0 && state.src.charCodeAt(start - 1) === 0x5c /* \ */) return false;
    if (!isValidInlineOpen(state.src, start)) return false;

    let pos = start + 1;
    let found = -1;
    while (pos < state.posMax) {
      const ch = state.src.charCodeAt(pos);
      if (ch === 0x5c /* \ */) {
        pos += 2;
        continue;
      }
      if (ch === 0x60 /* ` */) return false;
      if (ch === 0x0a && state.src.charCodeAt(pos + 1) === 0x0a) return false;
      if (ch === 0x24 /* $ */) {
        if (isValidInlineClose(state.src, pos)) {
          found = pos;
          break;
        }
        return false;
      }
      pos++;
    }
    if (found === -1 || found === start + 1) return false;

    const expr = state.src.slice(start + 1, found);
    // Avoid trivial false positives on bare env vars/punctuation
    if (!expr.trim() || /^\d/.test(expr) && /[,.\d\s]+$/.test(expr) && !/[\\^_+=<>*/-]/.test(expr)) {
      return false;
    }

    if (!silent) {
      const tok = state.push('math_inline', 'math', 0);
      tok.markup = '$';
      tok.content = expr;
    }
    state.pos = found + 1;
    return true;
  });

  md.renderer.rules.math_inline = (tokens, idx, _opts, env) => {
    env.hasMath = true;
    try {
      return katex.renderToString(tokens[idx].content, {
        displayMode: false,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return `<code class="math-error">${escHtml(tokens[idx].content)}</code>`;
    }
  };

  md.renderer.rules.math_block = (tokens, idx, _opts, env) => {
    env.hasMath = true;
    try {
      return `<div class="katex-display">${katex.renderToString(tokens[idx].content, {
        displayMode: true,
        throwOnError: false,
        strict: 'ignore',
      })}</div>\n`;
    } catch {
      return `<pre class="math-error"><code>${escHtml(tokens[idx].content)}</code></pre>\n`;
    }
  };
}

function installGfmAlerts(md) {
  md.core.ruler.after('block', 'gfm_alerts', (state) => {
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type !== 'blockquote_open') continue;
      const pOpen = tokens[i + 1];
      const inline = tokens[i + 2];
      if (!pOpen || pOpen.type !== 'paragraph_open' || !inline || inline.type !== 'inline') continue;
      const m = inline.content.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*\r?\n|[ \t]*$)/i);
      if (!m) continue;
      const type = m[1].toLowerCase();
      const meta = ALERT_META[type];
      if (!meta) continue;

      // Find matching blockquote_close
      let depth = 1;
      let closeIdx = i + 1;
      while (closeIdx < tokens.length && depth > 0) {
        if (tokens[closeIdx].type === 'blockquote_open') depth++;
        else if (tokens[closeIdx].type === 'blockquote_close') depth--;
        closeIdx++;
      }
      closeIdx -= 1;

      tokens[i].type = 'alert_open';
      tokens[i].tag = 'div';
      tokens[i].attrSet('class', `markdown-alert markdown-alert-${type}`);
      tokens[i].meta = { alertType: type, meta };
      if (tokens[closeIdx]?.type === 'blockquote_close') {
        tokens[closeIdx].type = 'alert_close';
        tokens[closeIdx].tag = 'div';
      }

      inline.content = inline.content.slice(m[0].length);
      if (inline.children && inline.children.length > 0) {
        const first = inline.children[0];
        if (first.type === 'text') {
          first.content = first.content.replace(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*/i, '');
        }
        // Drop leading softbreak/hardbreak right after marker
        if (
          inline.children.length > 1 &&
          inline.children[0].type === 'text' &&
          inline.children[0].content === '' &&
          (inline.children[1].type === 'softbreak' || inline.children[1].type === 'hardbreak')
        ) {
          inline.children.splice(0, 2);
        } else if (inline.children[0].type === 'text' && inline.children[0].content === '') {
          inline.children.shift();
        }
      }
      // If paragraph is now empty, remove empty <p></p>
      if (!inline.content.trim() && tokens[i + 3]?.type === 'paragraph_close') {
        tokens.splice(i + 1, 3);
      }
    }
  });

  md.renderer.rules.alert_open = (tokens, idx) => {
    const { alertType, meta } = tokens[idx].meta;
    return `<div class="markdown-alert markdown-alert-${alertType}"><p class="markdown-alert-title">${meta.icon}<span>${meta.label}</span></p>\n`;
  };
  md.renderer.rules.alert_close = () => `</div>\n`;
}

function installTaskLists(md) {
  md.core.ruler.after('inline', 'gfm_task_lists', (state) => {
    const tokens = state.tokens;
    for (let i = 2; i < tokens.length; i++) {
      if (
        tokens[i].type === 'inline' &&
        tokens[i - 1].type === 'paragraph_open' &&
        tokens[i - 2].type === 'list_item_open'
      ) {
        const m = tokens[i].content.match(/^\[( |x|X)\]\s+/);
        if (!m) continue;
        const checked = m[1].toLowerCase() === 'x';
        tokens[i - 2].attrJoin('class', 'task-list-item');
        // Mark enclosing bullet_list_open
        for (let j = i - 3; j >= 0; j--) {
          if (tokens[j].type === 'bullet_list_open' || tokens[j].type === 'ordered_list_open') {
            const cls = tokens[j].attrGet('class') || '';
            if (!cls.includes('contains-task-list')) {
              tokens[j].attrJoin('class', 'contains-task-list');
            }
            break;
          }
        }
        tokens[i].content = tokens[i].content.slice(m[0].length);
        const firstChild = tokens[i].children?.[0];
        if (firstChild && firstChild.type === 'text') {
          firstChild.content = firstChild.content.replace(/^\[( |x|X)\]\s+/, '');
        }
        const cb = new state.Token('task_checkbox', 'input', 0);
        cb.meta = { checked };
        tokens[i].children.unshift(cb);
      }
    }
  });
  md.renderer.rules.task_checkbox = (tokens, idx) =>
    `<input class="task-list-item-checkbox" type="checkbox" disabled${tokens[idx].meta.checked ? ' checked' : ''}> `;
}

// ---------- Scanner for Markdown images, <img>, and fragile link destinations ----------

function readBalancedDest(str, startIdx) {
  // str[startIdx] === '('
  let i = startIdx + 1;
  while (i < str.length && (str[i] === ' ' || str[i] === '\t')) i++;
  if (str[i] === '<') {
    const closeAngle = str.indexOf('>', i + 1);
    if (closeAngle === -1) return null;
    const dest = str.slice(i + 1, closeAngle);
    let j = closeAngle + 1;
    while (j < str.length && /\s/.test(str[j])) j++;
    let title = '';
    if (str[j] === '"' || str[j] === "'") {
      const q = str[j];
      const endQ = str.indexOf(q, j + 1);
      if (endQ !== -1) {
        title = str.slice(j + 1, endQ);
        j = endQ + 1;
        while (j < str.length && /\s/.test(str[j])) j++;
      }
    }
    if (str[j] !== ')') return null;
    return { dest, title, endIdx: j };
  }

  let depth = 0;
  let j = i;
  while (j < str.length) {
    const ch = str[j];
    if (ch === '\\' && j + 1 < str.length) {
      j += 2;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      if (depth === 0) break;
      depth--;
    } else if (ch === '\n' || ch === '\r') {
      return null;
    }
    j++;
  }
  if (j >= str.length || str[j] !== ')') return null;
  let inner = str.slice(i, j).trim();
  let title = '';
  const titleMatch = inner.match(/\s+("([^"]*)"|'([^']*)')\s*$/);
  if (titleMatch) {
    title = titleMatch[2] ?? titleMatch[3] ?? '';
    inner = inner.slice(0, titleMatch.index).trim();
  }
  return { dest: inner, title, endIdx: j };
}

function readBracketLabel(str, startIdx) {
  // str[startIdx] === '['
  let depth = 0;
  let i = startIdx;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '\\' && i + 1 < str.length) {
      i += 2;
      continue;
    }
    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) return i;
    } else if (ch === '\n' || ch === '\r') {
      return -1;
    }
    i++;
  }
  return -1;
}

function rewriteInlineOutsideCode(line, onImage, onLink) {
  let out = '';
  let i = 0;
  while (i < line.length) {
    // Skip inline code spans
    if (line[i] === '`') {
      let ticks = 0;
      while (i + ticks < line.length && line[i + ticks] === '`') ticks++;
      const close = line.indexOf('`'.repeat(ticks), i + ticks);
      if (close !== -1) {
        out += line.slice(i, close + ticks);
        i = close + ticks;
        continue;
      }
      out += line.slice(i, i + ticks);
      i += ticks;
      continue;
    }

    // Markdown image ![alt](dest)
    if (line[i] === '!' && line[i + 1] === '[' && (i === 0 || line[i - 1] !== '\\')) {
      const labelEnd = readBracketLabel(line, i + 1);
      if (labelEnd !== -1 && line[labelEnd + 1] === '(') {
        const parsed = readBalancedDest(line, labelEnd + 1);
        if (parsed) {
          const alt = line.slice(i + 2, labelEnd);
          out += onImage(alt, parsed.dest, parsed.title);
          i = parsed.endIdx + 1;
          continue;
        }
      }
    }

    // Standalone HTML <img ...> tag
    if (line[i] === '<' && /^<img\b/i.test(line.slice(i))) {
      const closeTag = line.indexOf('>', i);
      if (closeTag !== -1) {
        const tag = line.slice(i, closeTag + 1);
        const srcM = tag.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const altM = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        if (srcM) {
          const src = srcM[1] ?? srcM[2] ?? srcM[3] ?? '';
          const alt = altM ? (altM[1] ?? altM[2] ?? altM[3] ?? '') : '';
          out += onImage(alt, src, '');
          i = closeTag + 1;
          continue;
        }
      }
    }

    // Wrap fragile file:/// or .md link destinations with spaces/parens
    if (line[i] === '[' && (i === 0 || line[i - 1] !== '!' && line[i - 1] !== '\\')) {
      const labelEnd = readBracketLabel(line, i);
      if (labelEnd !== -1 && line[labelEnd + 1] === '(') {
        const parsed = readBalancedDest(line, labelEnd + 1);
        if (parsed) {
          const label = line.slice(i + 1, labelEnd);
          const replaced = onLink(label, parsed.dest, parsed.title);
          if (replaced !== null) {
            out += replaced;
            i = parsed.endIdx + 1;
            continue;
          }
        }
      }
    }

    out += line[i++];
  }
  return out;
}

function preprocessMarkdown(rawContent, resolveImage) {
  const lines = rawContent.replace(/\r\n?/g, '\n').split('\n');
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;

  for (let idx = 0; idx < lines.length; idx++) {
    let line = lines[idx];
    // Strip stray zero-width spaces before code fences (fixes ai-notes.md Mermaid block)
    const zwStripped = line.replace(/^[\u200B\uFEFF]+(?=\s{0,3}(?:`{3,}|~{3,}))/, '');
    const fm = zwStripped.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fm) {
      if (!inFence) {
        inFence = true;
        fenceChar = fm[1][0];
        fenceLen = fm[1].length;
        lines[idx] = zwStripped;
        continue;
      } else if (fm[1][0] === fenceChar && fm[1].length >= fenceLen && fm[2].trim() === '') {
        inFence = false;
        lines[idx] = zwStripped;
        continue;
      }
    }
    if (inFence) continue;

    lines[idx] = rewriteInlineOutsideCode(
      line,
      (alt, dest, title) => {
        const res = resolveImage(dest, alt);
        if (res.kind === 'external') {
          const safeDest = dest.replace(/ /g, '%20');
          return title ? `![${alt}](<${safeDest}> "${title.replace(/"/g, '\\"')}")` : `![${alt}](<${safeDest}>)`;
        }
        if (res.kind === 'ok') {
          return title
            ? `![${alt}](${res.token} "${title.replace(/"/g, '\\"')}")`
            : `![${alt}](${res.token})`;
        }
        const payload = Buffer.from(
          JSON.stringify({ label: res.label, alt, reason: res.reason }),
          'utf8'
        ).toString('base64url');
        return `\uE000MISSINGIMG:${payload}\uE001`;
      },
      (label, dest, title) => {
        const trimmed = dest.trim();
        const needsWrap =
          (trimmed.startsWith('file://') || /\.md(?:#.*)?$/i.test(trimmed) || /^[A-Za-z]:[\\/]/.test(trimmed)) &&
          /[\s（）()：:]/.test(trimmed);
        if (!needsWrap) return null;
        // Angle brackets in CommonMark cannot contain literal '<' or '>'
        const encoded = trimmed.replace(/ /g, '%20');
        return title
          ? `[${label}](<${encoded}> "${title.replace(/"/g, '\\"')}")`
          : `[${label}](<${encoded}>)`;
      }
    );
  }

  return lines.join('\n');
}

// ---------- Build Execution ----------

function main() {
  const args = new Set(process.argv.slice(2));
  const startedAt = Date.now();

  if (args.has('--serve')) {
    serveDist();
    return;
  }

  if (!fs.existsSync(THEME_DIR)) {
    throw new Error(`Missing theme directory: ${THEME_DIR}`);
  }

  const stats = {
    docsTotal: 0,
    notesCount: 0,
    ros2DocsCount: 0,
    ros2ProjCount: 0,
    imagesCopied: 0,
    imageRefsOk: 0,
    externalImageRefs: 0,
    missingImageRefs: 0,
    missingImageUnique: 0,
    internalLinksRewritten: 0,
    localPathBadges: 0,
    brokenMdLinksNeutralized: 0,
    mermaidPages: 0,
    mathPages: 0,
  };

  // Wipe and recreate dist/
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  ensureDir(DIST_DIR);
  ensureDir(path.join(DIST_DIR, 'assets', 'media'));

  // Copy theme assets
  for (const name of ['styles.css', 'app.js', 'favicon.svg']) {
    const src = path.join(THEME_DIR, name);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing theme asset: ${src}`);
    }
    fs.copyFileSync(src, path.join(DIST_DIR, 'assets', name));
  }

  // Copy KaTeX CSS + fonts (zero CDN)
  const katexDist = path.join(REPO_ROOT, 'node_modules', 'katex', 'dist');
  ensureDir(path.join(DIST_DIR, 'assets', 'katex'));
  fs.copyFileSync(path.join(katexDist, 'katex.min.css'), path.join(DIST_DIR, 'assets', 'katex', 'katex.min.css'));
  copyDirRecursive(path.join(katexDist, 'fonts'), path.join(DIST_DIR, 'assets', 'katex', 'fonts'));

  // Copy standalone Mermaid IIFE bundle (lazy-loaded only on pages with .mermaid)
  const mermaidSrc = path.join(REPO_ROOT, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js');
  if (fs.existsSync(mermaidSrc)) {
    fs.copyFileSync(mermaidSrc, path.join(DIST_DIR, 'assets', 'mermaid.min.js'));
  }

  // Discover all docs
  const { map: sidebarMeta, groupOrder } = parseLegacySidebar();
  const docs = [];
  const usedRoutes = new Set();

  function addDoc(section, fullPath, baseDir, groupFallback) {
    const relWithinSection = toPosix(path.relative(baseDir, fullPath));
    const repoRel = toPosix(path.relative(REPO_ROOT, fullPath));
    const route = makeDocSlug(section, relWithinSection);
    if (usedRoutes.has(route)) {
      throw new Error(`Duplicate output route collision: ${route} for ${repoRel}`);
    }
    usedRoutes.add(route);

    const raw = fs.readFileSync(fullPath, 'utf8');
    const parsed = path.posix.parse(relWithinSection);
    const meta = section === 'notes' ? sidebarMeta.get(repoRel) : null;
    const title = meta?.title || extractTitleFromMarkdown(raw, parsed.name);
    const group =
      meta?.group ||
      (section === 'ros2-docs'
        ? formatFolderLabel(parsed.dir)
        : section === 'ros2-project'
          ? '巡检机器人实战文档'
          : groupFallback);
    const groupKey =
      section === 'ros2-docs'
        ? parsed.dir || '00_index'
        : section === 'ros2-project'
          ? 'project_docs'
          : group;

    docs.push({
      section,
      fullPath,
      repoRel,
      relWithinSection,
      folder: parsed.dir,
      route,
      title,
      group,
      groupKey,
      updated: meta?.updated || '',
      order: meta?.order ?? 9999,
      raw,
      readingMinutes: estimateReadingMinutes(raw),
      hasMermaid: false,
      hasMath: false,
      headings: [],
      toc: [],
      tocCappedNote: '',
      excerpt: makeExcerpt(raw),
      html: '',
    });
  }

  for (const f of collectMarkdownFiles(NOTES_DIR)) {
    addDoc('notes', f, NOTES_DIR, '其他笔记');
  }
  for (const f of collectMarkdownFiles(ROS2_DOCS_DIR, { skipDirs: new Set(['_assets']) })) {
    addDoc('ros2-docs', f, ROS2_DOCS_DIR, 'ROS 2 精读');
  }
  for (const f of collectMarkdownFiles(ROS2_PROJ_DIR)) {
    addDoc('ros2-project', f, ROS2_PROJ_DIR, '巡检机器人实战文档');
  }

  // Sort deterministically within each section
  const notesDocs = docs
    .filter((d) => d.section === 'notes')
    .sort((a, b) => a.order - b.order || naturalCmp(a.title, b.title));
  const ros2Docs = docs
    .filter((d) => d.section === 'ros2-docs')
    .sort((a, b) => {
      if (a.relWithinSection === '00_PDF逐句精读总索引.md') return -1;
      if (b.relWithinSection === '00_PDF逐句精读总索引.md') return 1;
      return naturalCmp(a.relWithinSection, b.relWithinSection);
    });
  const ros2ProjDocs = docs
    .filter((d) => d.section === 'ros2-project')
    .sort((a, b) => naturalCmp(a.relWithinSection, b.relWithinSection));

  const orderedDocs = [...notesDocs, ...ros2Docs, ...ros2ProjDocs];

  stats.docsTotal = orderedDocs.length;
  stats.notesCount = notesDocs.length;
  stats.ros2DocsCount = ros2Docs.length;
  stats.ros2ProjCount = ros2ProjDocs.length;

  // Lookup maps for link rewriting + legacy Docsify redirects
  const docByRepoRel = new Map();
  const docByVirtualRel = new Map();
  const docByBasename = new Map();
  const basenameCounts = new Map();
  const legacyRedirects = {};

  for (const d of orderedDocs) {
    docByRepoRel.set(d.repoRel.toLowerCase(), d);
    if (d.section === 'notes') {
      legacyRedirects[`/${d.repoRel}`] = d.route;
      legacyRedirects[d.repoRel] = d.route;
    } else if (d.section === 'ros2-docs') {
      docByVirtualRel.set(`docs/${d.relWithinSection}`.toLowerCase(), d);
      docByVirtualRel.set(`ros2/docs/${d.relWithinSection}`.toLowerCase(), d);
    } else if (d.section === 'ros2-project') {
      docByVirtualRel.set(`project_docs/${d.relWithinSection}`.toLowerCase(), d);
      docByVirtualRel.set(`ros2/project_docs/${d.relWithinSection}`.toLowerCase(), d);
    }
    const base = path.posix.basename(d.repoRel).toLowerCase();
    basenameCounts.set(base, (basenameCounts.get(base) || 0) + 1);
    docByBasename.set(base, d);
  }
  for (const [k, cnt] of basenameCounts.entries()) {
    if (cnt > 1) docByBasename.delete(k);
  }

  // Media copier cache
  const mediaMap = new Map(); // repoRel -> destFilename
  const missingUniqueSet = new Set();

  function resolveMediaAsset(currentDoc, rawDest, alt = '') {
    const dest = rawDest.trim().replace(/^<|>$/g, '');
    if (!dest) return { kind: 'missing', label: alt || '(empty)', reason: 'missing' };
    if (/^(?:https?:|data:|blob:)/i.test(dest)) {
      stats.externalImageRefs++;
      return { kind: 'external' };
    }
    if (/^[A-Za-z]:[\\/]/.test(dest) || /^file:\/\//i.test(dest)) {
      stats.missingImageRefs++;
      const label = path.win32.basename(dest) || dest;
      missingUniqueSet.add(dest.toLowerCase());
      return { kind: 'missing', label, reason: 'local-only' };
    }

    const cleanDest = safeDecode(dest.split(/[?#]/)[0]).replace(/\\/g, '/');
    const resolved = cleanDest.startsWith('/')
      ? path.resolve(REPO_ROOT, cleanDest.slice(1))
      : path.resolve(path.dirname(currentDoc.fullPath), cleanDest);

    if (
      resolved.startsWith(REPO_ROOT + path.sep) &&
      fs.existsSync(resolved) &&
      fs.statSync(resolved).isFile()
    ) {
      const repoRel = toPosix(path.relative(REPO_ROOT, resolved));
      let destName = mediaMap.get(repoRel);
      if (!destName) {
        const ext = (path.extname(resolved) || '.png').toLowerCase().replace(/[^a-z0-9.]/g, '');
        destName = `${sha1(repoRel, 12)}${ext}`;
        fs.copyFileSync(resolved, path.join(DIST_DIR, 'assets', 'media', destName));
        mediaMap.set(repoRel, destName);
        stats.imagesCopied++;
      }
      stats.imageRefsOk++;
      return { kind: 'ok', token: `__SW_MEDIA__/${destName}` };
    }

    stats.missingImageRefs++;
    const label = path.posix.basename(cleanDest) || cleanDest || alt || 'image';
    missingUniqueSet.add(`${currentDoc.repoRel}::${cleanDest}`.toLowerCase());
    return { kind: 'missing', label, reason: 'missing' };
  }

  function resolveInternalDoc(currentDoc, rawHref) {
    const href = rawHref.trim();
    if (!href || href.startsWith('#')) return { kind: 'keep', href };
    if (/^(?:https?:|mailto:|tel:|data:)/i.test(href)) return { kind: 'external', href };

    // Handle file:/// links
    if (/^file:\/\//i.test(href)) {
      const [pathPart, hashPart] = href.split('#');
      const decoded = safeDecode(pathPart).replace(/^file:\/\/\//i, '').replace(/^file:\/\//i, '').replace(/\\/g, '/');
      const normalized = decoded.replace(/^\/([A-Za-z]:\/)/, '$1');

      const docsMatch = normalized.match(/(?:^|\/)(?:pdf_reader|suweiwei-notes\/ros2)\/(docs\/.+\.md)$/i);
      const projMatch = normalized.match(/(?:^|\/)(?:pdf_reader|suweiwei-notes\/ros2)\/(project_docs\/.+\.md)$/i);
      const notesMatch = normalized.match(/(?:^|\/)suweiwei-notes\/(notes\/.+\.md)$/i);
      const assetMatch = normalized.match(/(?:^|\/)(?:pdf_reader|suweiwei-notes\/ros2)\/(docs\/_assets\/.+)$/i);

      let target = null;
      if (docsMatch) target = docByVirtualRel.get(docsMatch[1].toLowerCase());
      else if (projMatch) target = docByVirtualRel.get(projMatch[1].toLowerCase());
      else if (notesMatch) target = docByRepoRel.get(notesMatch[1].toLowerCase());

      if (target) {
        stats.internalLinksRewritten++;
        return {
          kind: 'internal',
          target,
          hash: hashPart ? safeDecode(hashPart) : '',
        };
      }
      if (assetMatch) {
        const localAsset = path.resolve(REPO_ROOT, 'ros2', assetMatch[1]);
        if (
          localAsset.startsWith(REPO_ROOT + path.sep) &&
          fs.existsSync(localAsset) &&
          fs.statSync(localAsset).isFile()
        ) {
          const repoRel = toPosix(path.relative(REPO_ROOT, localAsset));
          let destName = mediaMap.get(repoRel);
          if (!destName) {
            const ext = (path.extname(localAsset) || '.png').toLowerCase().replace(/[^a-z0-9.]/g, '');
            destName = `${sha1(repoRel, 12)}${ext}`;
            fs.copyFileSync(localAsset, path.join(DIST_DIR, 'assets', 'media', destName));
            mediaMap.set(repoRel, destName);
            stats.imagesCopied++;
          }
          stats.internalLinksRewritten++;
          return {
            kind: 'media-link',
            href: `${relPrefixFor(currentDoc.route)}assets/media/${destName}`,
          };
        }
      }
      stats.localPathBadges++;
      return { kind: 'local-badge', rawPath: normalized };
    }

    // Raw Windows absolute path
    if (/^[A-Za-z]:[\\/]/.test(href)) {
      stats.localPathBadges++;
      return { kind: 'local-badge', rawPath: safeDecode(href) };
    }

    // Relative links
    const [pathPart, hashPart] = href.split('#');
    const decodedPath = safeDecode(pathPart).replace(/\\/g, '/');

    if (/\.md$/i.test(decodedPath)) {
      const resolved = decodedPath.startsWith('/')
        ? path.resolve(REPO_ROOT, decodedPath.slice(1))
        : path.resolve(path.dirname(currentDoc.fullPath), decodedPath);
      const rel = toPosix(path.relative(REPO_ROOT, resolved)).toLowerCase();
      let target = docByRepoRel.get(rel);
      if (!target) {
        // Fallback: check virtual docs/ or project_docs/
        const cleanNoDot = decodedPath.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '').toLowerCase();
        target = docByVirtualRel.get(cleanNoDot) || docByBasename.get(path.posix.basename(decodedPath).toLowerCase());
      }
      if (target) {
        stats.internalLinksRewritten++;
        return {
          kind: 'internal',
          target,
          hash: hashPart ? safeDecode(hashPart) : '',
        };
      }
      stats.brokenMdLinksNeutralized++;
      return { kind: 'broken-md', rawPath: decodedPath };
    }

    // Relative existing image/asset link
    const maybeFile = decodedPath.startsWith('/')
      ? path.resolve(REPO_ROOT, decodedPath.slice(1))
      : path.resolve(path.dirname(currentDoc.fullPath), decodedPath);
    if (
      maybeFile.startsWith(REPO_ROOT + path.sep) &&
      fs.existsSync(maybeFile) &&
      fs.statSync(maybeFile).isFile()
    ) {
      const repoRel = toPosix(path.relative(REPO_ROOT, maybeFile));
      let destName = mediaMap.get(repoRel);
      if (!destName) {
        const ext = (path.extname(maybeFile) || '.bin').toLowerCase().replace(/[^a-z0-9.]/g, '');
        destName = `${sha1(repoRel, 12)}${ext}`;
        fs.copyFileSync(maybeFile, path.join(DIST_DIR, 'assets', 'media', destName));
        mediaMap.set(repoRel, destName);
        stats.imagesCopied++;
      }
      return {
        kind: 'media-link',
        href: `${relPrefixFor(currentDoc.route)}assets/media/${destName}`,
      };
    }

    return { kind: 'keep', href };
  }

  // Build markdown-it instance
  const md = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: false,
    breaks: false,
  });
  md.linkify.set({ fuzzyEmail: false, fuzzyLink: false, fuzzyIP: false });

  // Allow file:/// and Windows drive paths during parsing ONLY so rewrite_links can convert them
  // into internal site routes or non-dead .local-path-badge spans (zero file:// <a> survive!).
  const defaultValidateLink = md.validateLink.bind(md);
  md.validateLink = (url) => {
    const trimmed = String(url || '').trim();
    if (/^file:\/\//i.test(trimmed) || /^[A-Za-z]:[\\/]/.test(trimmed)) return true;
    return defaultValidateLink(url);
  };

  installBrRule(md);
  installMissingImgRules(md);
  installKatexRules(md);
  installGfmAlerts(md);
  installTaskLists(md);

  // Heading slugger + TOC collector
  md.core.ruler.after('inline', 'collect_headings', (state) => {
    const env = state.env;
    if (!env.usedIds) env.usedIds = new Set();
    if (!env.headings) env.headings = [];
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type !== 'heading_open') continue;
      const level = Number(tokens[i].tag.slice(1));
      const inline = tokens[i + 1];
      const text = inline && inline.type === 'inline'
        ? inline.children.filter((c) => c.type === 'text' || c.type === 'code_inline').map((c) => c.content).join('').trim()
        : '';
      const id = slugifyHeading(text, env.usedIds, env.headings.length + 1);
      tokens[i].attrSet('id', id);
      env.headings.push({ level, id, text });
      if (level >= 2 && level <= 4 && inline && inline.type === 'inline') {
        const anchor = new state.Token('heading_anchor_html', 'a', 0);
        anchor.meta = { id };
        inline.children.push(anchor);
      }
    }
  });
  md.renderer.rules.heading_anchor_html = (tokens, idx) =>
    ` <a class="heading-anchor" href="#${escHtml(tokens[idx].meta.id)}" aria-label="章节锚点">#</a>`;

  // Rewrite links + neutralize local file:/// paths cleanly
  md.core.ruler.after('collect_headings', 'rewrite_links', (state) => {
    const env = state.env;
    const currentDoc = env.doc;
    if (!currentDoc) return;
    const relRoot = relPrefixFor(currentDoc.route);

    function walkTokens(tokens) {
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t.children) walkTokens(t.children);
        if (t.type !== 'link_open') continue;
        const href = t.attrGet('href') || '';
        const res = resolveInternalDoc(currentDoc, href);
        if (res.kind === 'external') {
          t.attrSet('target', '_blank');
          t.attrSet('rel', 'noopener noreferrer');
        } else if (res.kind === 'internal') {
          const base = `${relRoot}${res.target.route}`;
          t.attrSet('href', base);
          t.meta = { ...(t.meta || {}), targetDoc: res.target, hashText: res.hash };
        } else if (res.kind === 'media-link') {
          t.attrSet('href', res.href);
        } else if (res.kind === 'local-badge' || res.kind === 'broken-md') {
          const titleMsg =
            res.kind === 'broken-md'
              ? `未找到归档文档：${res.rawPath}`
              : `本地文件引用（未上传至站点）：${res.rawPath}`;
          t.type = 'local_badge_open';
          t.tag = 'span';
          t.attrs = [
            ['class', 'local-path-badge'],
            ['title', titleMsg],
          ];
          // Find matching link_close
          let depth = 1;
          for (let j = i + 1; j < tokens.length; j++) {
            if (tokens[j].type === 'link_open') depth++;
            else if (tokens[j].type === 'link_close') {
              depth--;
              if (depth === 0) {
                tokens[j].type = 'local_badge_close';
                tokens[j].tag = 'span';
                break;
              }
            }
          }
        }
      }
    }
    walkTokens(state.tokens);
  });

  // Table wrapper
  md.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';

  // Image renderer rewriting __SW_MEDIA__/ token to relative assets/media/ path
  const defaultImageRule =
    md.renderer.rules.image ||
    ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts));
  md.renderer.rules.image = (tokens, idx, opts, env, self) => {
    const tok = tokens[idx];
    const src = tok.attrGet('src') || '';
    if (src.startsWith('__SW_MEDIA__/')) {
      const relRoot = env.doc ? relPrefixFor(env.doc.route) : './';
      tok.attrSet('src', `${relRoot}assets/media/${src.slice('__SW_MEDIA__/'.length)}`);
      tok.attrSet('loading', 'lazy');
      tok.attrSet('decoding', 'async');
    } else if (/^https?:\/\//i.test(src)) {
      tok.attrSet('loading', 'lazy');
      tok.attrSet('decoding', 'async');
    }
    return defaultImageRule(tokens, idx, opts, env, self);
  };

  // Code fence renderer (Mermaid + highlight.js + macOS-style header + copy button)
  md.renderer.rules.fence = (tokens, idx, _opts, env) => {
    const tok = tokens[idx];
    const info = tok.info ? tok.info.trim() : '';
    const rawLang = (info.split(/\s+/)[0] || '').toLowerCase();
    const code = tok.content;

    if (rawLang === 'mermaid') {
      env.hasMermaid = true;
      return `<div class="mermaid-wrap"><span class="mermaid-label">Mermaid 图表</span><pre class="mermaid">${escHtml(code.trimEnd())}</pre></div>\n`;
    }

    const mapped = LANG_ALIASES[rawLang] || rawLang || 'plaintext';
    const displayLang =
      DISPLAY_LANG_MAP[rawLang] || DISPLAY_LANG_MAP[mapped] || (rawLang ? rawLang.toUpperCase() : 'Text');

    let highlighted = '';
    try {
      if (mapped !== 'plaintext' && hljs.getLanguage(mapped)) {
        highlighted = hljs.highlight(code, { language: mapped, ignoreIllegals: true }).value;
      } else {
        highlighted = escHtml(code);
      }
    } catch {
      highlighted = escHtml(code);
    }

    return (
      `<div class="code-block" data-lang="${escHtml(displayLang)}">` +
      `<div class="code-header">` +
      `<div class="code-header-left"><span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>` +
      `<span class="code-lang">${escHtml(displayLang)}</span></div>` +
      `<button type="button" class="code-copy-btn" aria-label="复制代码">复制</button>` +
      `</div>` +
      `<pre><code class="hljs language-${escHtml(mapped)}">${highlighted}</code></pre>` +
      `</div>\n`
    );
  };

  // Indented code blocks styled consistently too
  md.renderer.rules.code_block = (tokens, idx) => {
    const code = tokens[idx].content;
    return (
      `<div class="code-block" data-lang="Text">` +
      `<div class="code-header">` +
      `<div class="code-header-left"><span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>` +
      `<span class="code-lang">Text</span></div>` +
      `<button type="button" class="code-copy-btn" aria-label="复制代码">复制</button>` +
      `</div>` +
      `<pre><code class="hljs language-plaintext">${escHtml(code)}</code></pre>` +
      `</div>\n`
    );
  };

  // First pass: render all markdown docs
  for (const doc of orderedDocs) {
    const preprocessed = preprocessMarkdown(doc.raw, (dest, alt) => resolveMediaAsset(doc, dest, alt));
    const env = { doc, hasMermaid: false, hasMath: false, headings: [], usedIds: new Set() };
    doc.html = md.render(preprocessed, env);
    doc.hasMermaid = env.hasMermaid;
    doc.hasMath = env.hasMath;
    doc.headings = env.headings;
    if (doc.hasMermaid) stats.mermaidPages++;
    if (doc.hasMath) stats.mathPages++;

    // Build capped right-hand TOC
    const h23 = doc.headings.filter((h) => h.level === 2 || h.level === 3);
    if (h23.length > 80) {
      const h2Only = doc.headings.filter((h) => h.level === 2);
      if (h2Only.length > 120) {
        doc.toc = h2Only.slice(0, 120);
        doc.tocCappedNote = `目录已精简：共 ${h2Only.length} 个主章节，显示前 120 项（可用 Ctrl+K 检索）`;
      } else {
        doc.toc = h2Only;
        doc.tocCappedNote = `大篇幅文档已自动收起 H3 子标题（共 ${h23.length} 个节点，仅展示 H2）`;
      }
    } else {
      doc.toc = h23;
    }
  }

  stats.missingImageUnique = missingUniqueSet.size;

  // Build grouped sidebar model
  const sidebarGroups = [];

  // 1) notes (grouped by year in _sidebar.md order)
  const noteGroupNames = [];
  for (const g of groupOrder) {
    if (notesDocs.some((d) => d.group === g)) noteGroupNames.push(g);
  }
  for (const d of notesDocs) {
    if (!noteGroupNames.includes(d.group)) noteGroupNames.push(d.group);
  }
  sidebarGroups.push({
    id: 'pillar-notes',
    title: '个人研发笔记',
    count: notesDocs.length,
    children: noteGroupNames.map((gName, idx) => ({
      id: `notes-g-${idx}`,
      title: gName,
      items: notesDocs.filter((d) => d.group === gName),
    })),
  });

  // 2) ros2/docs (grouped by chapter folder)
  const ros2GroupKeys = [];
  for (const d of ros2Docs) {
    if (!ros2GroupKeys.includes(d.groupKey)) ros2GroupKeys.push(d.groupKey);
  }
  sidebarGroups.push({
    id: 'pillar-ros2-docs',
    title: 'ROS 2 精读笔记',
    count: ros2Docs.length,
    children: ros2GroupKeys.map((gk) => {
      const items = ros2Docs.filter((d) => d.groupKey === gk);
      return {
        id: `ros2-${sha1(gk, 6)}`,
        title: items[0].group,
        items,
      };
    }),
  });

  // 3) ros2/project_docs
  sidebarGroups.push({
    id: 'pillar-ros2-proj',
    title: '巡检机器人实战',
    count: ros2ProjDocs.length,
    items: ros2ProjDocs,
  });

  const chevronSvg =
    '<svg class="nav-group-chevron" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg>';

  function renderSidebar(activeDoc, relRoot) {
    const html = sidebarGroups
      .map((pillar) => {
        const isActivePillar =
          (pillar.id === 'pillar-notes' && activeDoc.section === 'notes') ||
          (pillar.id === 'pillar-ros2-docs' && activeDoc.section === 'ros2-docs') ||
          (pillar.id === 'pillar-ros2-proj' && activeDoc.section === 'ros2-project');

        let inner = '';
        if (pillar.children) {
          inner = pillar.children
            .map((sub) => {
              const hasActive = sub.items.some((it) => it.route === activeDoc.route);
              const open = hasActive || (isActivePillar && pillar.id === 'pillar-notes');
              const lis = sub.items
                .map((it) => {
                  const activeCls = it.route === activeDoc.route ? ' is-active' : '';
                  const aria = it.route === activeDoc.route ? ' aria-current="page"' : '';
                  const meta = it.updated ? `<span class="nav-link-meta">${escHtml(it.updated.slice(5))}</span>` : '';
                  return `<li><a class="nav-link${activeCls}" href="${relRoot}${it.route}"${aria}><span class="nav-link-text">${escHtml(it.title)}</span>${meta}</a></li>`;
                })
                .join('');
              return (
                `<section class="nav-group nav-group--nested${open ? '' : ' is-collapsed'}" data-group-id="${sub.id}">` +
                `<button type="button" class="nav-group-toggle" aria-expanded="${open ? 'true' : 'false'}">` +
                `<span class="nav-group-title">${escHtml(sub.title)}</span>` +
                `<span class="nav-group-count">${sub.items.length}</span>` +
                chevronSvg +
                `</button>` +
                `<ul class="nav-list">${lis}</ul>` +
                `</section>`
              );
            })
            .join('');
          return (
            `<section class="nav-group${isActivePillar ? '' : ' is-collapsed'}" data-group-id="${pillar.id}">` +
            `<button type="button" class="nav-group-toggle" aria-expanded="${isActivePillar ? 'true' : 'false'}">` +
            `<span class="nav-group-title">${escHtml(pillar.title)}</span>` +
            `<span class="nav-group-count">${pillar.count}</span>` +
            chevronSvg +
            `</button>` +
            `${inner}` +
            `</section>`
          );
        }

        const lis = pillar.items
          .map((it) => {
            const activeCls = it.route === activeDoc.route ? ' is-active' : '';
            const aria = it.route === activeDoc.route ? ' aria-current="page"' : '';
            return `<li><a class="nav-link${activeCls}" href="${relRoot}${it.route}"${aria}><span class="nav-link-text">${escHtml(it.title)}</span></a></li>`;
          })
          .join('');
        return (
          `<section class="nav-group${isActivePillar ? '' : ' is-collapsed'}" data-group-id="${pillar.id}">` +
          `<button type="button" class="nav-group-toggle" aria-expanded="${isActivePillar ? 'true' : 'false'}">` +
          `<span class="nav-group-title">${escHtml(pillar.title)}</span>` +
          `<span class="nav-group-count">${pillar.count}</span>` +
          chevronSvg +
          `</button>` +
          `<ul class="nav-list">${lis}</ul>` +
          `</section>`
        );
      })
      .join('\n');

    return (
      `<aside id="sidebar" class="sidebar" aria-label="文档目录">` +
      `<div class="sidebar-filter-wrap">` +
      `<input id="sidebar-filter" class="sidebar-filter" type="search" placeholder="筛选目录…" aria-label="筛选目录" autocomplete="off">` +
      `</div>` +
      `<nav id="sidebar-nav" class="sidebar-nav">${html}</nav>` +
      `<p id="sidebar-empty" class="sidebar-empty" hidden>没有匹配的文档标题</p>` +
      `</aside>`
    );
  }

  function renderHead({ title, desc, relRoot, hasMath, extraInlineScript = '', baseHref = '' }) {
    const mathLink = hasMath
      ? `\n  <link rel="stylesheet" href="${relRoot}assets/katex/katex.min.css">`
      : '';
    const baseTag = baseHref ? `\n  <base href="${escHtml(baseHref)}">` : '';
    return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
  <meta charset="UTF-8">${baseTag}
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}">
  <link rel="icon" type="image/svg+xml" href="${relRoot}assets/favicon.svg">
  <link rel="stylesheet" href="${relRoot}assets/styles.css">${mathLink}
  <script>
    (function(){
      window.__SITE_ROOT__ = ${JSON.stringify(relRoot)};
      try {
        var t = localStorage.getItem('sw-notes-theme');
        if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
      } catch (e) {}
    })();
  </script>${extraInlineScript}
</head>`;
  }

  function renderTopbar(activeSection, relRoot) {
    const firstNote = notesDocs[notesDocs.length - 1]?.route || notesDocs[0]?.route || '';
    const firstRos2 = ros2Docs[0]?.route || '';
    const firstProj = ros2ProjDocs[0]?.route || '';

    const link = (href, label, sec) =>
      `<a class="topbar-link${activeSection === sec ? ' is-active' : ''}" href="${relRoot}${href}">${label}</a>`;

    return `<div id="read-progress" class="read-progress" aria-hidden="true"></div>
<header class="topbar">
  <div class="topbar-inner">
    <div class="topbar-left">
      <button id="menu-toggle" class="icon-btn mobile-menu-btn" type="button" aria-label="打开目录" aria-expanded="false" aria-controls="sidebar">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <a class="brand" href="${relRoot}index.html">
        <span class="brand-mark" aria-hidden="true">SW</span>
        <span class="brand-text">${SITE_TITLE}</span>
      </a>
      <nav class="topbar-nav" aria-label="主导航">
        ${link('index.html', '首页', 'home')}
        ${firstNote ? link(firstNote, '研发笔记', 'notes') : ''}
        ${firstRos2 ? link(firstRos2, 'ROS 2 精读', 'ros2-docs') : ''}
        ${firstProj ? link(firstProj, '巡检实战', 'ros2-project') : ''}
      </nav>
    </div>
    <div class="topbar-right">
      <button id="search-trigger" class="search-trigger" type="button" aria-label="全局搜索" data-open-search>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <span class="search-trigger-label">搜索全部笔记…</span>
        <kbd class="search-kbd">Ctrl K</kbd>
      </button>
      <button id="theme-toggle" class="icon-btn theme-toggle" type="button" aria-label="切换明暗主题" title="切换明暗主题">
        <svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>
      <a class="icon-btn github-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer" aria-label="GitHub 仓库" title="查看 GitHub 仓库">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
      </a>
    </div>
  </div>
</header>
<div id="sidebar-backdrop" class="sidebar-backdrop" hidden></div>`;
  }

  function mermaidLoaderScript(relRoot) {
    return `\n  <script defer src="${relRoot}assets/mermaid.min.js"></script>
  <script>
    (function(){
      var originals = [];
      function curTheme(){
        return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'default';
      }
      function renderAll(){
        if (!window.mermaid) return;
        var nodes = document.querySelectorAll('pre.mermaid');
        if (!nodes.length) return;
        if (!originals.length) {
          nodes.forEach(function(n){ originals.push(n.textContent); });
        } else {
          nodes.forEach(function(n, idx){
            n.removeAttribute('data-processed');
            n.textContent = originals[idx];
          });
        }
        window.mermaid.initialize({
          startOnLoad: false,
          theme: curTheme(),
          securityLevel: 'strict',
          fontFamily: '"Inter","PingFang SC","Microsoft YaHei",sans-serif'
        });
        window.mermaid.run({ nodes: nodes }).catch(function(){});
      }
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderAll);
      } else {
        renderAll();
      }
      window.addEventListener('sw-theme-change', renderAll);
    })();
  </script>`;
  }

  const SECTION_LABELS = {
    notes: '个人研发笔记',
    'ros2-docs': 'ROS 2 精读笔记',
    'ros2-project': '巡检机器人实战',
  };

  // Write all doc HTML pages
  for (let i = 0; i < orderedDocs.length; i++) {
    const doc = orderedDocs[i];
    const relRoot = relPrefixFor(doc.route);
    const prev = orderedDocs[i - 1] && orderedDocs[i - 1].section === doc.section ? orderedDocs[i - 1] : null;
    const next = orderedDocs[i + 1] && orderedDocs[i + 1].section === doc.section ? orderedDocs[i + 1] : null;

    const tocLinks = doc.toc
      .map(
        (h) =>
          `<a class="toc-link toc-level-${h.level}" href="#${escHtml(h.id)}">${escHtml(h.text)}</a>`
      )
      .join('\n');
    const tocNote = doc.tocCappedNote
      ? `<p class="toc-note">${escHtml(doc.tocCappedNote)}</p>`
      : '';

    const pagerHtml =
      prev || next
        ? `<nav class="pager" aria-label="上下篇导航">` +
          (prev
            ? `<a class="pager-link pager-prev" href="${relRoot}${prev.route}"><span class="pager-label">← 上一篇</span><span class="pager-title">${escHtml(prev.title)}</span></a>`
            : `<span></span>`) +
          (next
            ? `<a class="pager-link pager-next" href="${relRoot}${next.route}"><span class="pager-label">下一篇 →</span><span class="pager-title">${escHtml(next.title)}</span></a>`
            : `<span></span>`) +
          `</nav>`
        : '';

    const metaPills = [
      `<span class="pill">${escHtml(SECTION_LABELS[doc.section])}</span>`,
      doc.group ? `<span class="meta-item">${escHtml(doc.group)}</span>` : '',
      doc.updated ? `<span class="meta-item">更新于 ${escHtml(doc.updated)}</span>` : '',
      `<span class="meta-item">约 ${doc.readingMinutes} 分钟阅读</span>`,
    ]
      .filter(Boolean)
      .join('');

    const html =
      renderHead({
        title: `${doc.title} · ${SITE_TITLE}`,
        desc: doc.excerpt || SITE_DESC,
        relRoot,
        hasMath: doc.hasMath,
      }) +
      `\n<body class="page-doc" data-search-url="${relRoot}search-index.json">\n` +
      renderTopbar(doc.section, relRoot) +
      `\n<div class="layout">\n` +
      renderSidebar(doc, relRoot) +
      `\n<main id="main" class="main">\n  <div class="article-container">\n` +
      `    <nav class="breadcrumb" aria-label="面包屑">` +
      `<a href="${relRoot}index.html">首页</a><span aria-hidden="true">/</span>` +
      `<span>${escHtml(SECTION_LABELS[doc.section])}</span><span aria-hidden="true">/</span>` +
      `<span class="breadcrumb-current">${escHtml(doc.group)}</span>` +
      `</nav>\n` +
      `    <article class="article">\n` +
      `      <header class="article-header">\n` +
      `        <div class="article-meta">${metaPills}</div>\n` +
      `        <h1 class="article-title">${escHtml(doc.title)}</h1>\n` +
      `      </header>\n` +
      `      <div class="article-body prose">\n${doc.html}\n      </div>\n` +
      `      <footer class="article-footer">${pagerHtml}</footer>\n` +
      `    </article>\n` +
      `  </div>\n</main>\n` +
      `<aside id="toc" class="toc" aria-label="本页目录">\n` +
      `  <div class="toc-inner">\n` +
      `    <div class="toc-title">本页目录</div>\n` +
      `    <nav class="toc-nav">${tocLinks || '<span class="toc-empty">无子章节</span>'}</nav>\n` +
      tocNote +
      `    <button id="back-to-top" class="back-to-top" type="button" hidden>↑ 回到顶部</button>\n` +
      `  </div>\n</aside>\n` +
      `</div>\n` +
      `<script defer src="${relRoot}assets/app.js"></script>` +
      (doc.hasMermaid ? mermaidLoaderScript(relRoot) : '') +
      `\n</body>\n</html>\n`;

    const outPath = path.join(DIST_DIR, doc.route);
    ensureDir(path.dirname(outPath));
    fs.writeFileSync(outPath, html, 'utf8');
  }

  // Write compact search-index.json
  const searchIndex = orderedDocs.map((d) => ({
    title: d.title,
    section: SECTION_LABELS[d.section],
    url: d.route,
    headings: d.headings
      .filter((h) => h.level === 2)
      .slice(0, 20)
      .map((h) => h.text)
      .filter(Boolean),
    excerpt: makeExcerpt(d.raw, 200),
  }));
  const searchJson = JSON.stringify(searchIndex);
  fs.writeFileSync(path.join(DIST_DIR, 'search-index.json'), searchJson, 'utf8');

  // Build Home Dashboard (index.html)
  const latestNotes = [...notesDocs]
    .sort((a, b) => (b.updated || '').localeCompare(a.updated || ''))
    .slice(0, 6);
  const ros2IndexDoc = ros2Docs[0];
  const projOverviewDoc = ros2ProjDocs[0];
  const highlightDocs = [
    ...(ros2IndexDoc ? [ros2IndexDoc] : []),
    ...(projOverviewDoc ? [projOverviewDoc] : []),
    ...latestNotes,
  ].slice(0, 8);

  const quickPick = (keyword, label) => {
    const found = orderedDocs.find((d) => d.title.includes(keyword) || d.relWithinSection.includes(keyword));
    return found ? `<a class="quick-link" href="./${found.route}">${escHtml(label)}</a>` : '';
  };

  const homeExtraScript = `\n  <script>window.__LEGACY_REDIRECTS__ = ${JSON.stringify(legacyRedirects)};</script>`;
  const homeHtml =
    renderHead({
      title: `${SITE_TITLE} · 个人研发与 ROS 2 知识库`,
      desc: SITE_DESC,
      relRoot: './',
      hasMath: false,
      extraInlineScript: homeExtraScript,
    }) +
    `\n<body class="page-home" data-search-url="./search-index.json">\n` +
    renderTopbar('home', './') +
    `\n<main id="main" class="layout layout--home">\n` +
    `  <section class="hero">\n` +
    `    <div class="hero-mesh" aria-hidden="true"></div>\n` +
    `    <div class="hero-inner">\n` +
    `      <span class="hero-eyebrow">Editorial Knowledge Base · 零外链静态归档</span>\n` +
    `      <h1 class="hero-title">${SITE_TITLE}</h1>\n` +
    `      <p class="hero-subtitle">长期沉淀个人研发实战、全栈工程体系、AI 工作流与 ROS 2 巡检机器人逐句精读资料。全站纯静态构建，内嵌语法高亮、LaTeX 公式、Mermaid 架构图与毫秒级全文检索。</p>\n` +
    `      <div class="hero-actions">\n` +
    `        <button class="btn btn-primary" type="button" data-open-search>全局搜索笔记 <kbd class="search-kbd">Ctrl K</kbd></button>\n` +
    (ros2IndexDoc ? `        <a class="btn btn-secondary" href="./${ros2IndexDoc.route}">进入 ROS 2 精读</a>\n` : '') +
    (projOverviewDoc ? `        <a class="btn btn-ghost" href="./${projOverviewDoc.route}">巡检机器人实战 →</a>\n` : '') +
    `      </div>\n` +
    `      <div class="stats-grid">\n` +
    `        <div class="stat-card"><div class="stat-value">${stats.docsTotal}</div><div class="stat-label">归档文档总数</div></div>\n` +
    `        <div class="stat-card"><div class="stat-value">${stats.notesCount}</div><div class="stat-label">个人研发笔记</div></div>\n` +
    `        <div class="stat-card"><div class="stat-value">${stats.ros2DocsCount}</div><div class="stat-label">ROS 2 精读篇数</div></div>\n` +
    `        <div class="stat-card"><div class="stat-value">${stats.ros2ProjCount}</div><div class="stat-label">巡检实战文档</div></div>\n` +
    `        <div class="stat-card"><div class="stat-value">${stats.imagesCopied}</div><div class="stat-label">本地高清配图</div></div>\n` +
    `      </div>\n` +
    `    </div>\n` +
    `  </section>\n` +
    `  <section class="home-section">\n` +
    `    <div class="home-section-head">\n` +
    `      <h2 class="home-section-title">三大知识板块</h2>\n` +
    `      <p class="home-section-desc">按领域清晰划分，支持侧边栏树状筛选、右侧目录追踪与明暗双色护眼阅读</p>\n` +
    `    </div>\n` +
    `    <div class="section-grid">\n` +
    `      <a class="card card--feature" href="./${latestNotes[0]?.route || notesDocs[0]?.route || 'index.html'}">\n` +
    `        <div class="card-icon" aria-hidden="true">01</div>\n` +
    `        <div class="card-meta">2024 – 2026 · ${stats.notesCount} 篇</div>\n` +
    `        <h3 class="card-title">个人研发与项目笔记</h3>\n` +
    `        <p class="card-desc">涵盖上海城地与 TS 插件工程、实时数仓与推荐系统、Vue 可视化、Rancher 复刻、AI 工作流及独立开发实践。</p>\n` +
    `        <span class="card-cta">浏览研发笔记 →</span>\n` +
    `      </a>\n` +
    `      <a class="card card--feature" href="./${ros2IndexDoc?.route || 'index.html'}">\n` +
    `        <div class="card-icon" aria-hidden="true">02</div>\n` +
    `        <div class="card-meta">11 大章节 · ${stats.ros2DocsCount} 篇</div>\n` +
    `        <h3 class="card-title">ROS 2 逐句精读体系</h3>\n` +
    `        <p class="card-desc">从 ROS 2 原理、C++/Python/Linux 环境、通信机制、TF2 坐标变换、URDF 建模仿真到 SLAM 建图与 Nav2 自主导航。</p>\n` +
    `        <span class="card-cta">打开总索引 →</span>\n` +
    `      </a>\n` +
    `      <a class="card card--feature" href="./${projOverviewDoc?.route || 'index.html'}">\n` +
    `        <div class="card-icon" aria-hidden="true">03</div>\n` +
    `        <div class="card-meta">端到端工程 · ${stats.ros2ProjCount} 篇</div>\n` +
    `        <h3 class="card-title">ROS 2 巡检机器人实战</h3>\n` +
    `        <p class="card-desc">围绕自主巡检机器人项目的架构设计、逐文件代码教程、联调验收与可视化架构图，支持 Mermaid 动态主题渲染。</p>\n` +
    `        <span class="card-cta">查看实战文档 →</span>\n` +
    `      </a>\n` +
    `    </div>\n` +
    `  </section>\n` +
    `  <section class="home-section">\n` +
    `    <div class="home-section-head">\n` +
    `      <h2 class="home-section-title">近期更新与核心入口</h2>\n` +
    `      <p class="home-section-desc">日期标注为各文档最后修订时间，方便快速续读</p>\n` +
    `    </div>\n` +
    `    <div class="card-grid">\n` +
    highlightDocs
      .map(
        (d) =>
          `      <a class="card card--doc" href="./${d.route}">\n` +
          `        <div class="card-top"><span class="pill">${escHtml(SECTION_LABELS[d.section])}</span><span class="meta-item">${escHtml(d.updated || `${d.readingMinutes} 分钟`)}</span></div>\n` +
          `        <h3 class="card-title">${escHtml(d.title)}</h3>\n` +
          `        <p class="card-desc">${escHtml(makeExcerpt(d.raw, 96))}</p>\n` +
          `      </a>`
      )
      .join('\n') +
    `\n    </div>\n` +
    `  </section>\n` +
    `  <section class="home-section">\n` +
    `    <div class="home-section-head">\n` +
    `      <h2 class="home-section-title">快速直达</h2>\n` +
    `    </div>\n` +
    `    <div class="quick-links">\n` +
    [
      quickPick('人工智能笔记', 'AI 笔记'),
      quickPick('AGENTS', 'AGENTS 开发规范'),
      quickPick('前端笔记', '前端体系'),
      quickPick('实时数仓', '实时数仓'),
      quickPick('Rancher', 'Rancher 复刻'),
      quickPick('鸟哥', 'Linux 基础索引'),
      quickPick('动作通信', 'ROS 2 动作通信'),
      quickPick('TF2', 'TF2 坐标变换'),
      quickPick('SLAM', 'SLAM 建图'),
      quickPick('Nav2', 'Nav2 自主导航'),
    ]
      .filter(Boolean)
      .join('\n') +
    `\n    </div>\n` +
    `  </section>\n` +
    `  <footer class="site-footer">\n` +
    `    <p>${SITE_TITLE} · 永久静态归档于 GitHub Pages · 全站零外部 CDN 依赖（系统字体 + 本地 KaTeX / Mermaid） · <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">查看源码仓库</a></p>\n` +
    `  </footer>\n` +
    `</main>\n` +
    `<script defer src="./assets/app.js"></script>\n</body>\n</html>\n`;

  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), homeHtml, 'utf8');

  // Build 404.html (uses baseHref so deep unknown routes under /suweiwei-notes/ resolve assets cleanly)
  const notFoundHtml =
    renderHead({
      title: `页面未找到 · ${SITE_TITLE}`,
      desc: SITE_DESC,
      relRoot: SITE_BASE,
      hasMath: false,
      extraInlineScript: homeExtraScript,
    }) +
    `\n<body class="page-404" data-search-url="${SITE_BASE}search-index.json">\n` +
    renderTopbar('', SITE_BASE) +
    `\n<main id="main" class="layout layout--home">\n` +
    `  <section class="not-found">\n` +
    `    <div class="not-found-code">404</div>\n` +
    `    <h1 class="not-found-title">未找到你要访问的页面</h1>\n` +
    `    <p class="not-found-desc">链接可能已迁移至新版 ASCII 路由。你可以返回首页，或直接按下 Ctrl+K 搜索全站笔记。</p>\n` +
    `    <div class="hero-actions">\n` +
    `      <a class="btn btn-primary" href="${SITE_BASE}index.html">返回首页</a>\n` +
    `      <button class="btn btn-secondary" type="button" data-open-search>搜索全站笔记</button>\n` +
    `    </div>\n` +
    `  </section>\n` +
    `</main>\n` +
    `<script defer src="${SITE_BASE}assets/app.js"></script>\n</body>\n</html>\n`;
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  // .nojekyll inside dist
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '', 'utf8');

  // Print build report
  const elapsedMs = Date.now() - startedAt;
  const searchBytes = Buffer.byteLength(searchJson, 'utf8');
  console.log(
    JSON.stringify(
      {
        status: 'ok',
        elapsedMs,
        ...stats,
        searchIndexBytes: searchBytes,
        searchIndexKB: Number((searchBytes / 1024).toFixed(1)),
      },
      null,
      2
    )
  );
}

function serveDist() {
  const port = Number(process.env.PORT || 4173);
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ttf': 'font/ttf',
  };
  const server = http.createServer((req, res) => {
    const urlPath = safeDecode((req.url || '/').split('?')[0]);
    let target = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);
    if (!target.startsWith(DIST_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, 'index.html');
    }
    if (!fs.existsSync(target)) {
      const nf = path.join(DIST_DIR, '404.html');
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : '404 Not Found');
      return;
    }
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(target).pipe(res);
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Preview server running at http://127.0.0.1:${port}/`);
  });
}

main();
