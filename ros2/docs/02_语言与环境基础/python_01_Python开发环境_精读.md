# Python 01：Python 开发环境（逐页逐句精读）

> **对应原 PDF**：`2 ROS2语言基础/python/文档/01_Python开发环境.pdf`（共 **8** 页，提取总字符 **1,851**）
> **低文本页提示**：第 **8** 页（`<30` 字符，仅包含第 7 页选择题的答案 `1=>D` 与页码）。此外，原 PDF 的 8 个页面均检测出图片对象（多为安装/配置截图、标题配图或页脚徽标）；本精读严格依据已提取文本，凡文本未覆盖的截图细节均如实标注。
> **与 ROS 2 / `patrol_bot` 关联**：在 Ubuntu、WSL2 或容器内开发 `patrol_core` / `patrol_vision`（`rclpy`）时，IDE 的“选对 Python 解释器”习惯直接决定能否正确补全 `rclpy`、`numpy`、`patrol_interfaces`。

---

## 第 1 页

> 原文：
> PyCharm安装与配置
> IDE是集成开发环境 (Integrated Development Environment) 的缩写。它是一个软件应用程序，为软件开发提供全面的功能。IDE 通常至少包含以下组件：
> - 源代码编辑器 : 提供语法高亮、自动补全、代码折叠等功能，方便开发者编写和编辑代码。
> - 构建自动化工具 : 自动化编译、链接、打包等构建过程，简化软件构建流程。
> - 调试器 : 帮助开发者查找和修复代码中的错误

- **精讲**：把编写 Python 程序想象成做木工——你可以只用一把锯子（记事本），但 IDE 就像把工作台、电锯、卡尺全集成在一起的“全能木工坊”。其中：
  - **源代码编辑器**：帮你给关键字上色、补全变量名、折叠长函数；
  - **构建自动化工具**：在 ROS 2 里对应 `colcon build`（自动调用 `ament_python` / `ament_cmake` 完成编译与打包）；
  - **调试器（Debugger）**：让你打断点、逐行单步执行、查看变量实时值，比到处写 `print()` 高效得多。

> 原文：
> PyCharm出自 JetBrains之手。是一种 Python IDE，带有一整套可以帮助用户在使用 Python语言开发时提高其效率的工具，比如调试、语法高亮、 Project管理、代码跳转、智能提示、自动完成、单元测试、版本控制。此外，该 IDE提供了一些高级功能，以用于支持 Django框架下的专业 Web开发

- **精讲**：PyCharm 是专为 Python 打造的重型专业 IDE，开箱即用。提到的“单元测试”在 `patrol_core/test/` 中对应 `pytest`，“版本控制”对应 Git。

> 原文：
> Pycharm的优点
> 方便的环境管理
> 自动导入包
> 方便的代码调试
> Git管理
> Pycharm的缺点
> 刚开始打开，索引包较慢
> 内存占用太高 (3G左右 )

- **精讲**：
  - **优点**：新建项目就能绑定独立虚拟环境，敲 `Path` 或 `Node` 时可自动帮你补 `from ... import ...`，断点调试与 Git 差异对比都很直观。
  - **缺点**：首次打开会扫描并建立所有依赖包的索引，启动偏慢且吃内存（原注约 3 GB；实际随项目和插件规模可能更高）。
  - **ROS 2 关联**：在配置较低的虚拟机（如 VMware 跑 Ubuntu）或直接远程开发 OriginBot 机载板（RDK X5）时，PyCharm 容易卡顿，因此 ROS 2 社区更常选下文的 VSCode。

---

## 第 2 页

> 原文：
> Pycharm的下载
> https://www.jetbrains.com/pycharm/download
>
> Pycharm的安装
> 双击安装文件，直接安装即可
> 注意

- **精讲**：给出官方下载页与 Windows 常规安装方式。原页末尾的“注意”引出第 3 页的安装路径提醒，PDF 原页可能附带下载/安装向导截图（仅基于提取文本无法还原截图中的勾选选项）。
- **ROS 2 补充**：若在 Ubuntu 上安装，通常会通过 JetBrains Toolbox 或解压 `.tar.gz` 运行 `bin/pycharm.sh`，并且**须从已经 `source /opt/ros/<distro>/setup.bash` 和工作空间 `install/setup.bash` 的终端启动**，这样 PyCharm 才能识别 ROS 2 环境变量与 `rclpy` 包。

