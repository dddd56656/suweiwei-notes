# 01_Launch简介_精读

> **对应源 PDF**：`4 ROS2常用工具/1. Launch简介/文档/index.pdf`（共 23 页，提取文本 16,458 字符；无低文本页）
> **原始提取文本**：[index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/4%20ROS2常用工具/1.%20Launch简介/文档/index.txt)
> **对应课程源码**：`4 ROS2常用工具/1. Launch简介/源码/robot_example.zip`
> **版本基线**：ROS 2 **Humble / Jazzy** 通用（Python / XML / YAML 三种 Launch 语法高度稳定；注意 `setup.py` 目录保留和 `launch_arguments` 传参坑！）。

---

## 第 1 页：Launch 简介、工作空间与 VS Code 代码模板

> 原文：
> Launch 简介
>
> 在机器人操作系统中，节点是程序的基本构成单元，一个完整的、系统性的功能模块是由若干节点组成的，启动某个功能模块时可能需要依次启动这些节点，如果使用 ros2 run 指令逐一执行节点的话，显然效率低下，基于此，ROS2 中提供了 launch 模块用于实现节点的批量启动。

- **精讲**：
  - **总导演类比**：`ros2 run` 是叫一个个演员自己上台；`launch` 文件就是总导演手里的场记表——一键同时拉起雷达驱动、底盘驱动、URDF 机器人模型发布器、SLAM/Nav2、视觉识别、安全看门狗等十几个节点，还能给它们统一传参数、改话题名、分命名空间、规定启动先后顺序！

> 原文：
> 创建工作空间
>
> 创建功能包
>
> 添加代码模板
> 在使用 Python 版的 launch 文件时，涉及的 API 众多，为了提高编码效率，可以在 VScode 中设置 launch 文件的代码模板

```bash
mkdir -p learning_launch/src # 创建工作空间以及子级目录 src，工作空间名称可以自定义
cd learning_launch # 进入工作空间
colcon build # 编译
# C++ 功能包
ros2 pkg create launch_cpp --build-type ament_cmake --dependencies rclcpp
# Python 功能包
ros2 pkg create launch_py --build-type ament_python --dependencies rclpy
```

```json
"ros2 launch py": {
    "prefix": "ros2_launch_py",
```

- **精讲**：
  - 记住先 `cd src` 再 `ros2 pkg create`，建完再回根目录 `colcon build`。
  - VS Code 自定义代码片段路径：`文件 -> 首选项 -> 配置代码片段 -> python.json`。之后输入 `ros2_launch_py` 按回车就能吐出整套导入模板（续见第 2 页）。

---

## 第 2 页：VS Code 代码模板（续）

> 原文：
> Launch 基本实现 _C++ 功能包实现

```json
    "body": [
        "from launch import LaunchDescription",
        "from launch_ros.actions import Node",
        "# 封装终端指令相关类 --------------",
        "# from launch.actions import ExecuteProcess",
        "# from launch.substitutions import FindExecutable",
        "# 参数声明与获取 -----------------",
        "# from launch.actions import DeclareLaunchArgument",
        "# from launch.substitutions import LaunchConfiguration",
        "# 文件包含相关 -------------------",
        "# from launch.actions import IncludeLaunchDescription",
        "# from launch.launch_description_sources import PythonLaunchDescriptionSource",
        "# 分组相关 ----------------------",
        "# from launch_ros.actions import PushRosNamespace",
        "# from launch.actions import GroupAction",
        "# 事件相关 ----------------------",
        "# from launch.event_handlers import OnProcessStart, OnProcessExit",
        "# from launch.actions import ExecuteProcess, RegisterEventHandler,LogInfo",
        "# 获取功能包下 share 目录路径 -------",
        "# from ament_index_python.packages import get_package_share_directory",
        "",
        "def generate_launch_description():",
        " ",
        " return LaunchDescription([])"
    ],
    "description": "ros2 launch"
}
```

- **精讲**：
  - 这张模板其实是**整篇 Python Launch 的知识地图**！6 组注释正好对应后面第 7–15 页逐一展开的 6 大特性：节点（`Node`）、执行终端命令（`ExecuteProcess`）、动态参数（`DeclareLaunchArgument` / `LaunchConfiguration`）、嵌套包含（`IncludeLaunchDescription`）、分组命名空间（`GroupAction` / `PushRosNamespace`）、事件驱动顺序（`RegisterEventHandler`）。
  - 注意小笔误：`"地层实现"` 等注释后文会出现；此处 `"return LaunchDescription([])"` 缩进最好补 4 个空格，生成的代码更美观。另外 `launch` 文件里**必须**有固定入口函数名 `def generate_launch_description():`，返回一个 `LaunchDescription` 对象！

---

## 第 3 页：Launch 三种编写格式（Python 与 XML）

