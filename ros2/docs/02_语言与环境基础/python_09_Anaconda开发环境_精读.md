# Python 09｜Anaconda 开发环境（逐页逐句精读）

> 源文件：`2 ROS2语言基础/python/文档/09_Anaconda开发环境.pdf`（共 34 页，提取文本 9,202 字符）  
> 提取源：[09_Anaconda开发环境.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/09_Anaconda开发环境.txt)  
> ⚠️ **低文本/截图页声明**：本 PDF 第 **32 页**（2 字符，含 2 图）、第 **34 页**（11 字符，含 1 图）为截图/极少文字页；另全篇 34 页均含安装界面或 VS Code 截图，纯文本提取不含图中按钮位置，下文已如实标注。

> [!CAUTION]
> **ROS 2 学员必读：Conda 与 Ubuntu 系统 Python 冲突警告！**  
> 在 Windows 上学 Python 基础或 AI/视觉实验时，Anaconda/Miniconda 很好用；但进入 **Ubuntu + ROS 2（Humble Python 3.10 / Jazzy Python 3.12）** 开发后，**ROS 2 依赖的是系统自带的 `/usr/bin/python3`**（`rclpy`、`colcon`、`rosidl`、`empy`、`lark` 等均按系统 Python ABI 编译）。  
> 如果 Conda 自动激活了 `(base)` 环境（`auto_activate_base: true`），在终端执行 `colcon build` 或运行 ROS 2 Python 节点时极易报 `ModuleNotFoundError: No module named 'em'` / `'yaml'` / `'lark'` 或 C++ 动态库冲突！  
> **正确姿势**：务必在 Ubuntu 上执行 `conda config --set auto_activate_base false`（见第 9 页），编译/运行 ROS 2 前确认提示符前**没有 `(base)`**（必要时执行 `conda deactivate`）；仅在独立做深度学习/视觉离线训练时才按需激活 Conda 环境。

---

## 第 1 页

> 原文：Anaconda与 Miniconda介绍  
> Anaconda指的是一个非常强大的Python发行版本，其包含了conda、Python等180多个科学包及其依赖项。因为包含了大量的科学包，Anaconda 的下载文件比较大，如果只需要某些包，或者需要节省带宽或存储空间，也可以使用Miniconda这个较小的发行版（仅包含conda和 Python）  
> conda是一个开源的包、环境管理器，可以用于在同一个机器上安装不同版本的软件包及其依赖，并能够在不同的环境之间切换  
> 下载  
> Miniconda下载地址  
> `https://repo.anaconda.com/miniconda/`  
> `https://mirrors.tuna.tsinghua.edu.cn/anaconda/miniconda/`  
> 安装  
> 打开安装包，做如下操作：  
> 1 点击next

- **精讲**：**首选 Miniconda**（体积小、按需装包、不臃肿）。下载优先用国内清华镜像站，速度更快。*注：本页含下载/安装界面截图，纯文本未提取。*

---

## 第 2 页

> 原文：1 同意协议，点击I Agree  
> 1 选择同意哪些用户使用此软件，任意选择即可：

- **精讲**：Windows 安装向导中建议选 **Just Me（仅当前用户）**，避免后续装包需要管理员权限。*注：含安装步骤截图。*

---

## 第 3 页

> 原文：1 修改安装的路径  
> 注意：路径不要有特殊字符，不然后期创建虚拟环境可能会出现问题

- **精讲**：路径**不要含中文、空格或特殊符号**（例如用 `D:\miniconda3`），这是 Windows Python 与机器人开发工具链通用的铁律。*注：含路径选择截图。*

---

## 第 4 页

> 原文：1 增加环境变量到系统，勾选增加环境变量，点击安装  
> 1 等待安装完成

- **精讲**：新版本 Miniconda 安装向导一般会提示“不推荐将 Conda 加入系统 PATH”（以免遮蔽其他 Python）；若勾选加入 PATH 方便命令行使用，务必注意多 Python 并存时用 `where python`（Windows）或 `which python3`（Linux）确认当前用的是哪一个解释器。*注：含勾选界面截图。*

---

## 第 5 页

> 原文：2 完成安装，点击Next  
> 3 完成安装，不需要勾选这2个选项

- **精讲**：末尾通常有打开教程/新手引导等复选框，取消勾选直接点击 Finish 即可。*注：含完成界面截图。*

---

## 第 6 页

