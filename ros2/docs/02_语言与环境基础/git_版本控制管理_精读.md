# Git版本控制管理 — 逐页精读

> **来源 PDF**：`2 ROS2语言基础/git/文档/Git版本控制管理.pdf`（共 **86 页**，提取 **20,470 字符**，含图页 86 页）
> **对应提取文本**：[Git版本控制管理.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2%20ROS2语言基础/git/文档/Git版本控制管理.txt)
> **低文本/截图页说明**：共 **10 页** 提取字符 `< 30`：`[11, 35, 45, 76, 77, 80, 81, 82, 85, 86]`（主要为下载安装向导、Gitee 建仓、SSH 公钥配置与 IntelliJ IDEA 图形界面截图页，已逐页忠实标注）。
> **ROS2 `ros2_ws` 工作流关联**：在 ROS2 开发中，`git init` 应该放在 **`~/ros2_ws/src`**（或某个功能包内），**绝对不要把 `build/`、`install/`、`log/`、大 `rosbag2` 包或模型权重提交进 Git！** 请在 `.gitignore` 里写入 `build/`, `install/`, `log/`, `__pycache__/`, `*.pyc`, `*.db3`, `*.mcap`。另外，原稿多处选择题标准答案存在印刷错误，本精读已保留原稿答案并附 `⚠️ 勘误提示`。

---

## 第 1 页

> 原文：
> Git概述 _什么是 Git
> Git历史
> 很多人都知道，林纳斯·托瓦兹在1991年创建了开源的Linux，从此，Linux系统不断发展，已经成为最大的服务器系统软件了。
> Git是什么
> Git是一种代码托管技术。在开发中，Git是一种代码托管技术，很多代码托管平台也是基于Git来实现的。Git可以帮我们做到很多的事情，比如代码的版本控制，分支管理等。
> 注意：我们可以把Git理解成是一个开源的分布式版本控制系统，用于敏捷高效地处理任何或小或大的项目。正是因为有了Git的存在，现在很多工作才可以变得相对轻松。

- **精讲**：Linux 和 Git 出自同一位大神 Linus Torvalds 之手。区分一个概念：**Git 是本地命令行分布式版本控制工具**，而 GitHub / Gitee / GitLab 是基于 Git 的**远程代码托管平台**。

## 第 2 页

> 原文：
> 实时学习反馈
> 1. Git是 _____技术。 A 项目管理  B 缓存  C 代码托管  D 控制系统
> 2. Git是一个开源的 _____版本控制系统。 A 分布式  B 集群  C 单机  D 集中式
> 答案：`1=> C   2=>A`
> Git概述 _为什么要使用 Git

- **精讲**：严格讲第 1 题用“版本控制”比“代码托管”更准确，但按原稿定义选 C；第 2 题“分布式”选 A 是核心考点。

## 第 3 页

> 原文：
> 什么是版本控制系统
> 你可以把一个版本控制系统（缩写VCS）理解为一个“数据库”，在需要的时候，它可以帮你完整地保存一个项目的快照。当你需要查看一个之前的快照（称之为“版本” ）时，版本控制系统可以显示出当前版本与上一个版本之间的所有改动的细节。
> 想法：

- **精讲**：把 VCS 理解成**带时间轴的项目存档数据库**：改崩了 PID 参数或导航配置，随时能 diff 对比改了哪一行并一键回滚。

## 第 4 页

> 原文：
> 示例版本表（`service.doc` v1–v4，记录版本号、文件名、用户、说明、日期）
> “因为我们怕在原来的基础改错了东西，没法恢复，所以我们可能会有多个毕业论文的文件。而我们写代码的时候本身就是「多人协作」的……我们不希望有多个文件的产生，又希望能够记录每次更改的内容。”
> 注意：结束了手动管理多个“版本”的史前时代，进入到版本控制的20世纪。
> 实时学习反馈
> 1. Git主要解决 ______问题。 A 兼容性  B 速度  C 安全  D 多人协作
> 2. Git中版本控制系统可以理解为 ______。 A 数据库  B 服务

- **精讲**：告别 `nav2_params_最终版.yaml`、`nav2_params_真最终版_v2_不改了.yaml` 噩梦！所有历史都安静地躺在唯一的 `.git` 目录里。

## 第 5 页

> 原文：
> C 系统  D 网络
> 答案：`1=> D   2=>A`
> Git概述 _Git和 SVN对比
> SVN集中式
> 集中式版本控制系统需要找一个服务器作为大本营，所有的代码都需要提交到服务器上进行统一的管理。当你需要对代码进行改动时，需要先从服务器上下载一份拷贝，修改完成之后，还需要上传回服务器。

- **精讲**：SVN 像“全班共用唯一一本作业本”，断网就交不了作业、看不了历史。

## 第 6 页

> 原文：
> SVN优缺点
> 优点：1 管理员轻松掌控每个开发者权限；2 代码一致性非常高；3 适合开发人数不多的项目开发。
> 缺点：1 服务器压力太大，数据库容量暴增；2 不能连接服务器时基本上不可以工作（不能提交、还原、对比）。
> Git分布式
> 在分布式版本控制系统中，大家都拥有一个完整的版本库，不需要联网也可以提交修改，所以中心服务器就显得不那么重要了。

- **精讲**：Git 像“每人手里都有一份完整历史复印本”。在没有 Wi-Fi 的室外机器人调试场地，你依然可以在 OriginBot 上本地 `git commit` 保存调参快照，回实验室再 `git push`！

## 第 7 页

> 原文：
> 注意：Git记录版本历史只关心文件数据的整体是否发生变化。Git 不保存文件内容前后变化的差异数据。
> Git优缺点
> 优点：1 适合分布式开发，强调个体；2 公共服务器压力和数据量都不会太大；3 速度快、灵活；4 任意两个开发者之间容易解决冲突；5 离线工作。
> 缺点：1 学习周期相对比较长；2 不符合常规思维；3 易学难精，80/20。
> 实时学习反馈
> 1. 下列属于 SVN技术优点的是 ____。 A 服务器压力太大  B 代码一致性非常高  C 必须联网  D 不适合开源开发
> 2. 下列属于 Git技术缺点的是 _____。 A 速度快、灵活  B 公共服务器压力小

- **精讲**：记住 Git 的底层直觉——**“快照流”（Snapshot）而非逐行差异补丁**。这也是它切换分支和回滚如此飞快的原因。