---

## 第 3 页

> 原文：
> windows系统尽量不要安装 C盘，导致系统盘满后，会影响系统卡、慢
>
> Pycharm环境配置
> 创建项目时，配置 Python环境
> 创建项目后配置

- **精讲**：
  - **不装 C 盘的原因**：Windows 系统盘（C 盘）还要承载虚拟内存、更新缓存与各种用户数据；IDE 本体加索引缓存动辄占用数 GB，装在 D 盘等非系统盘更稳妥。
  - **环境配置的两种时机**：建项目时绑定解释器，或者进项目后在 Settings → Project → Python Interpreter 里切换。原 PDF 本页含图片对象（大概率为界面配置截图），文本未包含具体点击菜单路径。
  - **ROS 2 避坑**：无论哪个时机，ROS 2 Python 节点（如 `patrol_core`）务必指向系统自带的 `/usr/bin/python3`（而非新建的空 venv 或 Conda base），因为 `rclpy` 和消息包（`patrol_interfaces`）是由 `apt` 和 `colcon` 安装在系统 Python / `install/` 路径下的。

---

## 第 4 页

> 原文：
> 实时学习反馈
> 1. 关于 PyCharm说法错误的是？
> A    PyCharm可以用于开发 Python程序
> B    PyCharm各版本都可以免费使用
> C    PyCharm需要配合 Python解释器运行程序
> D    PyCharm优势是默认集成组件多 ,功能多
>
> 答案
> 1=>B

- **精讲**：选 **B**。按本 PDF 编写时的版本划分，PyCharm 分为免费的社区版（Community）和付费的专业版（Professional，支持 Django/数据库等高级功能），并不是所有版本都免费。注意 C 选项是初学者最易混淆的点：**IDE 只是“写代码和调度的工具”，真正执行代码的是 Python 解释器**（例如 `python3`），所以装了 PyCharm 还要装/选 Python 解释器。

---

## 第 5 页

> 原文：
> VSCode安装与配置
> VSCode（ Visual Studio Code）出自微软之手，以界面简洁，轻量著称
> VSCode是一款免费开源的现代化轻量级代码编辑器，支持几乎所有主流的开发语言的语法高亮、智能代码补全、自定义热键、括号匹配、代码片段、代码对比 Diff、 GIT 等特性，支持插件扩展，并针对网页开发和云端应用开发做了优化

- **精讲**：VSCode 本质上是“轻量级编辑器 + 插件生态”：本体只负责最核心的编辑、查找、Git、终端集成，其余语言能力按需装插件。而且完全免费（注：官方发布二进制包含微软定制配置，核心仓库 Code - OSS 开源）。
- **ROS 2 关联**：`patrol_bot` 项目同时包含 Python（`patrol_core`、`patrol_vision`）、C++/CMake（`patrol_interfaces`）、XML/URDF/Xacro（`patrol_description`）、SDF（`patrol_gazebo`）、YAML（`patrol_navigation` / `patrol_bringup`）和 Lua（Cartographer）。VSCode 一个窗口就能通吃所有这些文件格式，配合 **Remote - SSH** 还能直接编辑 OriginBot 小车上的代码。

> 原文：
> VSCode编辑器支持多种语言和文件格式的编写，已经支持了如下 37种语言或文件： F#、 HandleBars、 Markdown、 Python、 Jade、 PHP、 Haxe、 Ruby、 Sass、 Rust、 PowerShell、 Groovy、 R、 Makefile、 HTML、 JSON、 TypeScript、 Batch、 Visual Basic、 Swift、 Less、 SQL、 XML、 Lua、 Go、 C++、 Ini、 Razor、 Clojure、 C#、 Objective-C、 CSS、 JavaScript、 Perl、 Coffee Script、 Java、 Dockerfile

- **精讲**：这里列举了 VSCode 原生支持语法高亮的常见文件类型，其中 **Python、C++、XML、Lua、Markdown、Dockerfile、Makefile** 在 ROS 2 开发中都会直接用到。

> 原文：
> VSCode的优点
> 启动超快，相比于 Pycharm
> 内存占用小（没有漫长等待索引过程）
> 界面好看，有着丰富的主题配色（ pycharm也不差）

- **精讲**：在虚拟机、轻薄本、远程容器里开发 ROS 2 时，VSCode 的低内存占用和秒开体验优势非常明显。

---

## 第 6 页