> 原文：4 确认安装是否完成，通过PowerShell查看  
> 实时学习反馈  
> 1. 关于 Anaconda说法错误的是？  
> A Anaconda是一款Web应用程序框架  
> B Anaconda指的是一个开源的Python发行版本  
> C Anaconda安装时需要注意增加环境变量  
> D Anaconda可以安装Mini版本

- **精讲**：在 PowerShell 输入 `conda --version` 验证安装（若报错见第 9 页 `conda init powershell`）。Anaconda 是数据科学/Python 发行版，不是 Web 框架（答案见第 7 页：A）。

---

## 第 7 页

> 原文：答案 1=>A  
> Conda虚拟环境  
> Python 应用经常需要使用一些包第三方包或者模块，有时需要依赖特定的包或者库的版本，所以不能有一个能适应所有 Python 应用的软件环境  
> 很多时候不同的 Python 应用所依赖的版本是冲突的，满足了其中一个，另一个则无法运行，解决这一问题的方法是虚拟环境。

- **精讲**：典型冲突场景：视觉项目 A 需要 `numpy==1.24`（兼容旧版 OpenCV/ROS 2 Humble），实验项目 B 需要 `numpy==2.x`——没有虚拟环境就会顾此失彼。

---

## 第 8 页

> 原文：虚拟环境是一个包含了特定 Python 解析器以及一些软件包，不同的应用程序可以使用不同的虚拟环境，从而解决了依赖冲突问题，而且虚拟环境中只需要安装应用相关的包或者模块，可以给部署提供便利  
> 建议：如果使用anaconda进行多个项目开发，最好创建不同的虚拟环境，也就是为每个项目配置独立的虚拟环境，使得彼此之间不会受到任何干扰  
> Anaconda虚拟环境命令  
> 显示已存在虚拟环境：`conda info --envs`  
> 创建虚拟环境：`conda create -n 虚拟环境名称 python=版本号`  
> 删除虚拟环境：`conda remove -n 虚拟环境名称 --all`  
> 激活\进入虚拟环境：`activate 虚拟环境名称`  
> 退出虚拟环境：

- **精讲**：注意现代 Conda（>=4.6）统一推荐 **`conda activate 环境名`** 和 **`conda deactivate`**（退出命令在第 9 页）。另外在纯 Python 项目中，标准库自带的 `python3 -m venv .venv` 往往更轻量，也更不容易污染 ROS 2 系统库。

---

## 第 9 页

> 原文：说明：创建虚拟环境后，默认会在Anaconda安装目录的envs下，创建虚拟环境相关文件  
> 创建的虚拟环境仅安装一些必须软件包，例如pip等。如果需要安装Anaconda所有库，需要使用如下命令：  
> `conda create -n 虚拟环境名称 python=版本号 anaconda`  
> PowerShell无法激活虚拟环境  
> 问题：在使用PowerShell激活虚拟环境时，发现激活无效，而在CMD中可以  
> 解决方案：  
> 1 检查是否是执行脚本的权限，或者直接开启权限，使用管理员权限下，执行命令: `Set-ExecutionPolicy RemoteSigned` ,输入Y即可  
> 2 必须将Anaconda 写入环境变量。使用管理员权限下，执行命令：`conda init powershell`  
> 3 Conda版本小于4.6,编写命令不加conda命令: `activate 环境名` ，大于4.6使用 `conda activate 环境名`  
> 修改完后，重启下powershell  
> PowerShell显示虚拟环境名称  
> 在终端输入 `conda config --set auto_activate_base false` ，即可  
> 如果又反悔了，想显示了，可以使用如下命令：`conda config --set auto_activate_base true`  
> 退出虚拟环境：`deactivate 虚拟环境名称`

- **精讲**：本页最有价值的一条命令就是 **`conda config --set auto_activate_base false`**！在 Ubuntu 上装了 Conda 又同时开发 ROS 2 时，关掉自动激活 base 是避免 `colcon build` 翻车的黄金保命操作。*注：原文 `--set` 在 PDF 中有排版空格 `- - set`，实际命令必须紧连写为 `--set`。*

---

## 第 10 页

> 原文：实时学习反馈  
> 1. 关于 Anaconda虚拟环境说法错误的是？  
> A 虚拟环境内可以解决解析器与模块包的版本问题  
> B `conda info --envs` 显示已存在虚拟环境  
> C `conda create -n 虚拟环境名称 python=版本号` 创建新的虚拟环境  
> D `conda activate 虚拟环境名称` 可以切换虚拟环境  
> 答案 1=>A  
> Conda软件模块的管理