## 第 8 页

> 原文：
> C 学习周期相对而言比较长  D 离线工作
> 答案：`1=> B   2=>C`
> Git概述 _Git工作流程
> 四个工作区域
> - **Workspace**：工作区，就是你平时存放项目代码的地方
> - **Index / Stage**：暂存区，用于临时存放你的改动，事实上它只是一个文件，保存即将提交到文件列表信息

- **精讲**：理解 Git **四区模型**（工作区 → 暂存区 → 本地仓库 → 远程仓库），后面所有 `add`/`commit`/`reset`/`checkout`/`push`/`pull` 命令就全通透了！

## 第 9 页

> 原文：
> - **Repository**：仓库区（或版本库），就是安全存放数据的位置，里面有你提交的所有版本的数据。其中 `HEAD` 指向最新放入仓库的版本
> - **Remote**：远程仓库，托管代码的服务器，可简单认为是项目组中用于远程数据交换的电脑
> 工作流程：1 在工作目录中添加、修改文件；2 将需要进行版本管理的文件放入暂存区域；3 将暂存区域的文件提交到 git 仓库。
> 实时学习反馈
> 1. Git技术中版本库主要作用 _____。 A 兼容性  B 托管代码的服务器  C 安全存放数据的位置  D 临时存放改动
> 2. Git技术中暂存区主要作用 _____。

- **精讲**：`HEAD` 是你“当前站在哪个提交/分支上的指针”。日常三板斧就是：`工作区修改` → `git add`（进暂存区）→ `git commit`（进本地库）→ `git push`（推远程）。

## 第 10 页

> 原文：
> A 放项目代码的地方  B 放入仓库的版本  C 托管代码的服务器  D 用于临时存放你的改动
> 答案：`1=> C   2=>D`
> Git概述 _Git下载与安装
> 注意：在Windows操作系统中安装 Git之前，先从官方网站(`https://git-scm.com/`)下载合适的Git版本。
> 下载 window版

- **精讲**：Windows 装 Git 官网包自带 **Git Bash**（模拟 Linux 终端 + SSH 客户端）。**Ubuntu 上安装**只需一行：`sudo apt update && sudo apt install git -y`。

## 第 11 页

> 原文：
> 下载 64位软件包
> 安装 Git

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。展示 Windows Git 64 位下载与安装界面截图，按默认下一步即可（建议注意行尾转换 `core.autocrlf`：跨 Windows/Linux 写 ROS2 `.sh`/`.py` 推荐提交时统一为 LF）。

## 第 12 页

> 原文：
> Git基础 _环境配置
> 当安装Git后首先要做的事情是设置用户名称和email地址。这是非常重要的，因为每次Git提交都会使用该用户信息。
> 设置用户信息

- **精讲**：新装机器（包括 OriginBot 上首次提交代码）必须先配 `user.name` 和 `user.email`，否则 `git commit` 会直接拒绝。具体命令见第 13 页。

## 第 13 页

> 原文：
> ```bash
> git config --global user.name "baizhan"
> git config --global user.email "baizhan@163.com"
> ```
> 查看配置信息
> ```bash
> git config --list
> git config user.name
> ```
> 注意：通过上面的命令设置的信息会保存在 `~/.gitconfig` 文件中。
> 实时学习反馈
> 1. Git如何设置用户信息命令 __。 A `git config user.name`  B `git config - - global user.name`  C `git config name`  D `git config - global user.name`
> 2. Git中默认设置用户的信息会保存在 _____文件中。 A `~/.gitconfig`  B `config`  C `.gitconfig`  D `~/.config`

- **精讲**：参数是双短横线 **`--global`**（紧凑无空格！第 1 题选项 B/D 排版均有空格/单横线瑕疵，实际命令以代码块里的 `git config --global` 为准）。加了 `--global` 会写入家目录 `~/.gitconfig`。

## 第 14 页

> 原文：
> 答案：`1=> D   2=>A`
> Git基础 _本地初始化仓库
> 如果是全新的开始：打开终端机窗口，试着操作以下命令：
> ```bash
> mkdir tmp    # 创建tmp目录
> git init     # 初始化这个目录让Git对这个目录开始进行版本控制。
> ```
> 小提示：`git init` 命令会在上述目录中创建一个名为 `.git` 的隐藏目录，并在其中创建一个版本库。整个Git的精华都集中在这个目录中了。

- **精讲**：**ROS2 实践**：在 `~/ros2_ws/src` 里执行 `git init` 管理所有自己写的功能包（不要在 `~/ros2_ws` 根目录裸建而不写 `.gitignore`，以免误跟踪 `build/`、`install/`、`log/`）。注意用 `ls -la` 才能看到隐藏的 `.git` 目录；误删 `.git` 等于烧掉所有历史！

## 第 15 页

> 原文：
> 实时学习反馈
> 1. Git中如何初始化目录并把文件交给 Git管理 ______。
> A `git init`  B `git create`  C `git add`  D `git commit`
> 答案：`1=> D`
> Git基础 _文件的两种状态
> 版本控制就是对文件的版本控制，要对文件进行修改、提交等操作，首先要知道文件当前在什么状态……

- **精讲**：⚠️ **原稿答案勘误**：初始化目录的正确命令是 **`A`（`git init`）**，原稿印成 `1=> D` 明显错误！

## 第 16 页

> 原文：
> 注意：Git不关心文件两个版本之间的具体差别，而是关心文件的整体是否有改变，……判断文件整体是否改变的方法就是用 SHA-1 算法计算文件的校验和。
> - **untracked 未跟踪**：在文件夹中但未加入 git 库，通过 `git add` 变为 Staged。
> - **tracked 已跟踪**：
>   - **Unmodified**：已入库未修改。被修改→ Modified；`git rm` 移出→ Untracked。
>   - **Modified**：已修改未暂存。`git add` → Staged；`git checkout` 丢弃修改→ Unmodified。
>   - **Staged**：（转下页）

- **精讲**：**SHA-1 校验和**保证每个提交/文件内容的唯一性与防篡改。记住 4 个状态名词：`Untracked`（新来的）→ `Staged`（已上车待发）→ `Unmodified`（已入库安心）→ `Modified`（入库后又改了）。

## 第 17 页

