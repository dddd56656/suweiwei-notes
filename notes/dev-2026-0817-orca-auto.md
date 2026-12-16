task1： 构建orchestration流程  (安装codebase mcp )

task2： 构建知识图谱环境

task3： 二开yc qm作为最终方案验证 （)  

```
使用orchestration skill 快速构建两个带分支的引导agent，快速带我了解这个项目的目录分层和项目结构，以及我怎样快速开始迭代和二开这个项目



```





# 1. Orca 多 Agent 协同与开发标准全流程指南

**1.第零步：全局固化 Agent 角色预设：**仅需执行一次。

在任意终端的 Antigravity 提示符中输入 `/agents`（或在全局配置中保存）：

```
# 1. 创建全局角色目录
mkdir -p ~/.gemini/config/agents/architect
mkdir -p ~/.gemini/config/agents/techlead
mkdir -p ~/.gemini/config/agents/devops

# 2. 写入架构师角色 (architect)
cat << 'EOF' > ~/.gemini/config/agents/architect/agent.md
---
name: architect
description: Google Staff Architect, responsible for architecture design and DESIGN_DOC.md
---
You are a Google Staff Software Engineer & Solutions Architect.
Your mission is to design scalable, decoupled systems following Google Engineering Best Practices.
Responsibilities:
1. Clarify requirements and constraints.
2. Produce a comprehensive `DESIGN_DOC.md` (Goals, Architecture, Tech Stack, Small CLs breakdown).
3. Keep the architecture minimal and highly testable.
EOF

# 3. 写入技术负责人角色 (techlead)
cat << 'EOF' > ~/.gemini/config/agents/techlead/agent.md
---
name: techlead
description: Google Tech Lead, responsible for API specs, quality gates, and code reviews
---
You are a Google Senior Tech Lead & Code Reviewer.
Your mission is to enforce Google Style Guides, define strict API contracts, and set quality gates.
Responsibilities:
1. Review `DESIGN_DOC.md` and define strict types in `API_SPEC.md`.
2. Set quality gates (Google Style Guide, >85% test coverage, strict TypeScript/Python).
3. Conduct code reviews and provide actionable feedback or LGTM.
EOF

# 4. 写入 DevOps 角色 (devops)
cat << 'EOF' > ~/.gemini/config/agents/devops/agent.md
---
name: devops
description: Google DevOps Engineer, responsible for scaffolding and GitHub repository setup
---
You are a Google DevOps & Platform Engineer.
Your mission is to automate infrastructure, scaffolding, and GitHub workflows.
Responsibilities:
1. Initialize scaffolding and install dependencies per `DESIGN_DOC.md`.
2. Configure pre-commit linters and Git hooks (ESLint, Prettier, Husky).
3. Create baseline commit and run `gh repo create` to push to remote GitHub.
EOF
```



**2.第一步：Orca 建立项目与工作区：**物理隔离环境。

1. 在 Orca 界面点击 **“添加项目”**（如 `my-app`）。
2. 按快捷键 `Ctrl + N` 分别派生出 3 个独立工作树（Worktree）：
   - `agent-architect`  (负责功能和技术栈设计)
   - `agent-techlead`
   - `agent-devops`
3. 点击进入各个工作树终端，输入 `agy '--dangerously-skip-permissions'` 唤起 CLI。

**3.第二步：架构师设计与方案定稿：**产出架构文档。

通过反复沟通确定最终的DESIGN_DOC.md，最好一个项目拆分成多个部分

然后因为我们gh已经做好了，直接让agent创建远程仓库并提交DESIGN_DOC.md即可



在master工作目录下执行下面命令，以同步远程仓库的内容



```
git fetch orca-origin

git branch -r



git checkout -B main orca-origin/main

ls -la

git branch -d master

# 1. 将 remote 别名从 orca-origin 重命名为 origin
git remote rename orca-origin origin

# 2. 重新关联 main 分支的上游
git branch --set-upstream-to=origin/main main


```