- **精讲**：*教材题目勘误*：原 PDF 的 A、B、C、D 四个选项表述**实际上都正确**，标准答案却标了 `1=>A`——极可能是原作者出题时误删了 A 选项里的“不”字（原意应为“虚拟环境**不能**解决……”）。学习时请记住正确概念：虚拟环境**确实可以**解决解释器与包版本冲突！

---

## 第 11 页

> 原文：conda是一个软件的管理器，可用来下载、删除Python的软件包(与pip有些类似)  
> 安装：`conda install 软件/模块`  
> 卸载：`conda remove 软件/模块`  
> 查看：`conda list`  
> pip管理  
> 安装：`pip install 软件/模块`  
> 卸载：`pip uninstall 软件/模块`  
> 查看：`pip list`  
> conda 对比 pip  
> conda在安装包时会同时处理所有依赖关系，包括：Python解释器版本、C/C++库、CUDA等硬件相关的依赖、其他编程语言的依赖  
> conda使用严格的依赖解析器，可以预先检查所有依赖冲突  
> pip只管理Python包，不管理系统级别的依赖  
> 实时学习反馈  
> 1. 关于 Conda软件管理说法错误的是？  
> A `conda install 包` 命令是安装包  
> B `conda remove 包` 命令是卸载包  
> C `conda list` 命令是查看当前包  
> D `pip remove 包` 命令是卸载包

- **精讲**：记住卸载命令区别：**`conda remove` vs `pip uninstall`**（没有 `pip remove`）。另外在 Conda 环境里尽量先用 `conda install`，找不到再用 `pip install`，减少两者混装导致的依赖冲突。在 Ubuntu ROS 2 下，ROS 包优先用 `sudo apt install ros-<distro>-xxx` 与 `rosdep install` 管理。

---

## 第 12 页

> 原文：答案 1=>D  
> 数据源与路径设置  
> 需要掌握点：设置虚拟环境目录 / 设置下载软件的数据源 / 设置缓存目录  
> 配置文件  
> Linux用户可以通过修改用户目录下的 `.condarc` 文件  
> Windows 用户无法直接创建名为 `.condarc` 的文件，可先执行 `conda config` 生成该文件之后再修改  
> 清华大学开源软件镜像站 `https://mirrors.tuna.tsinghua.edu.cn/help/anaconda/`

- **精讲**：国内网络配置清华/中科大镜像源能大幅加快装包速度；Windows 资源管理器确实不便新建以 `.` 开头的文件，用 `conda config --show-sources` 可查看当前生效的 `.condarc` 位置。

---

## 第 13 页

> 原文：命令  
> conda数据源

```yaml
channels:
  - defaults
show_channel_urls: true
default_channels:
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/r
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/msys2
custom_channels:
  conda-forge: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
  pytorch: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
```

- **精讲**：`.condarc` 本身就是 **YAML 格式**（注意缩进只能用空格不能用 Tab）！ROS 2 的参数文件（如 `nav2_jazzy.yaml`、`sim_mock.yaml`）也是 YAML，提前熟悉键-值与 `- ` 列表语法很有帮助。

---

## 第 14 页

> 原文：pip数据源  
> 设置虚拟环境目录  
> 设置缓存软件目录  
> 实时学习反馈

```bash
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/msys2/
```

```bash
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```

```yaml
envs_dirs:
  - D:\miniconda3\envs
```

```yaml
pkgs_dirs:
  - D:\miniconda\pkgs
```

- **精讲**：*时效提示*：`pkgs/free` 是非常老的归档通道，现代使用优先保留 `pkgs/main` 和 `conda-forge` 即可。此外将 `envs_dirs` 和 `pkgs_dirs` 改到非系统盘（如 `D:`）能节省 C 盘空间（注意路径名保持一致，原文两处分别写了 `miniconda3` 和 `miniconda`）。

---

## 第 15 页

> 原文：1. 如何错误地配置 Conda或 pip软件镜像站？  
> A 可以通过.condarc配置设置  
> B 可以通过`conda config --add channels`命令设置  
> C 可以通过`pip config set global.index-url`设置  
> D 可以通过`conda config set global.index-url`设置  
> 答案 1=>D  
> Jupyter notebook安装与启动  
> 介绍  
> Jupyter Notebook是基于网页的用于交互计算的应用程序。其可被应用于全过程计算：开发、文档编写、运行代码和展示结果