> 原文：
> **Staged**：暂存状态。执行 `git commit` 同步到库中→ Unmodified；执行 `git reset HEAD filename` 取消暂存→ Modified。
> 注意：状态流转图：
> - 新建文件 → Untracked
> - `git add` → Staged
> - `git commit` → Unmodified
> - 修改 Unmodified 文件 → Modified
> - remove 操作 → Untracked
> 查看文件状态命令：`git status`

- **精讲**：`git status` 是 Git 里最安全、敲得最多的“雷达命令”——拿不准当前状态时随时敲一下，Git 自己还会贴心地提示下一步命令！（现代 Git 取消暂存也可用 `git restore --staged <file>`。）

## 第 18 页

> 原文：
> 参数：`-s` 简洁输出
> ```bash
> $ git status
> On branch master
> No commits yet
> Untracked files:
>   (use "git add <file>..." to include in what will be committed)
>         a.txt
> ```
> 实时学习反馈
> 1. Git技术中文件已经入库 , 未修改是 _____状态。 A `Unmodified`  B `Modified`  C `Staged`  D `untracked`
> 2. Git技术中查看文件状态命令 ______。 A `git commit -s`  B `git init -s`  C `git log -s`

- **精讲**：`git status -s` 输出紧凑（`??` 未跟踪、`M` 已修改、`A` 新增暂存），一眼扫清整个 `ros2_ws/src` 改动情况。

## 第 19 页

> 原文：
> D `git status -s`
> 答案：`1=> A   2=>D`
> Git基础 _文件加入暂存区
> ```bash
> git add 文件名
> git reset 文件名
> ```
> （分别用于加入暂存区、取消暂存区）
> 实时学习反馈
> 1. Git技术中如何把文件加入暂存区 _____。 A `git commit`  B `git add`

- **精讲**：批量暂存所有改动用 `git add .` 或 `git add -A`；**建议养成先 `git status` 看一眼再 `git add` 的习惯**，避免把测试生成的临时截图或大 rosbag 塞进仓库！

## 第 20 页

> 原文：
> C `git init`  D `git push`
> 2. Git技术中如何文件取消暂存区 _____。 A `git commit`  B `git add`  C `git init`  D `git reset`
> 答案：`1=> B   2=>D`
> Git基础 _文件提交与删除
> 如果仅是通过 `git add` 命令把移动（原稿错字，应为“文件”）加到暂存区，还不算是完成整个流程。如果想让暂存区的内容永久保存下来，就要使用 `git commit` 命令。

- **精讲**：`add` 只是装进购物车，`commit` 才是下单存档！

## 第 21 页

> 原文：
> 文件提交命令：
> ```bash
> git commit -m "提交信息"
> ```
> 参数：`-m` 本次提交做了什么事，简单清楚即可；如果不加 `-m` 参数，会进入类似 vim 编辑。
> 修改 commit 记录：（原稿幽默提示勿在 commit 里发泄情绪）
> (1) 把 `.git` 目录整个删除（不建议）。

- **精讲**：强烈建议每次都写 `-m` 且信息有意义，例如 `git commit -m "fix(patrol): adjust nav2 goal tolerance"`，别全写 `"update"` 或 `"111"`——三个月后你根本不知道哪次改好了雷达偏移！

## 第 22 页

> 原文：
> (2) 使用 `git rebase` 命令来改动历史记录。
> (3) 先把 Commit 用 `git reset` 命令删除，整理后再重新 Commit。
> (4) 使用 `--amend` 参数改动最后一次的 Commit。
> ```bash
> git log --oneline
> git commit --amend -m "welcome to facebook"
> ```
> Git基础 _删除文件
> ```bash
> git rm 文件名
> ```
> 注意：删除的文件只是删除工作目录的文件，版本库里面还是存在的。删除文件会把这个文件直接放入暂存区。
> 挽救已被删除的文件或目录：
> ```bash
> rm *.html
> ls -al
> ```

- **精讲**：`git commit --amend` 是刚提交完发现漏了个文件或拼错字时的“撤回重写”神器（**前提：还没 `push` 到多人共享分支！**）。如果只想从 Git 移除追踪但**保留本地文件**（比如不小心把 `build/` 提交了），用 `git rm -r --cached build/`。

## 第 23 页

> 原文：
> ```bash
> git checkout index.html
> git checkout .
> ```
> 注意：`git checkout` 后面接分支名时切换分支；接文件名或路径时，把暂存区中的内容覆盖回工作目录。
> 小技巧：当改动某个文件后反悔了，也可以用它恢复到上一次 Commit（准确说是暂存区/HEAD）的状态。但前提是 `.git` 目录还在！

- **精讲**：`git checkout -- <file>`（新版 Git 更推荐语义清晰的 `git restore <file>`）会**直接丢弃工作区未暂存的修改**，用之前务必确认不要了！

## 第 24 页

> 原文：
> 实时学习反馈
> 1. Git技术中如何把丢失的文件挽救回来使用 ____命令。 A `git checkout`  B `git add`  C `git commit`  D `git push`
> 2. Git技术中如何把文件提交 Git版本库 ______。 A `git init`  B `git rm`  C `git reset`  D `git commit`
> 答案：`1=> A   2=>D`
> Git基础 _将文件添加至忽略列

- **精讲**：答案准确。随后进入 ROS2 项目极其关键的 **`.gitignore`**。

## 第 25 页

> 原文：
> 通常有些自动生成的文件（如日志文件、编译临时文件）无需纳入 Git 管理。在工作目录中创建一个名为 `.gitignore` 的文件（名称固定），列出要忽略的文件模式。
> 忽略规则：
> - 以斜杠 `/` 开头表示根目录锚定（原稿注释写“表示目录”，实际**尾部** `/` 才表示目录，前导 `/` 表示相对 `.gitignore` 所在目录的根！）
> - `*` 通配多个字符；`?` 通配单个字符；`[]` 单字符列表；`!` 取反不忽略
> 例子：
> ```gitignore
> /public/*
> !/public/assets
> index.class
> *.class
> [ab].class
> ```

- **精讲**：**ROS2 工作空间必备 `.gitignore` 模板**（强烈推荐直接放进 `~/ros2_ws/.gitignore`）：
  ```gitignore
  build/
  install/
  log/
  __pycache__/
  *.pyc
  *.pyo
  *.swp
  .vscode/
  *.db3
  *.mcap
  ```
  注意：**`.gitignore` 只对尚未跟踪（Untracked）的文件生效**，如果以前已经提交过，要先 `git rm -r --cached <路径>`。