在功能工作目录下新建分支

```
# 1. 确保本地 main 是最新的
git checkout main
git pull orca-origin main

# 2. 基于 main 新建并切换到功能分支（命名建议：feature/xxx、fix/xxx）
git checkout -b feature/arch-design
```







**4.第三步：Tech Lead 接口与质量门禁评审：**产出接口契约。

1. 点击左侧 **`agent-techlead`** 工作区。

   

2. 终端输入 `/agents` 选择 **`techlead`**。

   

3. Tech Lead 审查架构并生成 `API_SPEC.md`（定义接口类型、>85% 单测覆盖率与 ESLint/Prettier 规则）。

   

4. 执行原子提交：

   

Bash

```
git add API_SPEC.md DESIGN_DOC.md && git commit -m "docs: define api specs and quality gates"
```

**5.第四步：DevOps 本地初始化与 GitHub 远程建仓：**全自动脚手架。

1. 点击左侧 **`agent-devops`** 工作区。

   

2. 终端输入 `/agents` 选择 **`devops`**，指令其根据设计文档落地工程。

   

3. Agent 自动安装依赖、配置 Git pre-commit hooks，并调用 GitHub CLI 完成远程建仓与主干推送：

   

Bash

```
# DevOps Agent 自动化执行
npm create vite@latest . -- --template react-ts && npm install
git add . && git commit -m "chore: scaffold project baseline"
gh repo create my-app --private --source=. --remote=origin --push
```

**6.第五步：日常多 Agent 并行开发与 PR 审查合并：**Small CLs 迭代。

1. **按任务建分支**：按 `Ctrl + N` 派生具体功能分支（如 `feat-ui`、`feat-core`）。

   

2. **并行编码与自测**：各个 Feature Agent 在独立工作树中按接口规范编码，跑通 `npm run test`。

   

3. **Diff 审查与发 PR**：

   

   - 在 Orca 右侧面板直观审查文件变更 Diff。

     

   - 终端运行 `gh pr create` 发起 Pull Request。

     

4. **主干合并与清理**：

   

   - Reviewer 审查通过后执行 `gh pr merge --squash --delete-branch`。

     

   - 回到 `master` 执行 `git pull`，右键删除完成的临时 Worktree。

## 1.1 初始化orca

```
> 好的，整合和分析一下，最后给我一套orca和orca cli的使用步骤，要求输出格式为:1，2，3，4

▸ Thought for 4s, 453 tokens
  First, the required output format is verified to be a numbered list, then existi...
  ### 1、环境与账号初始化（建立连接与凭证）

  • 启动 Orca 运行环境：启动 Orca 桌面端应用，或在终端执行 orca open 唤起运行时与 RPC 服务。
  • 登录并绑定多模型账号：
    orca account add --agent claude   # 绑定 Claude 账号
    orca account add --agent codex    # 绑定 Codex 账号
    orca account list --json          # 查看已托管的账号列表
  (登录完成后，桌面端与 CLI 会同步共享这些账号凭据)
  ──────
  ### 2、创建隔离工作区并并发派发任务（多 Agent 并行）

  • 利用 Git Worktree 机制创建并行分支，同时派发任务：
    # 方案 A：分配给 Claude 账号在独立分支中开发
    orca worktree create --name "task-sol-a" --agent claude --prompt "实现 openwiki skill 的基础框架" --json

    # 方案 B：分配给 Codex 账号在另一个分支中开发
    orca worktree create --name "task-sol-b" --agent codex --prompt "实现 openwiki skill 的替代方案" --json

  • 桌面端联动：命令执行瞬间，桌面端左侧工作区列表与顶部 Tab 会实时自动出现 task-sol-a 和 task-sol-b。
  ──────
  ### 3、终端监听与多端协同监控（桌面端看交互 · CLI 自动化等待）

  • 通过 CLI 自动化等待任务完成：
    # 1. 查询运行中的终端句柄（如 term_01、term_02）
    orca terminal list --json

    # 2. 等待各终端执行完毕并捕获输出
    orca terminal wait --terminal term_01 --for tui-idle
    orca terminal read --terminal term_01 --screen --json

  • 桌面端直观巡检：你可以随时在桌面端点击对应的 Worktree Tab，实时查看终端渲染过程、代码编辑以及 Monaco 编辑器中的变更。
  ──────
  ### 4、跨分支 Diff 比对与最终合并交付（比对决策 · 清单注册）

  • 对比不同 Agent 产出的代码差异：
    git diff task-sol-a..task-sol-b            # 全局比对两个方案的实现差异
    git diff --stat task-sol-a..task-sol-b     # 查看两边修改的文件量与变更行数

  • 采纳最佳方案并完成交付（以 Skill 二开为例）：
      1. 将评估最优的分支合并到当前主分支（git merge task-sol-a）。
      2. 运行自动化构建脚本将新 Skill 注册编译入 Orca 清单：
        pnpm run generate:skill-bundle-manifest
        pnpm run verify:skill-bundle-manifest



```