- **精讲**：`global.index-url` 是 `pip` 的配置项，不是 `conda` 的。Jupyter 非常适合做**数据分析、视觉阈值调参、SLAM 轨迹/误差绘图**等探索性实验。

---

## 第 16 页

> 原文：简而言之，Jupyter Notebook是以网页的形式打开，可以在网页页面中直接 编写代码和运行代码，代码的运行结果也会直接在代码块下显示  
> 如在编程过程中需要编写说明文档，可在同一个页面中直接编写，便于作及时的说明和解释  
> 文档：The Jupyter Notebook — Jupyter Notebook 6.4.8 documentation (jupyter-notebook.readthedocs.io)  
> 特点：编程时具有语法高亮、缩进、tab补全的功能 / 可直接通过浏览器运行代码，同时在代码块下方展示运行结果 / 以富媒体格式展示计算结果（HTML，LaTeX，PNG，SVG等） / 支持Markdown语法 / 支持使用LaTeX编写数学性说明  
> 提示：Anaconda完整版已经默认安装，Miniconda没有安装  
> 使用 Anaconda安装：`conda install jupyter notebook`  
> 使用 pip安装：`pip install jupyter`  
> 注意：老版本的pip在安装Jupyter Notebook过程中或面临依赖项无法同步安装的问题。因此需要先把pip升级到最新版本。

- **精讲**：Jupyter Notebook 文件后缀是 `.ipynb`，本质是 JSON 文本，里面交替存放代码单元和 Markdown/公式单元。若在视觉/ROS 2 实验中调 HSV 颜色阈值，用 Notebook 可边改参数边直接看输出图像，效率极高。

---

## 第 17 页

> 原文：运行 Jupyter Notebook  
> 执行命令之后，在终端中将会显示一系列notebook的服务器信息，同时浏览器将会自动启动Jupyter Notebook。  
> 注意：之后在Jupyter Notebook的所有操作，都请保持终端不要关闭，因为一旦关闭终端，就会断开与本地服务器的链接，将无法在Jupyter Notebook中进行其他操作  
> 浏览器地址栏中默认地将会显示： `http://localhost:8888` 。其中，“localhost”指的是本机，“8888”则是端口号。  
> 如果同时启动了多个Jupyter Notebook，由于默认端口“8888”被占用，因此地址栏中的数字将从“8888”起，每多启动一个Jupyter Notebook数字就加1，如“8889”、“8890”……

```bash
pip install --upgrade pip
jupyter notebook
```

```text
$ jupyter notebook
[I 08:58:24.417 NotebookApp] Serving notebooks from local directory: /Users/catherine
[I 08:58:24.417 NotebookApp] 0 active kernels
[I 08:58:24.417 NotebookApp] The Jupyter Notebook is running at: http://localhost:8888/
[I 08:58:24.417 NotebookApp] Use Control-C to stop this server and shut down all kernels (twice to skip confirmation).
```

- **精讲**：Jupyter 采用了经典的**浏览器前端 + 本地 Python 内核后端（Server）**架构，所以关掉终端等于停掉后端服务器，网页里就无法运行代码了。

---

## 第 18 页

> 原文：指定端口启动  
> 如果想自定义端口号来启动Jupyter Notebook，可以在终端中输入以下命令：  
> 实时学习反馈  
> 1. 关于 Jupyter Notebook说法错误的是？  
> A Jupyter Notebook是一款基于网页的用于交互计算的应用程序  
> B Jupyter Notebook默认的端口号是8888  
> C Jupyter Notebook可以通过 `--port` 参数修改端口号  
> D Jupyter Notebook开启后可以直接退出命令行  
> 答案 1=>D  
> Jupyter notebook修改主目录

```bash
# jupyter notebook --port <port_number>
jupyter notebook --port 9999
```

- **精讲**：在机器人板端（如 OriginBot RDK X5）做远程实验时，还可以用 `jupyter notebook --no-browser --port 8888` 避免板端弹出浏览器，配合 SSH 端口转发在本机访问。

---

## 第 19 页