## 第 26 页

> 原文：
> ```bash
> touch user.class
> touch userDao.class
> touch .gitignore
> *.class
> ```
> 实时学习反馈
> 1. Git技术中忽略列 ,需要创建 _____文件。 A `.gitignore`  B `gitignore`  C `ignore`  D `.ignore`
> 2. Git技术中如何忽略下面图片中目录文件名为 target的目录 ______。

- **精讲**：文件名必须是 `.gitignore`（前面带点 `.`，隐藏文件）。

## 第 27 页

> 原文：
> A `target/`  B `../target`  C `/target`  D `/target/*`
> 答案：`1=> D   2=>A`
> Git基础 _日志记录操作

- **精讲**：⚠️ **原稿答案勘误**：第 1 题正确答案为 **`A`（`.gitignore`）**，原稿误印为 `1=> D`（`.ignore`）！第 2 题选 `A`（`target/`）准确。

## 第 28 页

> 原文：
> 查看日志：`git log`
> 参数：`--graph` 查看分支合并图；`--oneline` 每个提交压缩到一行
> 获取执行过的命令：`git reflog`
> 实时学习反馈
> 1. Git技术中如何查看每一次提交记录 ______。 A `git log --oneline`  B `git add --oneline`  C `git commit --oneline`  D `git rm --oneline`
> 答案：`1=> A`
> Git基础 _比较文件差异

- **精讲**：记住两个“后悔药神技”：`git log --oneline --graph --all` 一眼看清分支演进图；**`git reflog`** 记录你每一次 `HEAD` 移动——哪怕误 `reset --hard` 或删了分支，也能从 `reflog` 里抄回 commit 哈希值起死回生！

## 第 29 页

> 原文：
> `git diff [--cached]`
> 符号含义：`---` 原始文件；`+++` 新文件；`@@` 上下文行号；`-` 删除行；`+` 新增行
> 实战演习：
> ```bash
> git diff            # 比较工作区 vs 暂存区
> git add .
> git diff            # 暂存后这里为空，无法看到已暂存的修改
> ```

- **精讲**：提交前敲一下 `git diff` 自查，能抓出 90% 的“忘删的 debug print / 写死的 IP / 多余空格”。

## 第 30 页

> 原文：
> 索引区比较：`git diff --cached`
> 实时学习反馈
> 1. Git技术中如何显示暂存区和工作区文件的差异 ______。 A `git log`  B `git diff`  C `git diff --cached`  D `git rm`
> 2. Git技术中如何对比暂存区和版本库文件的差异 ______。 A `git log`  B `git diff`  C `git diff --cached`  D `git rm`
> 答案：`1=> B  1=> C`（原稿题号笔误应为 `2=> C`）
> Git基础 _还原文件

- **精讲**：一眼分清：`git diff` = 工作区 vs 暂存区；`git diff --cached`（等价 `--staged`）= 暂存区 vs 最新提交（HEAD）。

## 第 31 页

> 原文：
> 恢复修改文件：仓库区 → 暂存区 → 工作区，分三种情况：
> - **情况 I**（仅修改未 `add`）：
>   ```bash
>   $ git checkout -- aaa.txt
>   ```
> - **情况 II**（已 `add` 未 `commit`）：
>   ```bash
>   $ git log --oneline    # 可以省略
>   $ git reset HEAD       # 回退到当前版本（撤销暂存）
>   $ git checkout -- aaa.txt
>   ```

- **精讲**：这两招非常实用。补充现代等价写法：情况 I = `git restore aaa.txt`；情况 II = `git restore --staged aaa.txt` + `git restore aaa.txt`。

## 第 32 页

> 原文：
> - **情况 III**（已 `add` 且已 `commit`）：
>   ```bash
>   $ git log --oneline
>   $ git reset HEAD^      # 回退到上一个版本
>   $ git checkout -- aaa.txt
>   ```
> `HEAD` 当前版本、`HEAD^` 上一个、`HEAD^^` 上上一个（也可用 `git reset <版本号>`）
> Git远程仓库 _常用的 Git代码托管平台

- **精讲**：补充理解 `git reset` 三档开关：`--soft`（只移 HEAD，代码和暂存区保留）、默认 `--mixed`（移 HEAD + 清暂存区，保留工作区代码）、`--hard`（全清空强回滚，慎用！）。已推送到共享远程的历史尽量用 `git revert <commit>` 而非 `reset`。

## 第 33 页

> 原文：
> 常见远程仓库托管平台：
> - GitHub (`https://github.com/`)
> - 码云 Gitee (`https://gitee.com/`) — 服务器在国内，速度更快
> - GitLab (`https://about.gitlab.com/`) — 开源可自建仓库 Web 服务
> 实时学习反馈
> 1. 互联网上提供的一些代码托管服务 _____速度最快。 A Github  B 码云  C GitLab  D 本地仓库

- **精讲**：国内学 ROS2 同步自己的 `ros2_ws` 用 **Gitee** 速度稳；查阅开源 ROS2 包（如 `navigation2`、`slam_toolbox`、`originbot`）主要在 **GitHub**；公司内网常用 **GitLab**。

## 第 34 页

> 原文：
> 答案：`1=> B`
> Git远程仓库 _注册码云账号、创建远程仓库
> 登录码云：`www.gitee.com/login`

- **精讲**：注：题目从国内访问公网托管平台角度选 B（码云）；严格讲 D（本地仓库）根本不是互联网托管服务。

## 第 35 页

> 原文：
> 创建 Git远程仓库

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。展示 Gitee 新建远程仓库网页界面截图，无额外可提取文字（记得新手建空仓时先不勾选自动生成 README/gitignore，便于本地仓库首次 push）。

## 第 36 页

> 原文：
> Git远程仓库 _远程仓库操作
> 添加远程仓库：
> ```bash
> git remote add <shortname><url>
> ```
> （实操需加空格：`git remote add <shortname> <url>`）

- **精讲**：`origin` 只是约定俗成的默认远程仓库别名，就像小名一样，你也可以同时加 `upstream` 指向上游开源 ROS2 仓库。

## 第 37 页