> 原文：
> 在 ROS2 中，launch 文件可以使用 Python、XML或 YAML编写，不同格式的 launch文件基本使用流程一致。接下来我们通过一个案例演示 launch文件的基本编写编译流程，
>
> 需求：编写并执行 launch 文件，可以启动两个 turtlesim_node 节点
>
> 温馨提示
> 建议文件后缀以 launch结尾，例如 : demo_launch.py demo_launch.xml demo_launch.yaml

- **精讲**：
  - **命名习惯补充**：课程喜欢用 `*_launch.py`（下划线），而官方 `nav2_bringup` 和本仓库 `patrol_bot`（如 [display.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/launch/display.launch.py)、[gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py)、[slam.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_navigation/launch/slam.launch.py)、[nav2.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_navigation/launch/nav2.launch.py)）多用 `*.launch.py`（点号）——**两种都能被 `ros2 launch` 识别**，团队内保持统一即可！

> 原文：
> Python 文件
>
> XML 文件

```python
from launch import LaunchDescription
from launch_ros.actions import Node
def generate_launch_description():

    turtle1 = Node(package="turtlesim", executable="turtlesim_node", name="t1")
    turtle2 = Node(package="turtlesim", executable="turtlesim_node", name="t2")

    return LaunchDescription([turtle1, turtle2])
```

```xml
<launch>
    <node pkg="turtlesim" exec="turtlesim_node" name="t1" />
    <node pkg="turtlesim" exec="turtlesim_node" name="t2" />
</launch>
```

- **精讲**：对比非常直观：Python 写对象放进列表 `LaunchDescription([turtle1, turtle2])`；XML 写 `<node pkg=... exec=... name=... />`。两只乌龟分别叫 `/t1` 和 `/t2`，节点名不冲突！

---

## 第 4 页：YAML 文件、C++ 包 `CMakeLists.txt` 配置与运行

> 原文：
> YAML 文件
>
> 编辑配置文件 CMakeList.txt
>
> 执行
>
> Launch 基本实现 _Python 功能包实现

```yaml
launch:
  - node:
      pkg: "turtlesim"
      exec: "turtlesim_node"
      name: "t1"
  - node:
      pkg: "turtlesim"
      exec: "turtlesim_node"
      name: "t2"
```

```cmake
install(DIRECTORY launch
  DESTINATION share/${PROJECT_NAME})
```

```bash
# 构建
colcon build
# 运行
ros2 run launch launch_cpp xxx_launch.xx
```

- **精讲（重大命令笔误勘误！）**：
  1. `CMakeList.txt` → **`CMakeLists.txt`**（漏了 `s`）。
  2. **`ros2 run launch launch_cpp xxx_launch.xx` 是错的！** 正确命令是：
     ```bash
     . install/setup.bash
     ros2 launch launch_cpp xxx_launch.py
     ```
     （`ros2 launch` 才是启动 launch 文件的子命令，不是 `ros2 run launch`！也别忘了运行前 `. install/setup.bash`。）
  - `install(DIRECTORY launch DESTINATION share/${PROJECT_NAME})` 会递归保留 `launch/` 下的所有子目录结构（如 `launch/py/`、`launch/xml/`、`launch/yaml/`），C++ 包配 launch 最省心！

---

## 第 5 页：Python 功能包配置（`package.xml` 与 `setup.py`）

> 原文：
> 编写 launch文件
> 等同于在 C++ 功能包中的 launch文件编写
>
> 编辑配置文件 package.xml
> 对于带有启动文件的功能包，最好在功能包的 package.xml中添加对包 ros2launch的执行时依赖，着有助于确保在构建功能包后， ros2 launch 命令可用。还确保识别不同格式的 launch文件
>
> 编辑配置文件 setup.py
>
> 优化配置

```xml
<exec_depend>ros2launch</exec_depend>
```

```python
data_files=[
    ('share/ament_index/resource_index/packages',
        ['resource/' + package_name]),
    ('share/' + package_name, ['package.xml']),
    ('share/' + package_name, ['launch/py/turtlesim_launch.py']),
    ('share/' + package_name, ['launch/xml/turtlesim_launch.xml']),
    ('share/' + package_name, ['launch/yaml/turtlesim_launch.yaml'])
],
```

```python
from setuptools import find_packages, setup
from glob import glob
package_name = 'launch_py'
setup(
```