> 原文：当执行完启动命令之后，浏览器将会进入到Notebook的主页面，如下图所示：  
> 注意：默认Jupyter notebook所编写的文档是默认当前的家目录，或者启动命令的目录。如果想要修改默认文件存储路径，那需要修改Jupyter Notebook的文件存放路径  
> 创建文件夹/目录  
> 配置文件路径  
> 生成配置文件：`jupyter notebook --generate-config`  
> 提示：常规的情况下，Windows和Linux/macOS的配置文件所在路径在家目录下的 `.jupyter` 下，配置文件名：`jupyter_notebook_config.py`  
> 文件配置：找到 `c.NotebookApp.notebook_dir` 修改目录  
> 验证结果

- **精讲**：*版本补充*：Jupyter Notebook 7+（基于 JupyterLab）中该配置项改为 `c.ServerApp.root_dir`；如果只是临时想打开某个项目目录，其实直接在终端 `cd` 到目标目录后再执行 `jupyter notebook` 最简单。*注：含主页面截图。*

---

## 第 20 页

> 原文：在终端中输入命令 `jupyter notebook` 打开Jupyter Notebook，此时看到一个清爽的界面，就说明成功了！  
> 实时学习反馈  
> 1. 关于 Jupyter Notebook工作目录说法错误的是？  
> A Jupyter Notebook默认工作目录是用户的家目录  
> B Jupyter Notebook不能修改工作目录  
> C Jupyter Notebook修改工作目录通过 `c.NotebookApp.notebook_dir` 参数修改路径  
> D Jupyter Notebook修改工作目录需要生成配置文件  
> 答案 1=>B  
> Jupyter notebook文件操作

- **精讲**：B 明显错误，既可在启动时切目录，也可通过配置文件或 `--notebook-dir` 指定。

---

## 第 21 页

> 原文：操作Jupyter内的文件途径有2种：  
> - 服务与客户端在 同一台设备上，可以直接修改文件夹与文件，也可以通过Jupyter操作  
> - 服务与客户端不在 同一台设备上，通过Jupyter操作  
> 创建文件：打开浏览器的Jupyter后，右上角可以创建新的  
> 注意：Jupyter创建的Python文件后缀为 `.ipynb`

- **精讲**：记住 `.ipynb` 适合交互式实验与展示，**ROS 2 节点源码必须是纯 `.py` 文件**（实验成熟后再把算法搬进 `ros2_ws/src/<pkg>/` 的 `.py` 模块中）。*注：含界面按钮截图。*

---

## 第 22 页

> 原文：修改文件名：双击文件名 / 在文件列表中修改，需要在文件关闭的情况下  
> 复制文件 / 移动文件

- **精讲**：*注：本页主要为 Jupyter 文件管理界面操作截图，无额外正文说明。*

---

## 第 23 页

> 原文：删除文件  
> 上传文件：选择上传文件按钮，选中文件即可  
> 下载文件

- **精讲**：*注：本页主要为上传/下载/删除按钮界面截图。* 提示：也可以通过 `File -> Download as -> Python (.py)` 把实验代码导出为 `.py` 脚本。

---

## 第 24 页

> 原文：实时学习反馈  
> 1. 关于 Jupyter Notebook文件说法错误的是？  
> A Jupyter Notebook内可以创建文件  
> B Jupyter Notebook内可以修改文件内容  
> C Jupyter Notebook的文件都是存储在本地  
> D Jupyter Notebook的文件可以直接下载  
> 答案 1=>C  
> Jupyter notebook单元格操作  
> Jupyter Notebook文档由一些单元格组成，我们可以在单元格中输入相关代码或者说明文字

- **精讲**：C 错在“都是存储在本地”——如果 Jupyter 服务运行在远程服务器或机器人端，文件就存储在**服务端机器**上。

---

## 第 25 页

> 原文：内容类型  
> - Code：Python代码单元格，用来编写代码  
> - MarkDown：支持Markdown语法单元格，用来编写描述程序的文字  
> - Raw NBConvert：原生类型单元格，内容会原样显示。使用NBConvert转换后才会显示特殊格式，基本不用  
> - Heading：标题单元格，已经不再支持  
> 编辑模式  
> - 命令模式：单元格处于选中状态，不可写内容；单元格左侧为粗蓝色线条，其余是细灰线条；按 `esc` 键进入命令模式  
> - 编辑模式：单元格处于编辑状态，可以写内容；此时单元格左侧为绿色线条，其余为细绿色线条；按 `enter` 或 `return` 键进入编辑模式  
> 注意：模式不同，对快捷键支持不同