> 原文：
> ```bash
> git remote add origin https://gitee.com/WCCRegistered/hundred-battles.git
> git remote
> git clone 远程仓库地址url
> ```
> （分别用于：添加远程地址、查看已配远程名、完整克隆含所有提交历史）
> 移除无效的远程仓库：

- **精讲**：`git remote -v` 可以顺带把远程 URL 也打印出来，排错常用。ROS2 实战拉取开源包：`cd ~/ros2_ws/src && git clone <url>`（常用 `-b humble` 直接切到 Humble 分支！）。

## 第 38 页

> 原文：
> ```bash
> git remote rm 远程仓库名字
> ```
> 注意：此命令只是从本地移除远程仓库的记录，并不会真正影响到远程仓库。
> 实时学习反馈
> 1. Git如何添加远程仓库 __。 A `git remote add`  B `git add`  C `git commit`  D `git push`
> 2. Git中如何移除无效的远程仓库 ______。 A `git push`  B `git add`  C `git commit`  D `git remote rm`
> 答案：`1=> A   2=>A`

- **精讲**：⚠️ **原稿答案勘误**：第 2 题正确答案为 **`D`（`git remote rm`）**，原稿误印为 `2=>A`！

## 第 39 页

> 原文：
> Git远程仓库 _推送、抓送和拉取（注：原文“抓送”为笔误，应为“抓取”）
> ```bash
> git push [remote-name] [branch-name]
> git fetch
> git pull
> ```
> 注意：`git fetch` 从远程仓库获取最新版本到本地仓库，**不会自动 merge**，需手动 `git merge origin/master`；`git pull` 会**自动 merge**。

- **精讲**：**`git pull = git fetch + git merge`**。多人协作或不想被自动合并弄乱工作区时，先 `git fetch` + `git diff origin/main` 看一眼别人改了啥再合，是最稳的做法。

## 第 40 页

> 原文：
> 实时学习反馈
> 1. Git技术中如何拉取远程仓库代码并自动合并 ______。 A `git pull`  B `git fetch`  C `git add`  D `git push`
> 2. Git技术中如何把本地仓库代码推送至远程仓库 ______。 A `git pull`  B `git fetch`  C `git add`  D `git push`
> 答案：`1=> A   2=>D`
> Git远程仓库 _多人协作冲突问题

- **精讲**：答案准确。接下来演练最容易让人慌张的“推送被拒与代码冲突”。

## 第 41 页

> 原文：
> 为什么会出现冲突：1 不同分支下的合并；2 同一个分支下的 pull 或者 push
> 演示双人克隆与制造冲突：
> ```bash
> git clone https://gitee.com/WCCRegistered/hundred-battles.git wcc
> git clone https://gitee.com/WCCRegistered/hundred-battles.git kalista
> git config --local -user.name ""
> git config --local -user.email ""
> vim a.info
> git commit -am "sumbit file"
> git push
> ```

- **精讲**：勘误：第 3–4 行 `-user.name` 多了短横线，正确写法是 `git config --local user.name "你的名字"`（无前导 `-`）。另 `-am` 仅对**已跟踪**文件自动 `add`+`commit`，新建文件仍需先 `git add`。

## 第 42 页

> 原文：
> 报错：
> ```text
> ! [rejected] master -> master (fetch first)
> error: failed to push some refs to 'https://gitee.com/WCCRegistered/hundred-battles.git'
> hint: Updates were rejected because the remote contains work that you do not have locally...
> ```
> 解决冲突：
> ```bash
> git pull
> vim a.info
> git commit -am "sumbit file2"
> git push
> ```

- **精讲**：看到 `[rejected] ... (fetch first)` 千万别慌，更不要乱敲 `git push --force`！意思是“远程比你新”，按标准流程：**先 `git pull` → 手动解冲突 → `git add` + `git commit` → 再 `git push`**。

## 第 43 页

> 原文：
> 冲突标记示例：
> ```text
> <<<<<<< HEAD
> # 你自己写的
> this is baizhan
> =======
> # 别人写的并且提交了的代码
> public class HelloWorld{}
> >>>>>>> 0b8b926afc79bd22d220bd0cb76ef7d97b5fb5d4
> ```
> 注意：手动删除不要的代码（和 `<<<<<<<`、`=======`、`>>>>>>>` 标记行！），重新提交：
> ```bash
> git commit -am "修改了用户头像信息"
> git push
> ```
> Git远程仓库 _SSH协议推送

- **精讲**：新手常忘删那三行尖括号/等号标记，直接导致 Python/C++/YAML 语法报错！解冲突后一定要确认文件里再也没有 `<<<<<<<`、`=======`、`>>>>>>>`，再 `git add` 并 `git commit`（提示：有时 `git commit -a` 后还应跑一遍 `colcon build` 验证能编过）。

## 第 44 页

> 原文：
> Git 支持的传输协议：本地协议 (Local)、HTTPS、SSH (Secure Shell)、Git 协议
> SSH 专为远程登录会话和其他网络服务提供安全性，防止信息泄露。
> 配置 SSH 协议：
> 1. 使用 `ssh-keygen -t rsa` 生成公钥和私钥（Windows 下保存在 `C:\Users\用户名\.ssh`；Linux 在 `~/.ssh/`）
> 2. 复制公钥文件内容（`id_rsa.pub`）至服务器上

- **精讲**：**一箭双雕**！SSH 密钥既用于免密 `git push` 到 GitHub/Gitee，也用于**免密 SSH 登录 OriginBot 小车**（`ssh-copy-id ubuntu@<小车IP>`）！注意：**公钥 `.pub` 发给别人/服务器，私钥 `id_rsa` 永远留在自己电脑并保持 `chmod 600`！**（现代更推荐 `ssh-keygen -t ed25519`。）

## 第 45 页

> 原文：（仅页码 `45`，纯截图页）

- **精讲**：⚠️ **纯截图页（<30 字符，含图）**。展示 Gitee/服务器粘贴 SSH 公钥界面截图，无额外可提取文字。

## 第 46 页

> 原文：
> 3. 配置完成后就可以正常传输数据了
> 实时学习反馈
> 1. Git技术中使用 __命令生成公钥和私钥。 A `ssh-keygen -t`  B `ssh-keygen rsa`  C `ssh-keygen t rsa`  D `ssh-keygen -t rsa`
> 2. SSH协议主要解决 ______问题。 A 配置麻烦  B 速度  C 信息加密  D 信息泄露
> 答案：`1=> D   2=>D`
> Git分支 __使用分支原因