- **精讲**：
  - **PDF 错字勘误**：`着有助于` → **`这有助于`**。
  - **隐藏安装路径坑（必看！）**：`('share/' + package_name, ['launch/py/turtlesim_launch.py'])` 会把文件**拍平**直接丢进 `share/launch_py/turtlesim_launch.py`，**丢失了 `launch/py/` 子目录**！如果你在别的 launch 文件里按 `os.path.join(pkg_share, 'launch', 'py', 'turtlesim_launch.py')` 去找就会 `FileNotFoundError`。想保留子目录应写：
    ```python
    (os.path.join('share', package_name, 'launch', 'py'), glob('launch/py/*_launch.py')),
    ```
    （`ros2 launch launch_py turtlesim_launch.py` 本身会递归搜索 `share/launch_py/` 下全部目录，所以直接启动能成功，但 `IncludeLaunchDescription` 拼路径时就必须与实际安装目录一致！）

---

## 第 6 页：`setup.py` `glob` 完整配置与 Python `Node` 标题

> 原文：
> Launch 的 Python 实现 _Node

```python
    name=package_name,
    version='0.0.0',
    packages=find_packages(exclude=['test']),
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        ('share/' + package_name, glob("launch/py/*_launch.py")),
        ('share/' + package_name, glob("launch/xml/*_launch.xml")),
        ('share/' + package_name, glob("launch/yaml/*_launch.yaml"))
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='iwen',
    maintainer_email='iwen@todo.todo',
    description='TODO: Package description',
    license='TODO: License declaration',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
        ],
    },
)
```

- **精讲**：用 `glob("launch/py/*_launch.py")` 比一个个手写文件列表爽得多，以后新增 launch 文件不用再改 `setup.py`！但仍注意：① 只匹配 `*_launch.py`，若改用 `*.launch.py` 需同步改通配符；② 想保留子目录记得把目标改为 `'share/' + package_name + '/launch/py'`。

---

## 第 7 页：Python `Node` 常用属性详解

> 原文：
> launch 文件中配置节点的相关属性：
> package: 节点所在功能包名称
> executable: 节点可执行文件名称
> name: 节点名称 ( 可选 , 默认与 executable 相同 )
> namespace: 节点命名空间 ( 可选 )
> remappings: 节点话题重映射 ( 可选 , 默认空 )
> arguments: 节点参数
> ros_arguments: 节点参数
> exec_name: 设置程序标签
> parameters: 节点参数 ( 可选 , 默认空 )
>
> 常用属性
>
> 新属性

```python
t1 = Node(
        package='turtlesim',
        executable='turtlesim_node',
        name="t1",
        namespace="ns1",
        # ros2 run turtlesim turtlesim_node --ros-args --remap __ns:=/t1
        ros_arguments=["--remap", "__ns:=/t1"],
        # arguments=["--remap", "__ns:=/t1"]
)
from ament_index_python.packages import get_package_share_directory
import os
t2 = Node(
        package='turtlesim',
        executable='turtlesim_node',
        exec_name="my_label",
        # 方式 1: 直接填写参数
        # parameters=[{"background_r":255, "background_g":0, "background_b":0}],
        # 方式 2: 读取 yaml 文件
        # parameters=["/home/iwen/robot_example/learning_launch/install/launch_cpp/share/launch_cpp/config/bg.yaml"],
        # 方式 3: 动态获取文件
        parameters=[os.path.join(get_package_share_directory("launch_cpp"),"config","bg.yaml")]
)
```

- **精讲**：
  - **关键区别：`arguments` vs `ros_arguments` vs `parameters`**：
    - `arguments`：放在 `--ros-args` **之前**的普通命令行参数（传给 `main(argc, argv)`，如 `gazebo` 的 `-name`、`-topic`）。
    - `ros_arguments`：放在 `--ros-args` **之后**的 ROS 专有参数（如 `--remap`、`--log-level debug`）。注意上例同时写了 `namespace="ns1"` 和 `ros_arguments=["--remap", "__ns:=/t1"]`，**后者会覆盖前者**，最终命名空间是 `/t1`！
    - `parameters`：节点参数（字典或 YAML 路径，推荐**方式 3** `os.path.join(get_package_share_directory(...), ...)`——换电脑、换用户名照样能跑，绝对别写死 `/home/iwen/...`！）。
  - `exec_name="my_label"`：只是在 Launch 控制台日志前缀里给进程起个容易辨认的标签，**不改变** ROS 2 节点名。

---

## 第 8 页：导出 YAML 参数与 `ExecuteProcess` 引入

> 原文：
> yaml 格式获取
> 1. 启动 t2 ros2 launch launch_cpp node_launch.py
> 2. 获取格式 ros2 param dump /t2
> 3. 安装 yaml
>
> Launch 的 Python 实现 _ 执行指令
>
> launch 中需要执行的命令被封装为了 launch.actions.ExecuteProcess 对象
> 在 launch 文件中执行 ROS2 命令，以简化部分功能的调用。