> 原文：
> VSCode的缺点
> 插件需要安装太多
> 默认不支持 python的自动导包功能

- **精讲**：因为默认精简，刚装好时需要手动挑选扩展；另外需要配合 `Python` + `Pylance` 插件开启自动导入（auto-import）才能获得接近 PyCharm 的体验。

> 原文：
> VSCode的下载
> https://code.visualstudio.com/Download
> VSCode环境配置
> 虽然 VSCode支持开发多种语言，但默认并没有配置开发 Python插件，因此需要安装 Python插件
> 具体环境配置步骤
> 安装 Python组件
> 点击 -左侧插件图表 (4个小方块 )
> 输入 Python
> 点击安装即可
> 选择 Python解释器
> VSCode左下角选择 Python版本
> 若是没有选择 Python解释窗口，需要建立一个 Python文件即可

- **精讲**：
  - 原文“插件图表”是笔误，应为“插件**图标**”（左侧活动栏 4 个小方块的 Extensions 图标）。
  - 安装好微软官方 Python 扩展后，新建或打开一个 `.py` 文件，VSCode 才会激活 Python 语言服务，并在左下角（新版 VSCode 通常在**右下角状态栏**）显示当前选中的 Python 解释器版本；也可以按 `Ctrl+Shift+P` 输入 `Python: Select Interpreter` 快速切换。
  - **ROS 2 实用提示**：写 `patrol_core` 节点时，如果在 Windows 本地用 `pytest` 跑纯 Python 核心测试（`patrol_core/core/`），选中装有 `pytest`/`numpy` 的 Python 即可；若在 Ubuntu / Docker 中调试 `rclpy` 节点，则需选择 `/usr/bin/python3` 并在 `settings.json` 中将 `ros2_ws/install/.../site-packages` 加入 `python.analysis.extraPaths`。原页同样可能含操作截图，文本未覆盖具体截图界面。

---

## 第 7 页

> 原文：
> 实时学习反馈
> 1. 关于 VSCode说法错误的是？
> A    VSCode可以用于开发 Python程序
> B    VSCode各版本都可以免费使用
> C    VSCode需要配合 Python解释器运行程序
> D    VSCode优势是默认集成组件多 ,功能多

- **精讲**：本题与第 4 页 PyCharm 题目形成镜像对比。正确答案位于第 8 页，选 **D**——VSCode 的优势恰恰是**轻量、启动快、按需装插件**，而不是“默认集成组件多”（那是 PyCharm 的定位）。

---

## 第 8 页

> 原文：
> 1=>D

- **精讲**：`[低文本尾页]` 本页仅包含第 7 页选择题的答案 `1=>D` 与页码 `8`（共 4 个有效字符），属于正文排版溢出产生的尾页，无新知识点。

---

## 本篇速查表

| 维度 | PyCharm | VSCode | ROS 2 / `patrol_bot` 建议 |
| --- | --- | --- | --- |
| 定位 | 专业重型 Python IDE | 轻量级编辑器 + 插件生态 | 推荐 **VSCode**（兼顾 Python/C++/XML/YAML/Lua） |
| 免费情况 | 社区版免费，专业版收费（按原 PDF 说法） | 免费 | 均免费可用，无授权门槛 |
| 资源占用 | 启动索引慢，约 3 GB 内存 | 秒开、内存低 | 虚拟机与 RDK X5 远程开发首选 VSCode |
| 自动导包 | 开箱即支持 | 需装 Python/Pylance 插件 | 安装 Python + C/C++ + YAML + XML 扩展 |
| 解释器配置 | 新建项目时或 Settings 中选择 | 状态栏点击或 `Ctrl+Shift+P` | 跑 ROS 2 必须选系统 `/usr/bin/python3` 并先 `source setup.bash` |

**常见避坑清单**：
1. **IDE ≠ Python 解释器**：装了 PyCharm/VSCode 后仍需安装并选对 Python 解释器。
2. **Windows 安装路径**：尽量避开 C 盘，以免系统盘空间吃紧拖慢电脑。
3. **ROS 2 环境变量继承**：编辑器若报错找不到 `rclpy` 或 `patrol_interfaces`，先确认终端是否执行过 `source /opt/ros/<distro>/setup.bash` 与 `source ros2_ws/install/setup.bash`。
4. **原文笔误**：第 6 页“插件图表”应为“插件图标”。

[返回总索引](../00_PDF逐句精读总索引.md)