- **精讲**：记住若使用 SSH 免密推送，远程地址需是 `git@gitee.com:...` 而不是 `https://...`！

## 第 47 页

> 原文：
> 使用分支意味着你可以把你的工作从开发主线上分离开来，以免影响开发主线。
> 查看分支：`git branch`（`-r` 远程分支；`-a` 本地+远程分支）
> 创建分支：`git branch 分支名字`

- **精讲**：ROS2 开发黄金习惯：在 `main`/`master` 上保持“**能编译、小车能安全跑通**”的稳定版本；每次调新算法（如换 A* 规划器、改 YOLO 模型）单开一个分支 `git checkout -b feat/new-planner`，调炸了随时切回 `main`。

## 第 48 页

> 原文：
> 参数：`-m` 修改分支名字
> 切换分支：`git checkout b1`
> 推送至远程仓库分支：`git push 远程仓库名字 分支名字`
> 实时学习反馈
> 1. Git技术中如何创建分支 ______。 A `git add`  B `git checkout`  C `git branch`  D `git commit`
> 2. Git技术中如何切换分支 ______。 A `git add`  B `git checkout`  C `git branch`  D `git commit`

- **精讲**：现代 Git 也常用 `git switch b1` 专门切分支、`git switch -c feat` 创建并切换，比身兼数职的 `checkout` 更直观。

## 第 49 页

> 原文：
> 答案：`1=> C   2=>B`
> Git分支 _合并分支
> 对分支的误解：（配图对比“以为的分支”）

- **精讲**：本页含配图引出第 50–53 页非常经典的“贴纸模型”比喻。

## 第 50 页

> 原文：
> 分支是什么：不是把文件复制到另一个目录改动后再比对放回……
> 分支像贴纸一样：可以把分支想象成一张贴纸，贴在某一个 Commit 上面。当做了一次新的 Commit 之后，这个新的 Commit 会指向它的前一个 Commit。

- **精讲**：**全篇最棒的概念比喻！** 创建分支不是复制整个大工程（几乎 0 毫秒、只写 41 字节），而是多贴了一张叫分支名的便利贴。

## 第 51 页

> 原文：
> “当前的分支”（HEAD 所指分支）会贴到刚做的 Commit 上，HEAD 也跟着前进。
> 结论：Git 分支是一个指标、一张贴纸，贴在某个 Commit 上而已。
> 一个分支不够，就来两个：`git branch cat` 会在当前位置再贴一张 `cat` 贴纸。

- **精讲**：透彻理解“指针移动”，以后遇到“游离 HEAD（detached HEAD）”也能淡定处理。

## 第 52 页

> 原文：
> 执行 `git checkout cat` 切换到 `cat` 分支，此时 HEAD 指向 `cat`；再提交一次新 Commit，指向前一次 Commit。

- **精讲**：切换分支 = 把 `HEAD` 便利贴撕下来挪到另一个分支名上，并同步更新工作区文件。

## 第 53 页

> 原文：
> `cat` 贴纸和 `HEAD` 一起移到新 Commit。
> 合并分支：`git merge b1`
> 切换分支 Git 主要做 2 件事：1 更新暂存区和工作目录；2 变更 HEAD 的位置。
> 合并过的分支可随时删除。
> 实时学习反馈：1. Git技术中如何合并分支 ______。

- **精讲**：提醒：要先把 `B` 合并进 `A`，必须**先 `git checkout A`，再 `git merge B`**！方向别反。

## 第 54 页

> 原文：
> A `git add`  B `git checkout`  C `git branch`  D `git merge`
> 答案：`1=> D`
> Git分支 _删除分支
> 删除本地仓库分支：`git branch -d b1`（未合并需强制改用 `-D`）

- **精讲**：小写 `-d` 是安全删（没合并就拦住你），大写 `-D` 是强制删。

## 第 55 页

> 原文：
> 未合并分支强制删除演示：
> ```text
> $ git branch -d cat
> error: The branch 'cat' is not fully merged.
> If you are sure you want to delete it, run 'git branch -D cat'.
> ```
> ```text
> git branch -D cat
> Deleted branch cat(was b1729234)
> ```

- **精讲**：留意 Git 贴心打印出的 **`was b1729234`**！只要记住那个提交哈希（或事后去 `git reflog` 查），就能瞬间救回。

## 第 56 页

> 原文：
> 删掉分支指标不会让 Commit 立刻消失。救回方法：把贴纸再贴回去！
> ```bash
> git branch new_cat b2323b1
> git branch
> git checkout new_cat
> ```

- **精讲**：（注：原稿第 55 页示例写 `b1729234`、第 56 页正文写 `17b23n3`、代码写 `b2323b1`，实操应填上一步报错里打印的真实 commit ID。）

## 第 57 页

> 原文：
> 删除远程仓库分支：`git push origin -d 分支名字`
> 实时学习反馈
> 1. Git技术中如何删除分支 ______。 A `git branch add`  B `git branch rm`  C `git branch -d`  D `git branch delete`
> 2. Git技术中误删除分支如何找回 ______。 A 找不回来  B 创建分支指定commit记录  C 创建新分支  D 创建分支指定暂存区记录
> 答案：`1=> C   2=>B`

- **精讲**：删除远程分支在团队协作前要先确认别人不再基于该分支开发。

## 第 58 页

> 原文：
> Git分支 _分支综合练习
> 场景：在 `dev` 开发新需求时接到紧急 Bug，需：1 切回 `master`；2 新建 `fix` 修 Bug；3 切回 `master`；4 合并 `fix` 并推送；5 切回 `dev` 继续开发。
> ```bash
> git branch dev
> ```

- **精讲**：非常贴近机器人研发真实场景：你正在 `dev` 调视觉巡线，突然比赛现场发现 `master` 底盘急停阈值有问题，开 `fix` 救急、合完推上小车，再回 `dev` 接着调。

## 第 59 页

> 原文：
> ```bash
> git checkout dev
> # 在dev分支开发新功能：UserDao.java
> git add UserDao.java
> git commit -m "add userdao.java in dev branch"
> git checkout master
> git branch fix
> git checkout fix
> vim a.info
> git commit -a -m "fix update a.info"
> ```

- **精讲**：切换分支前尽量先把当前分支改动 `commit`（或用 `git stash` 暂存起来），以免未提交改动被带到 `fix` 分支上造成污染。