- **精讲**：蓝框命令模式（管“单元格”：增删改移） vs 绿框编辑模式（管“单元格里的代码/文字”），用顺 `Esc` / `Enter` 就告别鼠标了。

---

## 第 26 页

> 原文：快捷键对照表  
> | 符号 | Mac按键 | Windows按键 |
> | --- | --- | --- |
> | `⌘` | command | 无 |
> | `⌃` | control | ctrl |
> | `⌥` | option | alt |
> | `⇧` | shift | shift |
> | `↩` | return | return |
> | `␣` | space | space |
> | `⇥` | tab | tab |
> | `⌫` | delete | backspace |
> | `⌦` | fn delete | delete |  
> 命令模式

- **精讲**：本页是第 27–30 页快捷键表里的符号图例对照，Windows 用户直接看 `ctrl` / `alt` / `shift` / `backspace` / `delete`。

---

## 第 27 页

> 原文：命令模式快捷键（上）：  
> `F` 查找和替换；`↩` 进入编辑模式；`⌘⇧F`/`⌘⇧P`/`P` 打开命令选项板；  
> `⇧↩` 运行当前单元格并选中下一个；`⌃↩` 运行选中单元格；`⌥↩` 运行当前单元格并在下方插入；  
> `Y`/`M`/`R` 切换为 code/markdown/raw 状态；`1`~`6` 设定一~六级标题；  
> `↑`/`K` 选上方单元格，`↓`/`J` 选下方单元格；`⇧K`/`⇧↑` 向上多选，`⇧J`/`⇧↓` 向下多选；  
> `A` 上方插入，`B` 下方插入；`X` 剪切，`C` 复制

- **精讲**：最常用的 4 个高频键：**`Shift+Enter` 运行并跳下格**、**`A` 上插**、**`B` 下插**、**`M`/`Y` 切 Markdown/Code**。

---

## 第 28 页

> 原文：命令模式快捷键（下）：  
> `⇧V` 粘贴到上方，`V` 粘贴到下方；`Z` 撤销删除；`D, D` 删除选中单元格；  
> `⇧M` 合并选中单元格（若直选中一个则与下一个合并）；  
> `⌘S`/`S` 保存；`L` 转换行号；`O` 转换输出；`⇧O` 转换滚动输出；`H` 帮助；  
> `I, I` 中断内核；`O, O` 重启内核；`esc`/`Q` 关闭页面；`⇧L` 持续显示所有行号；`⇧␣`/`␣` 向上/下滚动  
> 编辑模式

- **精讲**：*小笔误*：`若直选中一个` 应为“只选中一个”。记住 **`D, D` 连按两次删单元格**、**`I, I` 强行中断死循环代码**、**`O, O` 重启内核**。

---

## 第 29 页

> 原文：编辑模式快捷键（上）：  
> `⇥` 代码补全或缩进；`⇧⇥` 提示（查看函数文档/参数）；`⌘]`/`⌃]` 向后缩进；`⌘[`/`⌃[` 向前缩进；  
> `⌘A`/`⌃A` 全选；`⌘Z`/`⌃Z` 撤销；`⌘/` 注释；`⌘D` 删除该行；`⌘U` 撤销；  
> `⌘↑`/`⌃↑` 跳至起始，`⌘↓`/`⌃↓` 跳至末尾；`⌥←`/`⌃←`、`⌥→`/`⌃→` 左/右移一词；  
> `⌥⌫`/`⌃⌫`、`⌥⌦`/`⌃⌦` 删前/后一词；`⌘⇧Z`/`⌃Y` 与 `⌘⇧U`/`⌃⇧Z` 重做；`⌘⌫`/`⌃⌫` 删光标左边，`⌘⌦`/`⌃⌦` 删光标右边

- **精讲**：编辑模式里 **`Tab` 补全** 和 **`Shift+Tab` 看函数签名/文档** 是探索 OpenCV、NumPy、Matplotlib API 的利器。

---

## 第 30 页

> 原文：编辑模式快捷键（下）：  
> `⌃M` / `esc` 进入命令模式；`⌘⇧F` / `⌘⇧P` 打开命令选项板；  
> `⇧↩` / `⌃↩` / `⌥↩` 运行单元格；`⌃⇧-` 以光标所在位置分割单元格；  
> `⌘S`/`⌃S` 保存；`↓`/`↑` 下/上移光标  
> 查看快捷键：进入Jupyter Notebook主界面“File” -> “New”选择环境创建笔记本 -> 点击“Help” -> 点击“Keyboard Shortcuts”