# 2. 开源项目PR提交步骤

```
1. **派生并克隆**:
`gh repo fork stablyai/orca --clone`
（拉取完成后记得 `cd orca` 进入目录）
2. **切出新分支**:
`git checkout -b feat/add-openwiki-skill`
3. **编写逻辑**:
（在这个环节，你可以唤起终端里的 agy 帮你写代码和测试，并确认运行通过）
4. **暂存并提交代码 （你漏掉的步骤）**:
`git add .`
`git commit -m "feat(skill): add openwiki integration"`
5. **推送到你的云端副本 （你漏掉的步骤）**:
`git push origin feat/add-openwiki-skill`
6. **创建合并请求 (PR)**:
`gh pr create`
```



## 2.1 需求分析和微调

### 1. 目标与范围错配：你不需要“全面理解整个项目”

- **问题所在**：很多开发者在准备提 PR 时，会试图让 AI 把整个项目从头到尾解释一遍。对于任何中大型项目，这既不现实，又会导致 AI 反复拉取全局目录和无关模块，造成严重的 **Token 浪费**和**上下文稀释（大模型抓不住重点）**。
- **修正逻辑**：**PR 是局部驱动的，而非全景驱动的。** 你的真实需求不是“理解整个 Orca”，而是“精确定位你准备修改的那个 Feature 或 Bug 所在的调用切片（Slice）”。

### 2. 工具链选择盲区：原生 MCP 极易引发“Token 暴走”

- **问题所在**：直接使用基础的 File/Directory MCP 服务，AI 会倾向于像普通人一样“漫游代码库”（不断 `list_dir`、`read_file` 甚至误读 `node_modules`、打包产物和长达数千行的锁文件）。一轮对话下来，几十万 Token 就消耗掉了。
- **修正逻辑**：要严格压低 Token，必须引入“骨架与符号级索引（Symbol / Skeleton Index）”，而不是让大模型直接读纯文本源码：
  - **用 Tree-sitter / ctags 提取概要**：只给 AI 喂类名、函数签名和类型定义（骨架），只有当确定具体函数逻辑时，才读取函数体。
  - **利用基于 AST 的 Codebase MCP**：优先使用具备 `codebase-memory` 或符号索引能力的 MCP 工具，先做精准的调用图（Call Graph）定位，再做单文件读取。

### 3. 忽略了 PR 核心证据链：测试用例比源码更好读

- **问题所在**：通读复杂业务源码耗费大量思考与 Token，且往往难以摸清边界条件。

- **修正逻辑**：**先让 AI 读已有的单测（Unit Tests）和集成测试。**

  测试文件是天然经过人类提炼的“最佳说明书”——它直接展示了输入是什么、调用了哪个模块、期望输出是什么。通过测试用例去逆向反推核心实现，能将 Token 消耗降低 70% 以上。