## 第 60 页

> 原文：
> ```bash
> git checkout master
> git merge cat    # ⚠️ 原稿笔误：此处应合并刚刚创建的 fix！
> git push
> git checkout dev
> ```
> Git分支 _合并分支发生冲突了怎么办
> 两个分支对同一文件的同一部分做了不同修改时，会发生合并冲突。

- **精讲**：⚠️ **命令勘误**：接第 59 页上下文，第 2 行 `git merge cat` 应为 **`git merge fix`**。

## 第 61 页

> 原文：
> ```text
> $ git merge b1
> Auto-merging a.txt
> CONFLICT(冲突) (content): Merge conflict in a.txt
> Automatic(自动合并) merge failed; fix conflicts and then commit the result.
> ```
> ```text
> <<<<<<< HEAD
> #master up
> =======
> # b1 up
> >>>>>>> b1
> ```
> 手动保留需要的内容后提交：
> ```bash
> git add a.txt
> git commit -m "test"
> ```

- **精讲**：解合并冲突也是标准 3 步：`编辑删标记保留正确代码` → `git add` → `git commit`。若中途后悔想放弃本次合并，随时 `git merge --abort` 安全退回。

## 第 62 页

> 原文：
> Git标签 _标签概念
> 标签是什么：给历史中某一次提交打上标签标记发布结点（如 `v1.0`、`v1.2`），方便切换到标记时的状态。
> 什么时候用标签：软件完成里程碑（`1.0.0`、`beta-release`）时使用。
> 标签与分支有什么区别

- **精讲**：**ROS2 实践**：每次答辩、比赛或实车稳定验收版本，强烈建议打个 Tag（如 `git tag v1.0-patrol-ok && git push origin v1.0-patrol-ok`），随时能 1 秒回溯到“那天稳稳跑完全场的代码”。

## 第 63 页

> 原文：
> 分支会随着 Commit 移动，但**标签不会**（标签留在原地，分支是“会移动的标签”）。两者被删除时都不影响被指向的对象。
> 实时学习反馈
> 1. Git中标签主要解决 ______问题。 A 速度  B 安全  C 做标记  D 多人协作
> 2. Git中标签和分支的区别描述错误的是 ______。 A 删除不影响对象  B 分支是会移动的标签  C 分支会移动commit  D 标签会移动commit

- **精讲**：记住一句话：分支随提交走，Tag 钉死在里程碑 commit 上。

## 第 64 页

> 原文：
> 答案：`1=> D   2=>A`
> Git标签 _标签基本操作
> ```bash
> git tag            # 列出已有标签
> git tag 标签名字    # 创建标签
> git show 标签名     # 查看标签信息
> ```

- **精讲**：⚠️ **原稿答案严重勘误**：第 63–64 页两道题正确答案应为 **`1=> C`（做标记）**、**`2=> D`（标签不会移动 commit）**，原稿误印为 `1=> D  2=>A`！

## 第 65 页

> 原文：
> 标签推送远程仓库：`git push [remote] [tag]`
> 实时学习反馈
> 1. Git技术中如何创建标签 ______。 A `git log`  B `git tag`  C `git commit`  D `git branch`
> 2. Git技术中如何推送标签至远程仓库 ______。 D `git push [remote] [tag]`

- **精讲**：默认 `git push` **不会**自动把本地标签推上去，必须显式 `git push origin v1.0`（或 `--tags` 推全部）。

## 第 66 页

> 原文：
> 答案：`1=> B   2=>D`
> Git标签 _检出与删除标签
> 检出标签（新建分支指向 tag）：`git checkout -b [branch] [tag]`
> 删除本地标签：`git tag -d [tag]`
> 删除远程标签：`$ git push origin :refs/tags/标签名字`

- **精讲**：也可以直接 `git push origin --delete v1.0` 删远程标签，更好记。

## 第 67 页

> 原文：
> 注意：`:refs/tags/` 是固定写法。
> 实时学习反馈
> 1. Git技术中如何删除标签 ______。 D `git tag -d [tag]`
> 2. Git技术中版如何检出标签 ______。 D `git checkout -b [tag]`（注：完整应为 `git checkout -b [branch] [tag]`）
> 答案：`1=> D   2=>D`
> Git工作流 _Git Flow是什么

- **精讲**：进入团队规范化协作模型 Git Flow。

## 第 68 页

> 原文：
> Git Flow 是什么：通过为功能开发、发布准备和维护分配独立的分支，让发布迭代过程更流畅，为大型项目提供必要结构。
> Git Flow 的常用分支：（配分支流转图）

- **精讲**：个人小项目直接 `main` + `feat/*` 分支就够用；多人大型机器人项目（如底盘组/SLAM 组/UI 组并行开发）可以借鉴 Git Flow。

## 第 69 页

> 原文：
> - `master`：主干分支，开发完成上线的项目版本
> - `hotixes`（笔误，应为 `hotfixes`）：热部署分支，主干补丁
> - `release`：预部署分支，测试工程师调用
> - `develop`：开发分支，开发源代码分支

- **精讲**：5 大分支职责各司其职，核心原则是**保护 `master` 随时可发布**。

## 第 70 页

> 原文：
> - `feature`：功能分支
> - `Master/Develop`：`Master` 上所有 Commit 应打 Tag，`Develop` 基于 `Master` 创建
> - `Feature`：做完必须合并回 `Develop`，合并后一般删除
> - `Release`：基于 `Develop` 创建，测试修 Bug 后合并回 `Master` 和 `Develop`，并在 `Master` 打 Tag

- **精讲**：关键闭环：`Release` 和 `Hotfix` 修完 Bug 都必须**同时合回 `master` 和 `develop`**，否则下次大版本发布时老 Bug 会死灰复燃！

## 第 71 页

> 原文：
> 注意：一旦打了 Release 分支之后不要从 Develop 分支上合并新的改动到 Release 分支。
> `Hotfix` 分支：基于 `Master` 创建，开发完后合并回 `Master` 和 `Develop`，同时在 `Master` 上打 Tag。

- **精讲**：这条“冻版”纪律特别重要——发版前夕绝不把半成品新功能塞进 `release`。

## 第 72 页