- **精讲**：忘快捷键时直接按命令模式 `H` 键最快。

---

## 第 31 页

> 原文：实时学习反馈  
> 1. 关于 Jupyter Notebook单元格说法错误的是？  
> A Jupyter Notebook单元格可以编写代码  
> B Jupyter Notebook单元格可以编写文档  
> C Jupyter Notebook单元格可以通过快捷键操作  
> D Jupyter Notebook单元格使用快捷键必须是命令行模式  
> 答案 1=>D  
> VSCode配置 Jupyter notebook  
> VSCode默认是支持Jupyter Notebook的使用，但需要安装Jupyter Notebook工具。具体方式如下：  
> 安装 Jupyter插件

- **精讲**：编辑模式也有大量快捷键（D 错）。**ROS 2 推荐工具链**：统一在 **VS Code** 里写 `.py`、`.cpp`、`.yaml`、`.launch.py`、URDF 和 `.ipynb`，一套 IDE 搞定全流程！

---

## 第 32 页

> ⚠️ **低文本截图页**：本页提取文本仅 `32`（2 字符，含 2 张图片，无正文文字）。

- **精讲**：承接第 31 页标题“安装 Jupyter 插件”，原 PDF 第 32 页为 **VS Code 扩展商店搜索并安装 Microsoft `Jupyter` 插件的操作截图页**，请直接对照原 PDF 图片操作。

---

## 第 33 页

> 原文：ipynb文件：可以在右下角选择python环境  
> py文件：py后缀的文件，在VSCode也可以是交互式的文件  
> 注意：VSCode会提示安装ipykernel模块，安装即可(同一环境只安装一次)  
> 实时效果反馈  
> 1. 关于 VSCode与 Jupyter Notebook结合说法错误的是？  
> A VSCode默认支持Jupyter Notebook,无需安装插件  
> B VSCode中支持Jupyter Notebook类型的方式有2种  
> C VSCode使用python文件时需要手动安装ipykernel模块  
> D VSCode使用ipynb文件时需要手动安装ipykernel模块

- **精讲**：在 `.py` 文件里加上 `# %%` 分隔符就能在 VS Code 中像 Notebook 一样分块运行！且右下角/右上角切换解释器内核时，务必看清选的是 Conda 虚拟环境还是系统 Python。

---

## 第 34 页

> ⚠️ **低文本页**：本页提取文本仅 `答案 1=>A`（11 字符，含 1 张配图）。

- **精讲**：本页仅给出第 33 页测验题答案 **A**（VS Code 需要安装 Jupyter 插件才能原生良好支持 Notebook 体验）。

---

## 本篇速查表

| 主题 | 核心命令 / 配置 | 避坑提醒 / ROS 2 对照 |
| --- | --- | --- |
| 环境管理 | `conda info --envs`、`conda create -n env python=3.11`、`conda activate env`、`conda deactivate` | **Ubuntu 开发 ROS 2 前必关 `auto_activate_base`！** 否则系统 Python 与 Conda 冲突导致 `colcon build` 失败 |
| 关闭自动激活 | `conda config --set auto_activate_base false` | 注意是 `--set` 无空格；路径禁止中文/特殊字符 |
| 包管理对比 | `conda install/remove/list` vs `pip install/uninstall/list` | 无 `pip remove`；ROS 2 功能包优先用 `apt` + `rosdep` |
| 镜像与配置文件 | `.condarc`（YAML）、`pip config set global.index-url ...` | `pkgs/free` 已过时；优先 `conda-forge` |
| Jupyter 启动 | `jupyter notebook --port 9999` | 运行期间别关终端；`.ipynb` 做实验，ROS 2 节点落盘为 `.py` |
| 高频快捷键 | 命令模式 `A`/`B`/`D,D`/`I,I`/`M`/`Y`；通用 `Shift+Enter` | VS Code 装 Jupyter 插件 + `ipykernel`，一套编辑器通吃 `.py` 与 `.ipynb` |

- **关联跳转**：[返回总索引](../00_PDF逐句精读总索引.md) ｜ 上一篇：[Python 08｜面向对象进阶](./python_08_面向对象进阶_精读.md) ｜ 下一篇：[Python 10｜异常机制](./python_10_异常机制_精读.md)