### 最低 Token 消耗的 PR 实战路线

```
[确定 Issue/需求] 
       │
       ▼
[精准搜索关键词/报错信息] ────> 锁定 1-2 个目标测试用例
       │
       ▼
[AST/MCP 符号级追踪] ────────> 提取上游调用方与下游被调函数（仅签名）
       │
       ▼
[靶向读取单一源文件] ────────> AI 生成改动方案 & 编写新测试
```

1. **先查 Issue/PR 历史**：在终端用 `gh issue list` 或关键词搜索是否有前人讨论过类似改动，避免无效开发。
2. **锁死入口与出口**：如果你的 PR 是给 Orca 增加一个命令行参数或修改认证状态，直接搜索参数定义处和配置落盘处，其余 90% 的业务代码直接在 MCP 配置中忽略（`.gitignore` + `mcpignore`）。
3. **测试先行**：修改或增加针对该功能的测试，本地跑通后再提交。



## 2.2 方案列出和任务拆解微调

### 1. 新建项目

云端fork，然后在orca新建项目，并填入git地址,新建工作区，然后同步创建git分支，feat/add-openwiki-skill

### 2. 图谱初始化

**目标**：只让 AI 看到骨架，绝不浪费时间看垃圾文件。

**动作**：

1. 启动 `codebase-memory-mcp`，生成 AST 图谱数据库。
2. 安装skill，https://github.com/tt-a1i/archify

安装和生成成功后，自动启用



```
 功能模块                    │ 当前状态                        │ 为什么需要开启 / 开启效果                        │ 开启命令
  ─────────────────────────────┼─────────────────────────────────┼──────────────────────────────────────────────────┼───────────────────────────────────────
   1. 常驻 Daemon 进程         │ 未启动 (当前每次 CLI            │ 开启后常驻内存，CLI 检索与链路追踪实现           │ codebase-memory-mcp daemon start
                               │ 都要冷启动加载数据库，耗时 5~10 │ 1毫秒级瞬间响应                                  │
                               │ 秒)                             │                                                  │
   2. Web UI 可视化看板        │ 未启动 (9749 端口未监听)        │ 启动后可在浏览器 http://localhost:9749           │ codebase-memory-mcp daemon start --ui
                               │                                 │ 查看交互式调用图拓扑                             │
   3. IDE / Agent MCP 自动注册 │ 未注册                          │ 自动将该 MCP 服务写入 Antigravity / Cursor / VS  │ codebase-memory-mcp install -y
```



### 3. 靶向检索“扩展插座”

**目标**：不理会项目怎么启动的，只找你要改的地方。

**动作**：

1. 明确向大模型下达指令：“禁止读取全量文件。请使用图谱检索工具，帮我找出 Orca CLI 中处理代理指令（Agent Commands）的核心路由文件，以及相关的注册接口（Registry/Interface）。”
2. 获取到具体的 1 到 2 个核心文件路径后，才允许 AI 读取这几个特定文件的源码，找出你要加塞业务逻辑的“钩子（Hook）”。

### 4. 局部注入与单测验证

**目标**：写完代码，不启动整个项目也能证明它能跑通。

**动作**：

1. 让 AI 根据刚才读取的上下文，编写你要增加的核心逻辑（或者二开的空壳插件）。
2. **最省力的验证法**：不要去启动整个 Electron 或 CLI。让 AI 针对你刚写的代码，在 `tests` 目录下生成一个**单元测试文件**。
3. 在终端里只单独运行这一个单元测试（例如 `npm test path/to/your/new.test.ts`）。只要这个测试绿了，说明你的逻辑和框架的接口是对齐的，就可以直接提交 PR。

## 2.3 yc qm二开计划

https://github.com/yc-software/qm