```cmake
install(
  DIRECTORY launch config
  DESTINATION share/${PROJECT_NAME}
)
```

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 封装终端指令相关类 --------------
from launch.actions import ExecuteProcess
from launch.substitutions import FindExecutable
```

- **精讲**：
  - 这 3 步是配参数 YAML 的黄金流程：先启动节点 → `ros2 param dump /t2 > config/bg.yaml` 导出模板 → 改值并把 `config` 加进 `CMakeLists.txt` 的 `install(DIRECTORY ...)` 里！别忘了：YAML 里顶层键必须是**节点全名**（如 `/t2:` 或通配 `/**`）嵌套 `ros__parameters:`。
  - `ExecuteProcess` 让你在 launch 里顺便跑任何终端指令（比如调 `ros2 service call /spawn`、打印话题、启动脚本）。

---

## 第 9 页：`ExecuteProcess` 示例 与 参数设置标题

> 原文：
> Launch 的 Python 实现 _ 参数设置

```python
'''
    需求 : 启动小乌龟 , 并调用指令打印乌龟的位姿
'''
def generate_launch_description():
    t1 = Node(
        package='turtlesim',
        executable='turtlesim_node',
    )
    # 封装指令
    cmd = ExecuteProcess(
        # cmd=["ros2 topic echo /turtle1/pose"],
        # cmd=["ros2 topic","echo","/turtle1/pose"],
        # 封装 : 有可能是为了兼容 , 调用不同的地层实现
        cmd=[FindExecutable(name="ros2")," topic","echo","/turtle1/pose"],
        output='both',
        shell=True,
    )

    return LaunchDescription([t1,cmd])
```

- **精讲**：
  - **注释错字**：`地层实现` → **`底层实现`**（`FindExecutable` 用来在 `PATH` 里跨平台查找可执行文件绝对路径，如 `patrol_bot` 的 [display.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/launch/display.launch.py#L31-L40) 就用了 `FindExecutable(name='xacro')`！）。
  - **参数空格细节坑**：因为 `shell=True`，`" topic"` 前面带了个空格，拼给 shell 时凑成 `ros2  topic echo /turtle1/pose` 还能跑；但如果把 `shell=False`（更安全、推荐防注入！），必须写成列表 `["ros2", "topic", "echo", "/turtle1/pose"]` 且**不能有前导空格**。
  - `output='both'`：同时把输出打到终端屏幕和 `~/.ros/log/...` 日志文件（其他常见值 `'screen'`、`'log'`）。

---

## 第 10 页：`DeclareLaunchArgument` 与 `LaunchConfiguration`

> 原文：
> 参数设置主要涉及到参数的声明与调用两部分，其中声明被封装为 launch.actions.DeclareLaunchArgument，调用则被封装为 launch.substitutions import LaunchConfiguration
> 需求：启动 turtlesim_node 节点时，可以动态设置背景色

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 参数声明与获取 -----------------
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration
"""
    需求：启动 turtlesim_node 节点时，可以动态设置背景色
    实现流程：
        1. 声明参数
        2. 调用参数
        3. 执行 Launch 文件时 , 动态导入参数
"""
def generate_launch_description():
    bg_r = DeclareLaunchArgument(
        'background_r',
        default_value='200',
        description='Background red color value'
    )
    bg_g = DeclareLaunchArgument(
        'background_g',
        default_value='200',
        description='Background green color value'
    )
    bg_b = DeclareLaunchArgument(
        'background_b',
        default_value='200',
        description='Background blue color value'
    )
    t1 = Node(
        package='turtlesim',
        executable='turtlesim_node',
        parameters=[
            {
                "background_r":LaunchConfiguration("background_r"),
                "background_g":LaunchConfiguration("background_g"),
                "background_b":LaunchConfiguration("background_b")
            }
        ]
    )

    return LaunchDescription([bg_r,bg_g,bg_b,t1])
```

- **精讲**：
  - **两步口诀**：先用 `DeclareLaunchArgument`（给默认值和帮助说明，类似函数的形参），再用 `LaunchConfiguration`（运行时占位替换，类似引用变量）。
  - 甚至可以在命令行敲 `ros2 launch launch_cpp bg_launch.py --show-args` 自动列出所有声明的参数与说明——这在 `patrol_bot` 切换 `mode:=mock|sim|real`、`use_sim_time:=true|false` 时天天用到（见 [display.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/launch/display.launch.py#L80-L109)）。
  - **类型小提示**：`LaunchConfiguration` 解析出来默认是字符串语义；遇到像 Xacro 命令返回值这种可能含数字/布尔的字符串，在 `patrol_bot` 里常用 `ParameterValue(..., value_type=str)` 显式锁死类型，避免被误解析为 YAML 整数/字典。

---

## 第 11 页：动态传参运行测试 与 文件包含引入

> 原文：
> 运行测试
>
> Launch 的 Python 实现 _ 文件包含
>
> 在 launch 文件中可以包含其他 launch 文件，需要使用的 API 为： launch.actions.IncludeLaunchDescription 和 launch.launch_description_sources.PythonLaunchDescriptionSource

```bash
# 运行传入参数
ros2 launch launch_cpp bg_launch.py background_r:=255 background_b:=0 background_g:=0
```

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 文件包含相关 -------------------
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
# 获取功能包下 share 目录路径 -------
from ament_index_python.packages import get_package_share_directory
import os
```

- **精讲**：命令行传入 Launch 参数用 **`:=`**（冒号等号，中间无空格！），不是 `=`！如果写成 `background_r=255` 会报错。`IncludeLaunchDescription` 则是搭积木神器：比如 `patrol_navigation` 的 [nav2.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_navigation/launch/nav2.launch.py#L55-L69) 直接复用官方 `nav2_bringup/launch/bringup_launch.py`，[gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py#L52-L58) 直接复用官方 `ros_gz_sim/launch/gz_sim.launch.py`！

---

## 第 12 页：文件包含的两种写法（含 Python `set` 隐患！）

> 原文：

```python
"""
    需求 : Launch 文件中包含其他 Launch 文件
"""
def generate_launch_description():
    include = IncludeLaunchDescription(
        launch_description_source=PythonLaunchDescriptionSource(
            launch_file_path=os.path.join(
                get_package_share_directory("launch_cpp"),
                "launch/py",
                "bg_launch.py"
            )
        ),
        launch_arguments={
            ('background_r', '0'),
            ('background_g', '255'),
            ('background_b', '255')
        }
    )

    return LaunchDescription([include])
```

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 文件包含相关 -------------------
from launch.actions import IncludeLaunchDescription
from launch.substitutions import PathJoinSubstitution
from launch_ros.substitutions import FindPackageShare
"""
    需求 : Launch 文件中包含其他 Launch 文件
"""
def generate_launch_description():
    include = IncludeLaunchDescription(
            PathJoinSubstitution([
                FindPackageShare('launch_cpp'),
                'launch/py',
                'bg_launch.py'
            ]),
            launch_arguments={
                'background_r': '0',
                'background_g': '255',
                'background_b': '255'
            }.items()
        )
    return LaunchDescription([include])
```

- **精讲（强烈推荐第 2 种写法 + 抓一个隐藏陷阱！）**：
  1. **Python 写法隐患**：第一段里 `launch_arguments={ ('background_r', '0'), ... }` 用花括号装元组，在 Python 里是一个**无序集合 `set`** 而不是字典 `dict`！虽然因为字符串元组可哈希而凑巧能迭代运行，但顺序不确定且一旦 value 换成不可哈希对象就会炸！正确写法是第二段的 **`{'k': 'v'}.items()`** 或列表 **`[('k', 'v')]`**。
  2. **为什么推荐 `PathJoinSubstitution + FindPackageShare`？** 它属于延迟求值（Substitution），不需要手工 `import os` 也不在解析阶段就立刻调用 `get_package_share_directory`，还能自动识别被包含文件是 `.py`、`.xml` 还是 `.yaml`！
  3. 再次提醒：`"launch/py"` 能找到文件，前提是 `CMakeLists.txt` 用了 `install(DIRECTORY launch ...)` 或 `setup.py` 保留了子目录（见第 5 页避坑）。

---

## 第 13 页：分组设置（`GroupAction` 与 `PushRosNamespace`）

> 原文：
> Launch 的 Python 实现 _ 分组设置
>
> 在 launch 文件中，为了方便管理可以对节点分组，分组相关 API 为： launch.actions.GroupAction 和 launch_ros.actions.PushRosNamespace

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 分组相关 ----------------------
from launch_ros.actions import PushRosNamespace
from launch.actions import GroupAction
# 创建三个小乌龟，前两个分为一组，第三个单独一组
def generate_launch_description():
    t1 = Node(
        package='turtlesim',
        executable='turtlesim_node',
        name='t1'
    )
    t2 = Node(
        package='turtlesim',
        executable='turtlesim_node',
        name='t2'
    )
```

- **精讲**：`GroupAction` 把一堆动作打包成一个作用域，`PushRosNamespace('group1')` 在这个作用域里压入命名空间，**组内所有节点（甚至被 `IncludeLaunchDescription` 包含的子 launch 里的全部节点！）都会自动加上 `/group1` 前缀**，出了这个组就自动失效，不污染后面的节点！
- （代码在第 14 页续完。）

---

## 第 14 页：分组测试、`GroupAction` 续尾 与 事件机制引入

> 原文：
> 测试
>
> Launch 的 Python 实现 _ 事件
>
> 节点在运行过程中会触发不同的事件，当事件触发时可以为之注册一定的处理逻辑。事件使用相关的 API 为： launch.actions.RegisterEventHandler、 launch.event_handlers.OnProcessStart、 launch.event_handlers.OnExecutionComplete、 launch.event_handlers.OnProcessExit

```python
        name='t2'
    )

    t3 = Node(
        package='turtlesim',
        executable='turtlesim_node',
        name='t3'
    )
    # 设置当前组命名空间，及包含的节点名称
    g1 = GroupAction(actions=[PushRosNamespace('group1'),t1,t2])
    g2 = GroupAction(actions=[PushRosNamespace('group2'),t3])

    return LaunchDescription([g1,g2])
```

```bash
# 查看分组
ros2 node list
```

- **精讲**：
  - `ros2 node list` 会打印：`/group1/t1`、`/group1/t2`、`/group2/t3`。
  - **重要小贴士**：`PushRosNamespace` **必须写在列表里受它影响的节点之前**（按顺序生效）！
  - 在 `patrol_bot` 中，[nav2.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_navigation/launch/nav2.launch.py#L53-L70) 就用 `GroupAction([*nav2_remaps, IncludeLaunchDescription(...)])` 把 `SetRemap` 作用域精准锁在 Nav2 内部而不影响其他节点！
  - **事件机制直觉**：Launch 默认是**并发乱序**拉起所有节点的！如果你想实现"等 A 节点启动后再跑 B、等 B 执行完再改参数 C、等 A 关掉时打日志 D"，就必须用下面第 15 页的事件回调。

---

## 第 15 页：Python 事件完整案例

> 原文：

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 事件相关 ----------------------
from launch.event_handlers import OnProcessStart, OnProcessExit,OnExecutionComplete
from launch.actions import ExecuteProcess, RegisterEventHandler,LogInfo
# 需求：为小乌龟绑定事件，节点启动执行生成新的小乌龟，节点关闭时执行日志输出
def generate_launch_description():
    turtle = Node(package='turtlesim',executable='turtlesim_node')

    # ros2 service call /spawn turtlesim/srv/Spawn "{'x':6,'y':10,'theta':0.0,'name':'t2'}"
    spawn = ExecuteProcess(
        cmd=["ros2 service call /spawn turtlesim/srv/Spawn \"{'x':6,'y':10,'theta':0.0,'name':'t2'}\""],
        output='both',
        shell=True
    )
    change_background_r = ExecuteProcess(
        cmd=["ros2 param set /turtlesim background_r 100"],
        output='both',
        shell=True
    )
    # 注册事件
    event_start = RegisterEventHandler(
        event_handler=OnProcessStart(
            target_action=turtle,
            on_start=[spawn,LogInfo(msg=' 小乌龟添加了 '),]
        )
    )
    event_complete = RegisterEventHandler(
        event_handler=OnExecutionComplete(
            target_action=spawn,
            on_completion=[change_background_r,LogInfo(msg=' 改变颜色 ')]
        )
    )
    event_exit = RegisterEventHandler(
        event_handler=OnProcessExit(
            target_action=turtle,
            on_exit=[LogInfo(msg=' 小乌龟关闭了 ')]
        )
    )
    return LaunchDescription([turtle,event_start,event_complete,event_exit])
```

- **精讲**：把整条事件链画出来就秒懂：
  ```
  turtle 启动 (OnProcessStart) ──► spawn 服务调用 + LogInfo('小乌龟添加了')
                                        │
                            spawn 结束 (OnExecutionComplete)
                                        ▼
                            change_background_r + LogInfo('改变颜色')
  turtle 退出 (OnProcessExit)  ──► LogInfo('小乌龟关闭了')
  ```
  - **实战细微提示**：`OnProcessStart` 在操作系统 `fork/exec` 出进程瞬间就触发了，此时 `/turtlesim` 的 `/spawn` 服务可能还在初始化中——好在 `ros2 service call` 内部自己会等待服务出现；而改完 `background_r` 后乌龟界面通常要调一次 `/clear` 才会立刻变色！
  - 注意：`event_start / event_complete / event_exit` 一定要放进 `LaunchDescription([...])` 返回列表里，否则不会注册生效。

---

## 第 16 页：Launch 的 XML 实现 _Node

> 原文：
> Launch 的 XML 实现 _Node
>
> launch 文件中配置节点的相关属性：
> package: 节点所在功能包名称
> executable: 节点可执行文件名称
> name: 节点名称 ( 可选 , 默认与 executable 相同 )
> namespace: 节点命名空间 ( 可选 )
> remappings: 节点话题重映射 ( 可选 , 默认空 )
> arguments: 节点参数
> ros_arguments: 节点参数
> exec_name: 设置程序标签
> parameters: 节点参数 ( 可选 , 默认空 )

```xml
<launch>
    <node
        pkg="turtlesim"
        exec="turtlesim_node"
        name="t1"
        namespace="ns1"
        exec_name="my_node"
    ></node>
    <node pkg="turtlesim" exec="turtlesim_node" name="t2">
        <param name="background_r" value="0"></param>
```

- **精讲**：原文的属性说明列表直接从第 7 页 Python 版复制过来了，但在 XML `<node>` 标签里实际属性名简写为：`pkg`、`exec`、`name`、`namespace`、`exec_name`、`args`、`ros_args`；子标签为 `<param .../>` 和 `<remap .../>`。后半段在第 17 页。

---

## 第 17 页：XML `Node`（续）与 YAML `Node` 标题

> 原文：
> Launch 的 YAML 实现 _Node
>
> launch 文件中配置节点的相关属性：
> package: 节点所在功能包名称
> executable: 节点可执行文件名称
> name: 节点名称 ( 可选 , 默认与 executable 相同 )
> namespace: 节点命名空间 ( 可选 )
> remappings: 节点话题重映射 ( 可选 , 默认空 )
> arguments: 节点参数
> ros_arguments: 节点参数

```xml
        <param name="background_g" value="0"></param>
        <param name="background_b" value="0"></param>
        <param from="$(find-pkg-share launch_cpp)/config/bg.yaml"></param>
    </node>
    <node
        pkg="turtlesim"
        exec="turtlesim_node"
        name="t3"
        ros_args="--remap __ns:=/ns3"
        args="--remap __ns:=/ns3"
    ></node>
</launch>
```

- **精讲**：
  - `$(find-pkg-share launch_cpp)` 就是 XML 版里的 `get_package_share_directory("launch_cpp")` / `FindPackageShare`。
  - **重复冗余提示**：`t3` 同时写了 `ros_args="--remap __ns:=/ns3"` 和 `args="--remap __ns:=/ns3"`（后者放在 `--ros-args` 前面，其实没必要重复写，只保留 `ros_args` 或直接用 `namespace="ns3"` 最规范！）。

---

## 第 18 页：YAML `Node` 实现

> 原文：
> exec_name: 设置程序标签
> parameters: 节点参数 ( 可选 , 默认空 )
>
> Launch 的 XML 和 YAML 实现 _ 执行指令

```yaml
launch:
  - node:
      pkg: "turtlesim"
      exec: "turtlesim_node"
      name: "t2"
      # namespace: "ns1"
      exec_name: "my_node"
      param:
        # - name: "background_r"
        #   value: 0
        # - name: "background_g"
        #   value: 0
        # - name: "background_b"
        #   value: 0
        - from: "$(find-pkg-share launch_cpp)/config/bg.yaml"
      # args: "--remap __ns:=/ns2"
      ros_args: "--remap __ns:=/ns2"
```

- **精讲**：YAML 版关键字段名注意是 **`param:`（单数）** 而不是 `parameters:`，列表项写 `- name: / value:` 或 `- from:`。YAML 里同样支持 `$(find-pkg-share ...)` 替换语法。

---

## 第 19 页：XML 和 YAML 执行指令

> 原文：
> XML 实现
>
> YAML 实现
>
> Launch 的 XML 和 YAML 实现 _ 参数设置

```xml
<launch>
    <executable cmd="ros2 run turtlesim turtlesim_node"></executable>
</launch>
```

```yaml
launch:
  - executable:
      cmd: "ros2 run turtlesim turtlesim_node"
```

- **精讲**：XML 的 `<executable cmd="..."/>` 与 YAML 的 `- executable: cmd: "..."` 等价于 Python 的 `ExecuteProcess`；还可以加 `output="both"` 查看日志。

---

## 第 20 页：XML 和 YAML 参数设置

> 原文：
> XML 实现
>
> YAML 实现
>
> Launch 的 XML 和 YAML 实现 _ 分组设置

```xml
<launch>
    <!-- 需要启动小乌龟，动态设置背景颜色 -->
    <!-- 1. 声明参数 -->
    <arg name="bg_r" default="255"></arg>
    <!-- 2. 调用参数 -->
    <node pkg="turtlesim" exec="turtlesim_node">
        <param name="background_r" value="$(var bg_r)"></param>
    </node>
    <!-- 3. launch 文件执行时，动态传入参数 -->
</launch>
```

```yaml
launch:
  - arg:
      name: "bg_r"
      default: "255"
  - node:
      pkg: "turtlesim"
      exec: "turtlesim_node"
      param:
        - name: "background_r"
          value: "$(var bg_r)"
```

- **精讲**：对应关系一眼记住：`<arg>`/`- arg:` = `DeclareLaunchArgument`；`$(var bg_r)` = `LaunchConfiguration('bg_r')`。运行传参命令同样是 `ros2 launch launch_cpp xxx_launch.xml bg_r:=100`。

---

## 第 21 页：XML 和 YAML 分组设置

> 原文：
> XML 实现
>
> YAML 实现

```xml
<launch>
    <group>
        <!-- 设置 namespace -->
        <push-ros-namespace namespace="g1"></push-ros-namespace>
        <!-- 设置被包含的节点 -->
        <node pkg="turtlesim" exec="turtlesim_node" name="t1"></node>
        <node pkg="turtlesim" exec="turtlesim_node" name="t2"></node>
    </group>
    <group>
        <!-- 设置 namespace -->
        <push-ros-namespace namespace="g2"></push-ros-namespace>
        <!-- 设置被包含的节点 -->
        <node pkg="turtlesim" exec="turtlesim_node" name="t3"></node>
    </group>
</launch>
```

```yaml
launch:
  - group:
      - push-ros-namespace:
          namespace: "g1"
      - node:
          pkg: "turtlesim"
          exec: "turtlesim_node"
          name: "t1"
      - node:
          pkg: "turtlesim"
          exec: "turtlesim_node"
          name: "t2"
  - group:
      - push-ros-namespace:
          namespace: "g2"
      - node:
          pkg: "turtlesim"
```

- **精讲**：`group` + `push-ros-namespace` 启动后同样得到 `/g1/t1`、`/g1/t2`、`/g2/t3`。YAML 的最后两行跨到了第 22 页。

---

## 第 22 页：YAML 分组尾行 与 XML 文件包含

> 原文：
> Launch 的 XML 和 YAML 实现 _ 文件包含
>
> XML 实现
>
> YAML 实现

```yaml
          exec: "turtlesim_node"
          name: "t3"
```

```xml
<launch>
    <!-- 导入参数 -->
    <let name="bg_r" value="100"></let>
    <!-- 文件包含 -->
    <include file="$(find-pkg-share launch_cpp)/launch/xml/param_launch.xml"></include>
</launch>
```

- **精讲**：
  - **`<let>` vs `<arg>` 区别**：`<arg>` 声明一个可从命令行 `bg_r:=...` 覆盖的外部参数；`<let>` 是在当前 launch 内部直接设定一个变量值（也可以改写用 `<include>` 子标签 `<arg name="bg_r" value="100"/>` 精准只传给被包含文件而不影响外层作用域！）。

---

## 第 23 页：YAML 文件包含

> 原文：

```yaml
launch:
  - let:
      name: "bg_r"
      value: "200"
  - include:
      file: "$(find-pkg-share launch_cpp)/launch/yaml/param_launch.yaml"
```

- **精讲**：YAML 写法与 XML 一一对应（`value` 这里举例 `"200"`，XML 里是 `"100"`，各自独立运行无冲突）。到此 Python / XML / YAML 三套 Launch 核心语法全部收齐！实际做大型项目（尤其需要条件分支、动态渲染配置、跨发行版选择 YAML，如 [nav2.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_navigation/launch/nav2.launch.py) 或 [gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py)）首选 **Python**；简单静态节点编排则 XML / YAML 非常简洁。

---

## 本篇速查表

| 能力 | Python | XML | YAML |
| --- | --- | --- | --- |
| 启动节点 | `Node(package=..., executable=...)` | `<node pkg=... exec=... />` | `- node: {pkg: ..., exec: ...}` |
| 执行命令 | `ExecuteProcess(cmd=[...])` | `<executable cmd="..."/>` | `- executable: {cmd: "..."}` |
| 参数声明 / 引用 | `DeclareLaunchArgument` / `LaunchConfiguration` | `<arg>` / `$(var x)` | `- arg:` / `$(var x)` |
| 找包 `share` | `get_package_share_directory` / `FindPackageShare` | `$(find-pkg-share pkg)` | `$(find-pkg-share pkg)` |
| 文件包含 | `IncludeLaunchDescription` | `<include file="..."/>` | `- include: {file: "..."}` |
| 分组命名空间 | `GroupAction` + `PushRosNamespace` | `<group><push-ros-namespace .../>` | `- group: [- push-ros-namespace: ...]` |
| 事件驱动 | `RegisterEventHandler` + `OnProcessStart/Exit/ExecutionComplete` | （能力较弱，优先用 Python） | （能力较弱，优先用 Python） |

- **避坑清单**：① p.4 `ros2 run launch` 是错的，应为 **`ros2 launch`**；② p.4 `CMakeList.txt` → `CMakeLists.txt`；③ p.5–6 `setup.py` 直接写 `'share/' + pkg` 会拍平丢失 `launch/py/` 子目录；④ p.9 `ExecuteProcess` `shell=False` 时参数不能带前导空格；⑤ p.12 `launch_arguments={(k,v)}` 是无序 `set`，推荐 `{k: v}.items()`；⑥ p.17 XML `t3` 重复写了 `args` 和 `ros_args`；⑦ 命令行传参用 `:=` 而非 `=`。

[返回总索引](../00_PDF逐句精读总索引.md)