> 原文：
> 实时学习反馈
> 1. Git Flow是 _____技术。 D Git进行代码管理的行为规范
> 答案：`1=> D`
> Git工作流 _工作方式示例
> 创建 Develop：
> ```bash
> git branch develop
> git push -u origin develop
> ```

- **精讲**：`-u`（`--set-upstream`）的作用是绑定跟踪关系，以后在这个分支里直接敲 `git push` / `git pull` 就不用重复写 `origin develop` 了。

## 第 73 页

> 原文：
> Git Flow 命令示例：
> ```bash
> # 通过develop新建张三、李四 feature分支
> git checkout -b feature_lisi develop
> git checkout -b feature_zhangsan develop
> git push -u origin feature_lisi
> git push -u origin feature_zhangsan
> # 完成 Feature
> git status && git add . && git commit -m "完成登录模块"
> git push origin feature_lisi
> git push origin feature_zhangsan
> git checkout develop
> # 开始/完成 Release 并打标签
> git checkout -b release-0.1.0 develop
> git checkout master
> git merge --no-ff release-0.1.0
> git push
> git tag v0.1.0
> git push origin v0.1.0
> ```

- **精讲**：留意 **`--no-ff`**（禁用快进合并）：它会强制生成一个合并节点，让分支历史在 `--graph` 里清晰留痕，便于以后整体回滚某个发布或功能。

## 第 74 页

> 原文：
> Hotfix 流程：
> ```bash
> git checkout -b hotfix-0.1.1 master
> git checkout master
> git merge --no-ff hotfix-0.1.1
> git push
> git tag v0.1.1
> git push origin v0.1.1
> ```
> 在 IDEA使用 Git_配置 Git：File → Settings → Version Control → Git

- **精讲**：（提醒：完整 Git Flow 在 `hotfix` 合并回 `master` 后也别忘了同步合回 `develop`。）p.74–86 为 IntelliJ IDEA 图形界面操作演示（Java 背景课程遗留）；**ROS2 开发通常把同套思路迁移到 VS Code Git 面板或终端命令**。

## 第 75 页

> 原文：
> 配置git
> 在 IDEA中创建工程并将工程添加至 Git
> 新建项目

- **精讲**：含 IDEA 设置与新建项目配图。VS Code 用户装好系统 `git` 后打开 `~/ros2_ws` 即可直接在左侧“源代码管理”面板使用。

## 第 76 页

> 原文：
> 创建 maven项目

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。IDEA 创建 Maven 项目截图（ROS2 用 `ros2 pkg create` 创建包，无需 Maven）。

## 第 77 页

> 原文：
> 在 IDEA使用 Git_基本操作

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。章节过渡与界面截图，无额外可提取文字。

## 第 78 页

> 原文：
> 忽略列文件：安装 ignore插件并重启；新建 `.gitignore` 文件

- **精讲**：VS Code 或命令行直接 `touch .gitignore` 即可，无需插件。

## 第 79 页

> 原文：
> 添加忽略项（Java 示例）：
> ```gitignore
> .gitignore
> .idea/*
> HelloWorld.iml
> target
> ```
> 将文件加入暂存区

- **精讲**：注意通常**不要把 `.gitignore` 本身写进 `.gitignore`**！团队要共享统一的忽略规则（例如 `build/ install/ log/`），所以应该把 `.gitignore` 提交进仓库。

## 第 80 页

> 原文：
> 提交文件 / 编写提交信息 / 推送至远程仓

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。IDEA 提交与推送对话框截图，无额外可提取文字。

## 第 81 页

> 原文：
> 填写远程仓库 url地址 / 提交到远程仓库

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。IDEA 添加远程 URL 与 Push 截图，无额外可提取文字。

## 第 82 页

> 原文：
> 从远程仓克隆 / 从远程仓库拉取

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。IDEA Clone 与 Pull 菜单截图，无额外可提取文字。

## 第 83 页

> 原文：
> 版本对比
> 在 IDEA使用 Git_分支操作
> 创建分支 / 创建并切换

- **精讲**：含版本对比（Diff）与分支弹窗截图。等价命令行：`git diff`、`git checkout -b <分支>`。

## 第 84 页

> 原文：
> 切换分支 / 分支合并
> 在 IDEA使用 Git_解决冲突

- **精讲**：含分支切换与合并操作截图。VS Code 也提供三栏合并编辑器（Accept Current / Incoming / Both），解冲突比纯手改尖括号更直观。

## 第 85 页

> 原文：
> 手动解决冲突 / 手动修改最终版本

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。IDEA 三栏冲突解决界面截图，无额外可提取文字。

## 第 86 页

> 原文：
> 最后提交代码

- **精讲**：⚠️ **低文本截图页（<30 字符，含图）**。末页提交完成截图，无额外可提取文字。

---

## 本篇速查表（ROS2 `ros2_ws` 日常工作流）

| 场景 | 推荐命令 | 注意事项 |
| --- | --- | --- |
| 首次配置 | `git config --global user.name "..."` & `user.email "..."` | 写入 `~/.gitconfig`；配 `ssh-keygen` 可同时用于 Git 与 OriginBot 免密登录 |
| 初始化与忽略 | `cd ~/ros2_ws/src && git init` + `.gitignore` | **必忽略** `build/ install/ log/ __pycache__/ *.pyc *.db3 *.mcap` |
| 日常保存快照 | `git status -s` → `git diff` → `git add <file>` → `git commit -m "..."` | 离线在调试场地也能随时 commit |
| 查看历史 / 救砖 | `git log --oneline --graph --all` / `git reflog` | `reflog` 是误 reset/删分支的终极后悔药 |
| 撤销修改 | 工作区 `git checkout -- <file>` / 取消暂存 `git reset HEAD <file>` | 新版也可用 `git restore [--staged] <file>` |
| 远程协作 | `git clone -b humble <url>`、`git fetch`/`pull`、`git push -u origin <branch>` | 遇 `[rejected]` 先 `pull` 解冲突，禁盲目 `--force` |
| 分支与里程碑 | `git checkout -b feat/xxx`、`git merge --no-ff`、`git tag v1.0` | 赛前/验收打 Tag 锁死稳定版，Tag 需单独 `git push origin v1.0` |
| 原稿答案勘误 | p.15(`A`)、p.27(`A`)、p.38(`D`)、p.64(`1C,2D`)、p.60(`merge fix`) | 已在对应页逐条标注 |

[返回总索引](../00_PDF逐句精读总索引.md)
