# 06-01 可视化与机器人建模（RViz2、URDF 与 Xacro）逐句精读

> **源 PDF**：`6 ROS2工具之可视化/文档/index.pdf`（共 **41 页**，30,677 字符，25 个含图页；**p.41 为仅含 `</robot>` 的 8 字符溢出尾页**）
> **提取文本**：[`_extracted_raw/6 ROS2工具之可视化/文档/index.txt`](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/6%20ROS2工具之可视化/文档/index.txt)
> **对应源码包**：`learning_rviz2_urdf.zip`（`base_urdf`，含 29 个 URDF/SDF 与 2 个 Launch 文件）
> **项目映射**：[`patrol_description/`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/patrol_bot.urdf.xacro) · [`display.launch.py`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/launch/display.launch.py) · [`patrol.rviz`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/rviz/patrol.rviz)
> **说明**：本章逐页精读全部 41 页，完整保留原始 XML/URDF/Xacro/Launch 代码，重点标注**第 10 页（及源码 ZIP `robot.launch.py`）重复启动 `robot_state_publisher` 却漏启 `joint_state_publisher` 的真实课程 Bug #1**、URDF 几何/惯性矩阵公式、KDL 根连杆无惯性规则及全部拼写笔误。

---

## 第 1 页

> **原文**：
> 可视化之 rviz2 简介
> "可视化"的人机交互方式更方便、快捷、美观大方，可以大大提高程序的开发调试效率。并且对于非专业人员而言也更加友好。
> RViz 是 ROS Visualization Tool 的缩写，直译为 ROS 的三维可视化工具。它的主要目的是以三维方式显示 ROS 消息，可以将数据进行可视化表达。例如：可以显示机器人模型、激光雷达数据、三维点云数据、从相机获取的图像值等
> 安装
> 启动

```bash
sudo apt install ros-[ROS2 版本]-desktop
```

- **精讲**：**分清 RViz2 与 Gazebo**：RViz2 只负责**“看数据”**（没有重力、没有摩擦、不会碰墙，它只是把 `/tf`、`/robot_description`、`/scan`、`/map`、`/camera/image_raw` 等 ROS 话题画出来）；Gazebo 才是做物理仿真的。安装 `ros-jazzy-desktop`（Ubuntu 24.04）或 `ros-humble-desktop`（Ubuntu 22.04）已默认包含 RViz2。

---

## 第 2 页

> **原文**：
> rviz2 的启动方式比较简单，常用启动命令有两种:
> 方式 1：rviz2
> 方式 2：ros2 run rviz2 rviz2
> 界面布局
> rviz2 配置文件

- **精讲**：两种启动方式完全等价。界面核心分为五大区：顶部工具栏（`Interact` / `Move Camera` / `2D Pose Estimate` / `Nav2 Goal`）、左侧 `Displays` 显示插件树（最关键的是 `Global Options -> Fixed Frame`！）、中间 3D 渲染视口、右侧 `Views` 视角控制和底部状态栏。（PDF 此页含 RViz2 界面截图。）

---

## 第 3 页

> **原文**：
> 保存配置文件
> File -> Save Config As -> 保存到某个目录下
> 打开配置文件
> 方式 1: File -> Open Config
> 方式 2：ros2 run rviz2 rviz2 -d 配置文件
> rviz2 集成 urdf_框架搭建

- **精讲**：每次手动添加 `TF`、`RobotModel`、`LaserScan`、`Map` 后，务必保存为 `.rviz` 文件（纯 YAML 文本），下次通过 `-d` 参数一键恢复全部显示项与 QoS 策略！
- **项目映射**：[`patrol_description/rviz/patrol.rviz`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/rviz/patrol.rviz) 已预置 `Fixed Frame: map`、`Grid`、`RobotModel`（`Transient Local`）、`TF`、`LaserScan`（`Best Effort`）、`Map`（`Transient Local`）、`Odometry` 和 `CameraProcessed`，直接对应本页最佳实践。

---

## 第 4 页

> **原文**：
> 机器人建模也是可视化实现中的比较重要的一部分内容，ROS2 中的建模是由 URDF 实现的
> URDF 是 Unified Robot Description Format 的首字母缩写，直译为统一(标准化)机器人描述格式，可以以一种 XML 的方式描述机器人的部分结构，比如：底座、摄像头、激光雷达、机械臂以及不同关节的自由度等，该文件可以被 C++ 内置的解释器转换成 rviz 或仿真环境中的可视化机器人模型
> 创建工作空间
> 新建功能包
> 功能包下新建 urdf、rviz、launch、meshes 目录以备用，其中 urdf 目录下再新建子目录 urdf 与 xacro，分别用于存储 urdf 文件和 xacro 文件
> 编辑配置文件
> package.xml 配置

```bash
mkdir -p learning_rviz2_urdf/src # 创建工作空间以及子级目录 src，工作空间名称可以自定义
cd learning_rviz2_urdf # 进入工作空间
colcon build # 编译
ros2 pkg create base_urdf --build-type ament_cmake
```

- **精讲**：URDF 是 ROS 机器人模型包的“通用身份证”，纯描述包（无 C++/Python 源码）通常也选 `ament_cmake`，因为 `CMakeLists.txt` 的 `install(DIRECTORY ...)` 拷贝资源目录比 `setup.py` 的 `data_files` 更省心！目录分工清晰：`urdf/`（模型）、`launch/`（启动）、`rviz/`（视图配置）、`meshes/`（3D 网格皮肤 `.stl`/`.dae`）。

---

## 第 5 页

> **原文**：
> CMakeList.txt 配置
> rviz2 集成 urdf_编写 URDF 文件

```xml
<buildtool_depend>ament_cmake</buildtool_depend>
<exec_depend>ros2launch</exec_depend>
<exec_depend>xacro</exec_depend>
<exec_depend>robot_state_publisher</exec_depend>
<exec_depend>joint_state_publisher</exec_depend>
<exec_depend>rviz2</exec_depend>
```

```cmake
find_package(ament_cmake REQUIRED)
install(
  DIRECTORY urdf launch rviz meshes
  DESTINATION share/${PROJECT_NAME}
)
```

- **精讲**：`<exec_depend>` 把运行期需要的所有工具声明清楚（若用滑块 GUI 还应补上 `<exec_depend>joint_state_publisher_gui</exec_depend>`）。**避坑提示**：新建的空目录 `meshes` 也能被 `install(DIRECTORY ...)` 拷贝，但每次增删 URDF/Xacro/RViz 文件后若没加 `--symlink-install`，必须重新 `colcon build` 才能更新 `install/share/...` 里的副本！（原文 `CMakeList.txt` 少了个 `s`。）

---

## 第 6 页

> **原文**：
> 编写 URDF 文件
> 在 urdf/urdf 目录下，新建文件 helloworld.urdf
> rviz2 集成 urdf_xacro 工具

```xml
<!-- 
    需求：创建一个盒子机器人
        长：1 米
        宽：0.5 米
        高：0.1 米
-->
<!-- 根标签：机器人 -->
<robot name="helloworld">
    <!-- 连杆：机器人的刚体部分 -->
    <link name="base_link">
        <!-- 可视化：外观 -->
        <visual>
            <!-- 几何外观 -->
            <geometry>
                <!-- 长方体 -->
                <box size="1.0 0.5 0.1"/>
            </geometry>
        </visual>
    </link>
</robot>
```

- **精讲**：最简合法 URDF 只需 3 层标签：`<robot>` → `<link>` → `<visual><geometry><box .../></geometry></visual>`。注意：`size="1.0 0.5 0.1"` 的单位是**米（m）**，分别对应 **X(长) Y(宽) Z(高)**；默认几何中心就在 `base_link` 原点 `(0,0,0)`，因此盒子有一半（`z ∈ [-0.05, 0]`）埋在地面以下——这正是第 19 页要引入 `base_footprint` 的原因！

---

## 第 7 页

> **原文**：
> xacro 工具
> urdf 是个文件存在于磁盘中，加载磁盘内容就需要使用 xacro
> 检查是否安装 xacro
> 后续可以在 launch 文件中调用 xacro

```bash
# 检查
ros2 pkg list | grep -i xacro
# 安装
sudo apt install ros-版本-xacro
# 读取磁盘文件
xacro  src/base_urdf/urdf/urdf/helloworld.urdf
```

- **精讲**：`xacro` 命令**既能展开 `.xacro` 宏文件，也能直接读取普通 `.urdf` 文件**并输出到标准输出，因此在 Launch 文件里统一调 `Command(['xacro ', model_path])` 就可以同时兼容两种模型文件。注意 `ros-版本-xacro` 在 24.04 为 `ros-jazzy-xacro`，在 22.04 为 `ros-humble-xacro`。

---

## 第 8 页

> **原文**：
> 编写 launch 文件，加载机器人模型

```python
from launch import LaunchDescription
from launch_ros.actions import Node
from ament_index_python.packages import get_package_share_directory
from launch_ros.parameter_descriptions import ParameterValue
from launch.substitutions import Command
def generate_launch_description():
    """
        需求: 加载 urdf 文件并在 rviz2 中显示机器人模型
        核心:
            1. 启动 robot_state_publisher 节点(该节点要以参数的方式加载 urdf 文件)
            2. 启动 rviz2 节点
    """
    p_value = ParameterValue(Command(["xacro ",get_package_share_directory("base_urdf") + "/urdf/urdf/helloworld.urdf"]))
    robot_state_publisher = Node(
        package="robot_state_publisher",
        executable="robot_state_publisher",
        parameters=[{"robot_description":p_value}]
    )
    rviz2 = Node(package="rviz2",executable="rviz2")
 
    return LaunchDescription([robot_state_publisher,rviz2])
```

- **精讲**：**关键数据流**：`xacro` 读取文件 → 输出 XML 字符串 → 作为参数 `robot_description` 传给 `robot_state_publisher`（RSP）→ RSP 一方面把 URDF 发到 `/robot_description` 话题（`Transient Local` QoS），另一方面计算所有 `fixed` 关节发 `/tf_static` → RViz2 的 `RobotModel` 插件订阅 `/robot_description` 渲染机器人。
- **Jazzy / Humble 重要提醒**：`ParameterValue(Command(...))` 强烈建议显式加上 **`value_type=str`**（见 [`display.launch.py`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/launch/display.launch.py#L31-L40)），并使用 `FindExecutable(name='xacro')` 和 `os.path.join(...)`，否则在某些版本的 `launch_ros` 中 YAML 解析可能报错！

---

## 第 9 页

> **原文**：
> rviz2 集成 urdf_Launch 优化
> launch 优化
> 1. 添加 joint_state_publisher 节点(当机器人有非固定关节时，必须包含该节点)
> 2. 设置 rviz2 的默认配置文件
> 3. 动态的传入 urdf 文件，把 urdf 文件封装为参数

```python
from launch import LaunchDescription
from launch_ros.actions import Node
# 封装终端指令相关类--------------
# from launch.actions import ExecuteProcess
# from launch.substitutions import FindExecutable
# 参数声明与获取-----------------
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration
# 文件包含相关-------------------
# from launch.actions import IncludeLaunchDescription
# from launch.launch_description_sources import PythonLaunchDescriptionSource
# 分组相关----------------------
# from launch_ros.actions import PushRosNamespace
# from launch.actions import GroupAction
# 事件相关----------------------
# from launch.event_handlers import OnProcessStart, OnProcessExit, OnExecutionComplete
# from launch.actions import ExecuteProcess, RegisterEventHandler,LogInfo
# 获取功能包下 share 目录路径-------
from ament_index_python.packages import get_package_share_directory
from launch_ros.parameter_descriptions import ParameterValue
from launch.substitutions import Command
def generate_launch_description():
    """
```

- **精讲**：**为什么有非固定关节就必须启动 `joint_state_publisher`（JSP）？** 因为 `robot_state_publisher` 只自己发 `fixed` 关节（`/tf_static`）；遇到车轮/云台等 `continuous`/`revolute`/`prismatic` 关节时，它必须等 `/joint_states` 话题传来当前关节角度，才能算出动态 `/tf` 并发送给 RViz2。若没有真机编码器或 Gazebo 发 `/joint_states`，就靠 JSP（或带滑块的 `joint_state_publisher_gui`）代发！（代码续第 10 页。）

---

## 第 10 页

> **原文**：
> 动态传参
> 增加 urdf 文件

```python
        需求: 加载 urdf 文件并在 rviz2 中显示机器人模型
        核心:
            1. 启动 robot_state_publisher 节点(该节点要以参数的方式加载 urdf 文件)
            2. 启动 rviz2 节点
    """
    model = DeclareLaunchArgument(name="model",default_value=get_package_share_directory("base_urdf") + "/urdf/urdf/helloworld.urdf")
    p_value = ParameterValue(Command(["xacro ",LaunchConfiguration("model")]))
    robot_state_publisher = Node(
        package="robot_state_publisher",
        executable="robot_state_publisher",
        parameters=[{"robot_description":p_value}]
    )
    # 优化 1
    joint_state_pub = Node(
        package="robot_state_publisher",
        executable="robot_state_publisher"
    )
    rviz2 = Node(
        package="rviz2",
        executable="rviz2",
        # 先保存 rviz2 配置文件
        # 配置参数
        arguments=["-d", get_package_share_directory("base_urdf") + "/rviz/helloworld.rviz"]
    )
 
    return LaunchDescription([model,robot_state_publisher,rviz2,joint_state_pub])
```

```bash
# 重新构建 
colcon build
# 运行传递参数
ros2 launch base_urdf display.launch.py model:=`ros2 pkg prefix --share base_urdf`/urdf/urdf/demo.urdf
```

- **精讲**：**🚨 真实课程严重 Bug #1（必看！）**
  看上面 `# 优化 1` 处的代码：变量名叫 `joint_state_pub`（而在配套源码包 `learning_rviz2_urdf/src/base_urdf/launch/robot.launch.py` 里甚至拼错为 **`jonit_state_pub`**！），但它的 `package` 和 `executable` **复制粘贴忘改了，竟写成了第二个 `robot_state_publisher`**！
  - **后果**：系统启动了两个同名 `robot_state_publisher`（第二个还没传 `robot_description`），**完全没有启动 `joint_state_publisher`**！结果带旋转关节的轮子/摄像头在 RViz2 里全部报错 `No transform`、堆在原点不显示！
  - **正确修复**：改为 `package="joint_state_publisher", executable="joint_state_publisher"`（参见 [`patrol_description/launch/display.launch.py`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/launch/display.launch.py#L53-L67)，它同时用 `IfCondition`/`UnlessCondition` 优雅切换 `joint_state_publisher` 与 `joint_state_publisher_gui`！）。
  - **额外笔误**：本页运行命令写的是 `display.launch.py`，而源码 ZIP 和第 14/35 页写的是 `robot.launch.py`；另外现代 Bash 推荐 `$(ros2 pkg prefix --share base_urdf)` 代替反引号。

---

## 第 11 页

> **原文**：
> URDF 语法_robot
> URDF 文件是一个标准的 XML 文件，在 ROS 中预定义了一系列标签用于描述机器人模型，机器人模型较为复杂，但是 ROS 的 URDF 中机器人的组成却是较为简单的，可以主要简化为两部分: 连杆(link 标签) 与 关节(joint 标签)
> 主要标签
> robot 标签：这是整个 urdf 文件的根标签
> link 标签：用于描述机器人刚体部分的标签
> joint 标签：是用于连接不同刚体的"关节"
> robot 标签
> urdf 中为了保证 xml 语法的完整性，使用了 robot 标签作为根标签，所有的 link 和 joint 以及其他标签都必须包含在 robot 标签内, 在该标签内可以通过 name 属性设置机器人模型的名称
> 属性
> name：主文件必须具有名称属性，name 属性在被包含的文件中是可选的。如果在被包含文件中指定了属性名称，则它必须具有与主文件中相同的值

- **精讲**：把机器人抽象成一棵“**刚体节点（link）+ 运动副边（joint）**”的树结构：比如底盘、左轮、右轮、雷达、摄像头都是 `link`，把它们连起来的转轴或固定支架就是 `joint`。`robot` 根标签的 `name` 在主文件中必填。

---

## 第 12 页

> **原文**：
> URDF 语法_link
> urdf 中的 link 标签用于描述机器人某个部件(也即刚体部分)的外观和物理属性，比如: 机器人底座、轮子、激光雷达、摄像头... 每一个部件都对应一个 link, 在 link 标签内，可以设计该部件的形状、尺寸、颜色、惯性矩阵、碰撞参数等一系列属性

```xml
<robot name="car">
</robot>
```

- **精讲**：`link` 承载单个刚体的三大维度：**长什么样（`visual`）**、**撞不撞得到（`collision`）**、**有多重多难转（`inertial`）**。（PDF 此页含连杆示意图。）

---

## 第 13 页

> **原文**：
> 属性
> name（必填）：为连杆命名
> 子标签
> visual：用于描述 link 的可视化属性，可以设置 link 的形状（立方体、球体、圆柱等）
> collision：link 的碰撞属性。可以与 link 的视觉属性一致，也可以不同，比如：我们会通常使用更简单的碰撞模型来减少计算时间，或者设置的值大于 link 的视觉属性，以尽量避免碰撞
> inertial：用于设置 link 的质量、质心位置和中心惯性特性，如果未指定，则默认为质量为 0、惯性为 0
> 温馨提示
> `<collision>` 和 `<inertial>` 在仿真环境下才需要使用到，如果只是在 rviz2 中集成 urdf，那么不必须为 link 定义这两个标签
> 测试

```xml
<!-- 需求: 分别生成长方体、圆柱与球体的机器人部件 -->
<robot name="robot_link">
    <link name="base_link">
        <!-- 描述 link 的外观 -->
        <visual>
            <!-- 形状 -->
            <geometry>
                <!-- 长方体 -->
                <box size="1.0 0.5 0.1"/>
                <!-- 球状 -->
                <!-- <sphere radius="0.5"/> -->
                <!-- 圆柱体 -->
                <!-- <cylinder radius="0.5" length="2.0"/> -->
            </geometry>
            <!-- 平移量和旋转度 -->
            <!-- rpy: 翻滚 俯仰 偏航 -->
            <origin xyz="0 0 0" rpy="0.0 0.0 0.0"/>
            <!-- 颜色 -->
            <material name="yellow">
                <color rgba="0.8 0.5 0.2 1.0"/>
            </material>
        </visual>
    </link>
</robot>
```

- **精讲**：补充进入 Gazebo 仿真（第 7 章）时**必备的 `<inertial>` 转动惯量公式**（见 [`base_chassis.xacro`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/base_chassis.xacro#L25-L56)）：
  - **长方体** $(m, x, y, z)$：$I_{xx}=\frac{1}{12}m(y^2+z^2)$，$I_{yy}=\frac{1}{12}m(x^2+z^2)$，$I_{zz}=\frac{1}{12}m(x^2+y^2)$（例如 `patrol_bot` 底盘 $0.85\text{ kg}$、$0.145\times 0.088\times 0.070\text{ m}$ → $I_{xx}\approx 0.000896, I_{yy}\approx 0.001836, I_{zz}\approx 0.002038$）；
  - **圆柱体**（轴沿 Y，半径 $r$、高 $h$）：$I_{yy}=\frac{1}{2}mr^2$，$I_{xx}=I_{zz}=\frac{1}{12}m(3r^2+h^2)$；
  - **实心球体**（半径 $r$）：$I_{xx}=I_{yy}=I_{zz}=\frac{2}{5}mr^2$。
  - **避坑**：**根连杆 `base_footprint` 绝不能写 `<inertial>`！** 否则 KDL 运动学解析器会警告 `The root link base_footprint has an inertia specified...`；同时在 Gazebo 中非固定子连杆若缺 `<inertial>` 或惯量为 0，物理引擎会直接飞天或报错。
  - `rgba` 四个分量范围都是 `[0.0, 1.0]`，第 4 个 `a` 是不透明度（`1.0` 实心，`0.5` 半透明）。

---

## 第 14 页

> **原文**：
> URDF 语法_link 添加皮肤
> 子标签
> visual：用于描述 link 的可视化属性，可以设置 link 的形状（立方体、球体、圆柱等）
> geometry（必填）：用于设置 link 的形状，比如：立方体、球体或圆柱
> mesh：通过属性 filename 引用“皮肤”文件，为 link 设置外观，该文件必须是本地文件。使用 `package://<packagename>/<path>` 为文件名添加前缀

```bash
# 构建
colcon build
# 运行
ros2 launch base_urdf robot.launch.py model:=`ros2 pkg prefix --share base_urdf`/urdf/urdf/robot_link.urdf
```

```xml
<!-- 需求：分别生成长方体、球体和柱状体机器人部件 -->
```

- **精讲**：简单几何体只适合做碰撞体（`<collision>`，计算快）；想在 RViz2 里展示真实 CAD 外观，就在 `<visual>` 里用 `<mesh>` 引用 `.stl` 或带贴图颜色的 `.dae` 网格。`package://base_urdf/meshes/...` 会自动在 `AMENT_PREFIX_PATH` 下定位已安装的 `share/base_urdf/meshes/...`——因此 `meshes` 目录必须写进 `CMakeLists.txt` 并执行 `colcon build`！注意本页运行命令已切回 `robot.launch.py`（有 Bug #1！）。

---

## 第 15 页

> **原文**：
> URDF 语法_joint

```xml
<robot name="robot_link">
    <!-- 颜色 -->
    <material name="yellow">
        <color rgba="0.8 0.5 0.2 1.0"/>
    </material>
    <link name="base_link">
        <!-- 描述 link 的外观 -->
        <visual>
            <!-- 形状 -->
            <geometry>
                <!-- 长方体 -->
                <!-- <box size="1.0 0.5 0.1"/> -->
                <!-- 球状 -->
                <!-- <sphere radius="0.5"/> -->
                <!-- 圆柱体 -->
                <!-- <cylinder radius="0.5" length="2.0"/> -->
                <!-- 加载皮肤 -->
                <!-- sacle: 三个维度的缩放 -->
                <mesh filename="package://base_urdf/meshes/burger_base.stl" scale="0.01 0.01 0.01"/>
            </geometry>
            <!-- 平移量和旋转度 -->
            <!-- 翻滚 俯仰 偏航 -->
            <origin xyz="0 0 0" rpy="0.0 0.0 0.0" />
            <!-- 颜色 -->
            <material name="yellow" />
        </visual>
    </link>    
</robot>
```

- **精讲**：两个实用技巧：① 把 `<material name="yellow">` 提到 `<robot>` 顶层定义一次，后面所有 `<link>` 只需 `<material name="yellow" />` 引用，避免重复配色；② SolidWorks 等 CAD 软件经常以厘米或毫米导出 STL，放进 ROS（单位米）会巨大无比，用 `scale="0.01 0.01 0.01"`（cm→m）或 `"0.001 0.001 0.001"`（mm→m）缩放即可。（注释笔误：`sacle` → `scale`。）

---

## 第 16 页

> **原文**：
> urdf 中的 joint 标签用于描述机器人关节的运动学和动力学属性，还可以指定关节运动的安全极限，机器人的两个部件(分别称之为 parent link 与 child link)以”关节“的形式相连接，不同的关节有不同的运动形式: 旋转、滑动、固定、旋转速度、旋转角度限制...., 比如: 安装在底座上的轮子可以 360 度旋转，而摄像头则可能是完全固定在底座上
> 属性
> name（必填）：为关节命名，名称需要唯一
> type（必填）：设置关节类型，可用类型如下：
> continuous：旋转关节，可以绕单轴无限旋转。
> revolute：旋转关节，类似于 continues，但是有旋转角度限制。

- **精讲**：`joint` 是连接父、子连杆的桥梁，决定 `parent_link -> child_link` 的空间变换和运动自由度。注意原文笔误 `continues`（应为 `continuous`）；`revolute` 关节**必须**配合 `<limit lower="..." upper="..." effort="..." velocity="..."/>` 子标签才能通过 `check_urdf` 校验。

---

## 第 17 页

> **原文**：
> prismatic：滑动关节，沿某一轴线移动的关节，有位置极限。
> planer：平面关节，允许在平面正交方向上平移或旋转。
> floating：浮动关节，允许进行平移、旋转运动。
> fixed：固定关节，不允许运动的特殊关节
> 子标签
> `<parent>`（必填）：指定父级 link
> link（必填）：父级 link 的名字，是这个 link 在机器人结构树中的名字
> `<child>`（必填）：指定子级 link
> link（必填）：子级 link 的名字，是这个 link 在机器人结构树中的名字
> `<origin>`（可选）：这是从父 link 到子 link 的转换，关节位于子 link 的原点
> xyz：各轴线上的偏移量。
> rpy：各轴线上的偏移弧度
> `<axis>`（可选）：如不设置，默认值为（1，0，0）
> xyz：用于设置围绕哪个关节轴运动
> 需求:
> 创建机器人模型，底盘为长方体，在长方体的前面添加一摄像头，摄像头可以沿着 Z 轴 360 度旋转
> 实现流程：
> 1. 定义一个长方体作为底盘(link)
> 2. 长方体的前面添加一个摄像头(link)
> 3. 摄像头可以沿着 Z 轴旋转(joint)
> 安装依赖功能包
> 代码实现

```bash
sudo apt install ros-jazzy-joint-state-publisher
sudo apt install ros-jazzy-joint-state-publisher-gui
```

```xml
<robot name="robot_joint">
    <!-- 抽取颜色 -->
    <material name="yellow">
```

- **精讲**：
  1. **拼写勘误**：原文 **`planer`** 是错别字，正确关节类型名为 **`planar`**（写错 `check_urdf` 直接报非法类型！）。
  2. `<origin>` 的几何意义：把 **关节原点（也是子连杆原点）** 放到父连杆坐标系的 `(x, y, z)` 处；`<axis>` 默认 `(1,0,0)`，做车轮或云台时**一定要显式指定**（如轮子绕 Y 轴 `0 1 0`，云台绕 Z 轴 `0 0 1`）！
  3. Humble 环境下需把 `ros-jazzy-*` 换成 `ros-humble-*`。代码续第 18 页。

---

## 第 18 页

> **原文**：
> 启动可视化窗口

```xml
        <color rgba="0.8 0.8 0.0 0.5"/>
    </material>
    <material name="red">
        <color rgba="0.9 0.0 0.0 0.5"/>
    </material>
    <!-- 1. 定义一个长方体作为底盘(link) -->
    <link name="base_link">
        <visual>
            <geometry>
                <box size="0.5 0.3 0.1"/>
            </geometry>
            <material name="yellow" />
        </visual>
    </link>
    <!-- 2. 在长方体的前面添加一个摄像头(link) -->
    <link name="camera">
        <visual>
            <geometry>
                <box size="0.02 0.05 0.05"/>
            </geometry>
            <material name="red" />
        </visual>
    </link>
    <!-- 3. 摄像头可以沿着 Z 轴旋转(joint) -->
    <joint name="camera_base_link" type="continuous">
        <parent link="base_link"/>
        <child link="camera"/>
        <origin xyz="0.2 0 0.075" rpy="0 0 0" />
        <axis xyz="0 0 1" />
    </joint>
</robot>
```

```bash
ros2 run joint_state_publisher_gui  joint_state_publisher_gui
```

- **精讲**：**尺寸贴合数学核验**：底盘高 `0.1`，顶面在 `z = +0.05`；摄像头高 `0.05`，半高 `0.025`。所以摄像头中心 `z = 0.05 + 0.025 = 0.075` 恰好严丝合缝贴在底盘顶面！
  **提示**：课程里之所以要手动另开终端跑 `joint_state_publisher_gui`，正是因为第 10 页 `robot.launch.py` 存在 **Bug #1**（把 JSP 写成了第二个 RSP）！修好 Launch 后直接设 `gui:=true` 即可。

---

## 第 19 页

> **原文**：
> URDF 语法_joint 优化

```xml
<robot name="robot_joint">
    <!-- 抽离颜色 -->
    <material name="yellow">
        <color rgba="0.8 0.8 0.0 0.5"/>
    </material>
    <material name="red">
        <color rgba="0.9 0.0 0.0 0.5"/>
    </material>
    <!-- 设置初始化 link -->
    <link name="base_footprint">
        <visual>
            <geometry>
                <sphere radius="0.001"/>
            </geometry>
        </visual>
    </link>
    <!-- 定义一个长方体作为底盘 -->
    <link name="base_link">
        <visual>
            <geometry>
                <box size="0.5 0.3 0.1"/>
            </geometry>
            <material name="yellow"/>
        </visual>
    </link>
    <!-- 初始化 link 通过关节连接 base_link -->
    <joint name="base_link_base_footprint" type="fixed">
        <parent link="base_footprint"/>
        <child link="base_link"/>
        <origin xyz="0 0 0.05"/>
    </joint>
    <!-- 定义一个长方体作为摄像头 -->
    <link name="camera">
        <visual>
            <geometry>
                <box size="0.02 0.05 0.05"/>
            </geometry>
            <material name="red"/>
        </visual>
```

- **精讲**：**为什么必须加 `base_footprint`？** 因为 SLAM 建图、Nav2 代价地图和里程计都是 **2D 平面（`z = 0`）** 概念。把 `base_footprint` 贴死在地面 `z = 0`，再通过 `fixed` 关节把 `base_link` 抬高半个车高 `0.05`（有离地间隙时抬高 `height/2 + clearance`），整台车就稳稳站在 RViz2 网格平面上而不是陷入地下一半！
- **项目映射**：[`base_chassis.xacro`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/base_chassis.xacro#L88-L95) 采用更标准的空连杆 `<link name="base_footprint"/>`（无 visual、无 inertial），抬升高度 `0.05325 m`。代码续第 20 页。

---

## 第 20 页

> **原文**：
> URDF 练习_车体
> 需求：创建一个四轮机器人车的 URDF 模型
> 参数：
> 车体尺寸：长 0.2 米，宽 0.12 米，高 0.07 米
> 轮子半径：0.025 米
> 轮子宽度：0.02 米
> 车体离地间距：0.015 米
> 轮子位置：前左、前右、后左、后右
> 实现步骤：
> 1. 设置 base_footprint
> 2. 设置 base_link

```xml
    </link>
    <!-- 通过关节连接到一起 -->
    <joint name="camera_base_link" type="continuous">
        <parent link="base_link"/>
        <child link="camera"/>
        <origin xyz="0.2 0 0.075" rpy="0 0 0"/>
        <axis xyz="1 0 0"/>
    </joint>
</robot>
```

- **精讲**：前 9 行续接第 19 页结尾——留意一个细微变化：这里 `<axis xyz="1 0 0"/>`（绕 **X 轴**翻滚，不再是第 18 页绕 Z 轴的 `0 0 1`）。下半部分正式布置综合练习：**四轮机器人小车**，注意记下关键尺寸 `高=0.07`、`离地=0.015`、`轮半径=0.025`。

---
## 第 21 页

> **原文**：
> 3. 使用 joint 连接
> 4. 添加四个轮子
> 5. 使用 joint 连接
> URDF 练习_轮子

```xml
<robot name="robot_car">
    <!-- 定义颜色 -->
    <material name="yellow">
        <color rgba="0.9 0.6 0.0 0.5"/>
    </material>
    <material name="blank">
        <color rgba="0.0 0.0 0.0 0.5"/>
    </material>
    <!-- 1. 设置 base_footprint -->
    <link name="base_footprint">
        <visual>
            <geometry>
                <sphere radius="0.001"/>
            </geometry>
        </visual>
    </link>
    <!-- 设置 base_link -->
    <link name="base_link">
        <visual>
            <geometry>
                <box size="0.2 0.12 0.07"/>
            </geometry>
            <material name="yellow"/>
        </visual>
    </link>
    <!-- 使用 joint 连接 -->
    <joint name="base_footprint_to_base_link" type="fixed">
        <parent link="base_footprint"/>
        <child link="base_link"/>
        <origin xyz="0 0 0.05"/>
    </joint>
</robot>
```

- **精讲**：**Z 高度计算核验**：车体高 `0.07`（半高 `0.035`）+ 离地间距 `0.015` = **`0.05 m`**，所以 `<origin xyz="0 0 0.05"/>` 正好让底盘底面悬空地面 `1.5 cm`！
- **拼写小笔误**：黑色材质名写成了 `blank`（应为 `black`），好在后面引用时保持了一致。

---

## 第 22 页

> **原文**：
> 需求：创建一个四轮机器人车的 URDF 模型
> 参数：
> 车体尺寸：长 0.2 米，宽 0.12 米，高 0.07 米
> 半径：0.025 米
> 轮子宽度：0.02 米
> 离地间距：0.15 米
> 轮子位置：前左、前右、后左、后右
> 实现步骤：
> 1. 设置 base_footprint
> 2. 设置 base_link
> 3. 使用 joint 连接
> 4. 添加四个轮子
> 5. 使用 joint 连接

```xml
<robot name="robot_car">
    <!-- 定义颜色 -->
    <material name="yellow">
        <color rgba="0.9 0.6 0.0 0.5"/>
    </material>
    <material name="blank">
        <color rgba="0.0 0.0 0.0 0.5"/>
    </material>
    <!-- 1. 设置 base_footprint -->
    <link name="base_footprint">
        <visual>
            <geometry>
                <sphere radius="0.001"/>
            </geometry>
        </visual>
    </link>
    <!-- 设置 base_link -->
    <link name="base_link">
        <visual>
            <geometry>
                <box size="0.2 0.12 0.07"/>
            </geometry>
            <material name="yellow"/>
        </visual>
```

- **精讲**：**小数点笔误勘误**：本页需求文字写成“离地间距：**`0.15` 米**”，对比第 20 页的 **`0.015` 米**和第 23 页代码中 `<origin xyz="0 0 0.05"/>`（`0.035 + 0.015 = 0.05`）可知 `0.15` 多写了一位小数点，实际设计值是 **`0.015 m`**（1.5 cm）。代码续第 23 页。

---

## 第 23 页

> **原文**：

```xml
    </link>
    <!-- 使用 joint 连接 -->
    <joint name="base_footprint_to_base_link" type="fixed">
        <parent link="base_footprint"/>
        <child link="base_link"/>
        <origin xyz="0 0 0.05"/>
    </joint>
    <!-- 添加四个轮子 -->
    <link name="wheel_left_front">
        <visual>
            <geometry>
                <cylinder radius="0.025" length="0.02"/>
            </geometry>
            <material name="blank"/>
            <!-- 设置车轮立起来 -->
            <origin rpy="1.57 0 0 "/>
        </visual>
    </link>
    <joint name="wheel_left_front_base_link" type="continuous">
        <parent link="base_link"/>
        <child link="wheel_left_front"/>
        <!-- 车轮平移 -->
        <origin xyz="0.08 0.06 -0.025"/>
        <!-- 车轮旋转 -->
        <axis xyz="0 1 0"/>
    </joint>
    <link name="wheel_right_front">
        <visual>
            <geometry>
                <cylinder radius="0.025" length="0.02"/>
            </geometry>
            <material name="blank"/>
            <!-- 设置车轮立起来 -->
            <origin rpy="1.57 0 0 "/>
        </visual>
    </link>
    <joint name="wheel_right_front_base_link" type="continuous">
        <parent link="base_link"/>
        <child link="wheel_right_front"/>
        <!-- 车轮平移 -->
        <origin xyz="0.08 -0.06 -0.025"/>
        <!-- 车轮旋转 -->
        <axis xyz="0 1 0"/>
    </joint>
    <link name="wheel_left_back">
        <visual>
            <geometry>
                <cylinder radius="0.025" length="0.02"/>
            </geometry>
            <material name="blank"/>
            <!-- 设置车轮立起来 -->
            <origin rpy="1.57 0 0 "/>
        </visual>
    </link>
```

- **精讲**：**三个经典几何知识点**：
  1. **为什么轮子要 `rpy="1.57 0 0"`？** URDF 中 `<cylinder>` 的轴线默认沿 **Z 轴**（竖放像硬币平躺在桌上）；绕 X 轴旋转 $\pi/2 \approx 1.5708\text{ rad}$ 后，圆柱轴线对齐 **Y 轴**，轮子才“立起来”，绕 `<axis xyz="0 1 0"/>` 向前滚！
  2. **轮心 Z 偏移**：车轮触地（`z = 0`）则轮心在 `0.025 m`；相对于 `base_link`（`z = 0.05`）即 `0.025 - 0.05 = -0.025 m`！
  3. **穿模细节提醒**：车宽 `0.12`（半宽 `0.06`），轮中心放 `y = ±0.06` 且轮厚 `0.02`，则轮子内侧（`0.06 - 0.01 = 0.05 < 0.06`）**嵌入底盘 1 cm**！纯 RViz2 看不出大问题，但进 Gazebo 仿真有 `<collision>` 时必须外移到 `±(width/2 + wheel_width/2 + gap)`。代码续第 24 页。

---

## 第 24 页

> **原文**：
> URDF 工具

```xml
    <joint name="wheel_left_back_base_link" type="continuous">
        <parent link="base_link"/>
        <child link="wheel_left_back"/>
        <!-- 车轮平移 -->
        <origin xyz="-0.08 0.06 -0.025"/>
        <!-- 车轮旋转 -->
        <axis xyz="0 1 0"/>
    </joint>
    <link name="wheel_right_back">
        <visual>
            <geometry>
                <cylinder radius="0.025" length="0.02"/>
            </geometry>
            <material name="blank"/>
            <!-- 设置车轮立起来 -->
            <origin rpy="1.57 0 0 "/>
        </visual>
    </link>
    <joint name="wheel_right_back_base_link" type="continuous">
        <parent link="base_link"/>
        <child link="wheel_right_back"/>
        <!-- 车轮平移 -->
        <origin xyz="-0.08 -0.06 -0.025"/>
        <!-- 车轮旋转 -->
        <axis xyz="0 1 0"/>
    </joint>
</robot>
```

- **精讲**：写完后两轮——**明显感受到手写重复 XML 有多痛苦、多容易算错！** 这恰好自然引出第 26–41 页的 Xacro 宏语言重构。下半部分先介绍两个 URDF 静态校验工具。

---

## 第 25 页

> **原文**：
> 在 ROS2 中，提供了一些 URDF 文件相关的工具
> check_urdf 命令可以检查复杂的 urdf 文件是否存在语法问题
> urdf_to_graphviz 命令可以查看 urdf 模型结构，显示不同 link 的层级关系
> 当然，要使用工具之前，请先安装，安装命令
> check_urdf 语法检查
> 进入 urdf 文件所属目录，调用：check_urdf urdf 文件，如果不抛出异常，说明文件合法，否则非法
> urdf 文件如无异常，将显示 urdf 中 link 的层级关系
> urdf_to_graphviz 结构查看
> 进入 urdf 文件所属目录，调用 urdf_to_graphviz urdf 文件，当前目录下会生成 pdf 文件

```bash
sudo apt install liburdfdom-tools
check_urdf robot_car.urdf
urdf_to_graphviz robot_car.urdf
```

- **精讲**：写复杂模型时**不要一上来就开 RViz2 盲猜**！先 `check_urdf`（针对 `.xacro` 则先 `xacro a.xacro > /tmp/a.urdf && check_urdf /tmp/a.urdf`）查出缺 `<limit>`、断链、拼错 `type="planer"`、闭环等语法问题，再用 `urdf_to_graphviz` 生成 PDF 核对整棵连杆树。

---

## 第 26 页

> **原文**：
> 在上图中会以树形结构显示 link 与 joint 的关系
> 该工具以前名为 urdf_to_graphiz 现建议使用 urdf_to_graphviz 替代
> URDF 优化_Xacro 快速体验
> 场景

- **精讲**：提示旧版拼写 `urdf_to_graphiz`（少了 `v`）已弃用，统一用 `urdf_to_graphviz`。（PDF 此页含生成的树图示例。）

---

## 第 27 页

> **原文**：
> 1. 在设计关节的位置时，需要按照一定的规则计算，规则是固定的，但是在 URDF 中依赖于人工计算，存在不便，容易计算失误，且当某些参数发生改变时，还需要重新计算
> 2. URDF 中的部分内容是高度重复的，比如车轮的设计实现，不同轮子只是部分参数不同，形状、颜色、翻转量都是一致的，在实际应用中，构建复杂的机器人模型时，更是易于出现高度重复的设计，按照一般的编程思想涉及到重复代码应该考虑封装、复用，但是在之前的 URDF 文件中并没有相关操作
> Xacro 简介
> Xacro 是 XML Macros 的缩写，Xacro 是一种 XML 宏语言，是可编程的 XML。
> Xacro 可以声明变量，可以通过数学运算求解；可以使用流程控制控制执行顺序；还可以通过宏封装、复用功能，从而提高代码复用率以及程序的安全性
> 需求
> 使用 xacro 优化小车底盘实现
> 1. 使用变量封装车辆参数
> 2. 使用 xacro 宏封装轮子重复的代码并调用宏创建四个轮子
> Xacro 代码

```xml
<robot name="mycar" xmlns:xacro="http://wiki.ros.org/xacro">
    <!-- 属性封装 -->
    <xacro:property name="wheel_radius" value="0.025" />
    <xacro:property name="wheel_length" value="0.02" />
    <xacro:property name="PI" value="3.1415927" />
    <!-- 宏(函数) -->
    <xacro:macro name="wheel_func" params="wheel_name" >
        <link name="wheel_${wheel_name}">
            <visual>
                <geometry>
                    <cylinder radius="${wheel_radius}" length="${wheel_length}" />
                </geometry>
                <origin xyz="0 0 0" rpy="${PI / 2} 0 0" />
                <material name="wheel_color">
                    <color rgba="0 0 0 0.5" />
                </material>
            </visual>
        </link>
    </xacro:macro>
    <!-- 宏调用 -->
    <xacro:wheel_func wheel_name="left_front"/>
```

- **精讲**：把 Xacro 当成 **“给 XML 加上变量、算术和函数（宏）的预处理器”**：改一次 `wheel_radius`，四个轮子的几何体、轮心高度、甚至转动惯量都会自动重算！**注意**：根标签 `<robot>` 必须声明命名空间 `xmlns:xacro="http://www.ros.org/wiki/xacro"`（或 `http://wiki.ros.org/xacro`，两者 Xacro 均识别，官方推荐前者）。续第 28 页。

---

## 第 28 页

> **原文**：
> 运行查看效果

```xml
    <xacro:wheel_func wheel_name="left_back"/>
    <xacro:wheel_func wheel_name="right_front"/>
    <xacro:wheel_func wheel_name="right_back"/>
</robot>
```

```xml
<robot name="mycar">
  <link name="wheel_left_front">
    <visual>
      <geometry>
        <cylinder length="0.02" radius="0.025"/>
      </geometry>
      <origin rpy="1.57079635 0 0" xyz="0 0 0"/>
      <material name="wheel_color">
        <color rgba="0 0 0 0.5"/>
      </material>
    </visual>
  </link>
  <link name="wheel_left_back">
    <visual>
      <geometry>
        <cylinder length="0.02" radius="0.025"/>
      </geometry>
      <origin rpy="1.57079635 0 0" xyz="0 0 0"/>
      <material name="wheel_color">
        <color rgba="0 0 0 0.5"/>
      </material>
    </visual>
  </link>
  <link name="wheel_right_front">
    <visual>
      <geometry>
        <cylinder length="0.02" radius="0.025"/>
      </geometry>
      <origin rpy="1.57079635 0 0" xyz="0 0 0"/>
      <material name="wheel_color">
        <color rgba="0 0 0 0.5"/>
      </material>
    </visual>
  </link>
  <link name="wheel_right_back">
    <visual>
      <geometry>
        <cylinder length="0.02" radius="0.025"/>
      </geometry>
      <origin rpy="1.57079635 0 0" xyz="0 0 0"/>
      <material name="wheel_color">
        <color rgba="0 0 0 0.5"/>
      </material>
    </visual>
  </link>
</robot>
```

```bash
xacro robot_car_urdf.xacro
```

- **精讲**：运行 `xacro` 命令后，所有 `${PI / 2}` 自动求值为 `1.57079635`，宏展开成 4 段标准 `<link>`——最终喂给 `robot_state_publisher` 和 Gazebo 的依然是**纯正的 URDF XML**。

---

## 第 29 页

> **原文**：
> Xacro 基础语法_变量
> xacro 提供了可编程接口，类似于计算机语言，包括变量声明调用、函数声明与调用等语法实现。在使用 xacro 生成 urdf 时，根标签 robot 中必须包含命名空间声明 `xmlns:xacro="http://wiki.ros.org/xacro"`
> 变量定义
> 语法格式：`<xacro:property name="变量名" value="变量值" />`
> 示例：

```xml
<xacro:property name="PI" value="3.1416"/>
<xacro:property name="wheel_radius" value="0.025"/>
<xacro:property name="wheel_length" value="0.02"/>
```

- **精讲**：`<xacro:property>` 相当于常量定义（建议全工程只维护**一份**尺寸源头，就像 [`patrol_bot.urdf.xacro`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/patrol_bot.urdf.xacro#L11-L28) 把轮距 `wheel_separation = wheel_joint_y * 2.0 = 0.1078 m` 同时传给底盘宏和 Gazebo `DiffDrive` 插件，彻底杜绝课程第 7 章出现的轮距不一致 Bug #5！）。

---

## 第 30 页

> **原文**：
> 变量调用
> 语法格式：`${变量名}`
> 示例：
> 变量运算
> 语法格式：`${数学表达式}`
> 示例：
> 测试
> Xacro 基础语法_宏

```xml
<geometry>
    <cylinder radius="${wheel_radius}" length="${wheel_length}" />
</geometry>
<origin xyz="0 0 0" rpy="${PI / 2} 0 0" />
```

```xml
<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="robot_base_pro">
    <xacro:property name="num1" value="10" />
    <xacro:property name="num2" value="20" />
    <car width="${ num1 }" height="${ num2 }" />
    <sum value="${ num1 * num2 }" />
</robot>
```

- **精讲**：`${...}` 内支持 Python 风格四则运算、甚至 `math` 函数（如 `${pi / 2}`，Xacro 内置常量 `pi`！）。注意本页 `<car>` 和 `<sum>` 仅用于终端跑 `xacro` 演示展开结果，**不是合法的 URDF 标签**，不能拿给 RViz2 或 `check_urdf` 加载。

---

## 第 31 页

> **原文**：
> 类似于函数实现，提高代码复用率，优化代码结构，提高安全性。宏的基本使用语法包括宏的定义与调用
> 宏定义
> 语法格式：
> 示例：
> 宏调用

```xml
<xacro:macro name="宏名称" params="参数列表(多参数之间使用空格分隔)">
    ..... 参数调用格式: ${参数名}
</xacro:macro>
```

```xml
<xacro:macro name="wheel_func" params="wheel_name" >
    <link name="${wheel_name}_wheel">
        <visual>
            <geometry>
                <cylinder radius="${wheel_radius}" length="${wheel_length}" />
            </geometry>
            <origin xyz="0 0 0" rpy="${PI / 2} 0 0" />
            <material name="wheel_color">
                <color rgba="0 0 0 0.3" />
            </material>
        </visual>
    </link>
</xacro:macro>
```

- **精讲**：多参数之间用**空格**分隔（不是逗号！）；还可用 `prefix:=''` 设默认值（参见 `base_chassis.xacro` 中的 `<xacro:macro name="box_inertial" params="m x y z ox:=0 oy:=0 oz:=0">`）。

---

## 第 32 页

> **原文**：
> 语法格式：`<xacro:宏名称 参数 1=xxx 参数 2=xxx/>`
> 示例：
> 测试
> Xacro 基础语法_文件包含

```xml
<xacro:wheel_func wheel_name="left_front"/>
<xacro:wheel_func wheel_name="left_back"/>
<xacro:wheel_func wheel_name="right_front"/>
<xacro:wheel_func wheel_name="right_back"/>
```

```xml
<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="robot_base_fun">
    <!-- 宏定义 -->
    <xacro:macro name="get_sum" params="num1 num2">
        <sum value="${ num1 + num2 }"></sum>
    </xacro:macro>
    <!-- 宏调用 -->
    <xacro:get_sum num1="10" num2="20" />
    <xacro:get_sum num1="20" num2="40" />
</robot>
```

- **精讲**：调用时属性值必须用引号包裹（如 `num1="10"`），宏内部就会展开为 `<sum value="30"/>` 与 `<sum value="60"/>`（同样仅作展开演示，非 RViz2 URDF）。

---

## 第 33 页

> **原文**：
> 机器人由多部件组成，不同部件可能封装为独立的 xacro 文件，最后再将不同的文件集成，组合成完整机器人，可以使用文件包含实现
> 语法格式
> 示例
> 温馨提示
> 在 urdf 文件包含中，子文件的 name 属性需要与父文件 name 保持一致，或者省略
> 在 xacro 中，虽然没有报错，但是不建议如此操作，还是建议与 urdf 保持一致

```xml
<xacro:include filename="其他 xacro 文件" />
```

```xml
<robot name="car" xmlns:xacro="http://wiki.ros.org/xacro">
    <xacro:include filename="car_base.xacro" />
    <xacro:include filename="car_camera.xacro" />
    <xacro:include filename="car_laser.xacro" />
</robot>
```

- **精讲**：**路径最佳实践**：相对路径 `"car_base.xacro"` 在不同工作目录下直接执行 `xacro` 时可能失败；生产项目统一用 **`$(find pkg_name)/urdf/xxx.xacro`**（见 [`patrol_bot.urdf.xacro`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/patrol_bot.urdf.xacro#L30-L33)）。另外别忘了 `<xacro:include>` 展开顺序：如果 `car_camera.xacro` 引用了 `car_base.xacro` 里定义的 `${car_height}`，则 `car_base.xacro` **必须排在前面**！

---

## 第 34 页

> **原文**：
> Xacro 练习_框架搭建
> 需求：使用 xacro 创建一个四轮机器人模型，并且在底盘之上添加了相机与激光雷达。相机与激光雷达的尺寸参数、安装位置可自定义。
> 实现分析：需求中的机器人模型是由底盘、摄像头和雷达三部分组成的，那么可以将每一部分都封装进一个 xacro 文件，最后再通过 xacro 文件包含组织成一个完整的机器人模型
> 实现流程：
> urdf/xacro 目录下，新建多个 xacro 文件，分别为
> car.urdf.xacro 用于包含不同机器人部件对应的 xacro 文件
> car_base.urdf.xacro 描述机器人底盘的 xacro 文件
> car_camera.urdf.xacro 描述摄像头的 xacro 文件
> car_laser.urdf.xacro 描述雷达的 xacro 文件

```xml
<!-- car.urdf.xacro -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="robot_car">
    <xacro:include filename="car_base.urdf.xacro" />
    <xacro:include filename="car_camera.urdf.xacro" />
    <xacro:include filename="car_laser.urdf.xacro" />
</robot>
<!-- car_base.urdf.xacro -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro"></robot>
<!-- car_camera.urdf.xacro -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro"></robot>
<!-- car_laser.urdf.xacro -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro"></robot>
```

- **精讲**：标准模块化拆解！对照 `patrol_description/urdf/` 的工业级划分：`patrol_bot.urdf.xacro`（总装配 + `xacro:arg mode` 开关）包含 `base_chassis.xacro`、`sensors.xacro`、`gazebo_plugins.xacro` 和 `ros2_control_stub.xacro`（通过 `<xacro:if>` 按模式开关仿真插件与硬件抽象）。

---

## 第 35 页

> **原文**：
> 测试
> Xacro 练习_车体(上)

```bash
# 构建环境
colcon build
. install/setup.bash
ros2 launch base_urdf robot.launch.py model:=`ros2 pkg prefix --share base_urdf`/urdf/xacro/car.urdf.xacro
```

```xml
<!-- 底盘文件 -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro">
    <!-- 1. 声明变量 -->
    <!-- PI -->
    <xacro:property name="PI" value="3.1415926"/>
    <!-- 小车尺寸 -->
    <xacro:property name="car_length" value="0.2"/>
    <xacro:property name="car_width" value="0.12"/>
```

- **精讲**：先跑通空壳 Xacro 装配，再填底盘参数。（提示：运行 `robot.launch.py` 前务必先修好第 10 页 **Bug #1**，否则后面加上四个 `continuous` 车轮后 RViz2 会报错找不到轮子 TF！）底盘续第 36 页。

---

## 第 36 页

> **原文**：

```xml
    <xacro:property name="car_height" value="0.07"/>
    <!-- 轮子尺寸 -->
    <xacro:property name="wheel_radius" value="0.025"/>
    <xacro:property name="wheel_width" value="0.02"/>
    <!-- 离地间距 -->
    <xacro:property name="distance" value="0.015"/>
    <!-- 颜色定义 -->
    <material name="yellow">
        <color rgba="0.9 0.6 0.0 0.5"/>
    </material>
    <material name="blank">
        <color rgba="0.0 0.0 0.0 0.5"/>
    </material>
    <!-- 2. 设置 base_footprint -->
    <link name="base_footprint">
        <visual>
            <geometry>
                <sphere radius="0.001"/>
            </geometry>
        </visual>
    </link>
    <!-- 3. 设置 base_link -->
    <link name="base_link">
        <visual>
            <geometry>
                <box size="${car_length} ${car_width} ${car_height}"/>
            </geometry>
            <material name="yellow" />
        </visual>
    </link>
    <!-- 4. 使用 joint 将二者关联 -->
    <joint name="base_link_base_footprint" type="fixed">
        <parent link="base_footprint"/>
        <child link="base_link"/>
        <!-- 车体偏移：水平面上 = 1/2 车体高度 + 离地间距 -->
        <origin xyz="0.0 0.0 ${car_height / 2 + distance}"/>
    </joint>
    <!-- 5. 定义车轮宏 -->
    <!-- 6. 调用宏生成多个车轮 -->
</robot>
```

- **精讲**：这里把 `origin xyz="0 0 0.05"` 彻底变成了公式 `${car_height / 2 + distance}`，以后不管底盘加厚还是升高，都不用自己拿计算器重算！

---

## 第 37 页

> **原文**：
> Xacro 练习_车体(下)

```xml
<!-- 底盘文件 -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro">
    <!-- 1. 声明变量 -->
    <!-- PI -->
    <xacro:property name="PI" value="3.1415926"/>
    <!-- 小车尺寸 -->
    <xacro:property name="car_length" value="0.2"/>
    <xacro:property name="car_width" value="0.12"/>
    <xacro:property name="car_height" value="0.07"/>
    <!-- 轮子尺寸 -->
    <xacro:property name="wheel_radius" value="0.025"/>
    <xacro:property name="wheel_width" value="0.02"/>
    <!-- 离地间距 -->
    <xacro:property name="distance" value="0.015"/>
    <!-- 轮子关节偏移量 -->
    <xacro:property name="wheel_joint_x" value="0.08"/>
    <xacro:property name="wheel_joint_y" value="${car_width / 2}"/>
    <xacro:property name="wheel_joint_z" value="${-(car_height / 2 + distance - wheel_radius)}"/>
    <!-- 颜色定义 -->
    <material name="yellow">
        <color rgba="0.9 0.6 0.0 0.5"/>
    </material>
    <material name="blank">
        <color rgba="0.0 0.0 0.0 0.5"/>
    </material>
    <!-- 2. 设置 base_footprint -->
    <link name="base_footprint">
        <visual>
            <geometry>
                <sphere radius="0.001"/>
            </geometry>
```

- **精讲**：点睛公式 **`wheel_joint_z = -(car_height / 2 + distance - wheel_radius)`** = `-(0.035 + 0.015 - 0.025) = -0.025 m`！这个符号与物理含义非常清楚：无论车高、离地间隙、轮径怎么改，**四个轮子永远死死贴在地面 `z = 0` 上**！（对比 [`patrol_bot.urdf.xacro`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/patrol_bot.urdf.xacro#L13-L23)：`0.05325 - 0.019 - 0.03425 = 0.0`，万向轮 `0.05325 - 0.04325 - 0.010 = 0.0`！）续第 38 页。

---

## 第 38 页

> **原文**：

```xml
        </visual>
    </link>
    <!-- 3. 设置 base_link -->
    <link name="base_link">
        <visual>
            <geometry>
                <box size="${car_length} ${car_width} ${car_height}"/>
            </geometry>
            <material name="yellow" />
        </visual>
    </link>
    <!-- 4. 使用 joint 将二者关联 -->
    <joint name="base_link_base_footprint" type="fixed">
        <parent link="base_footprint"/>
        <child link="base_link"/>
        <!-- 车体偏移：水平面上 = 1/2 车体高度 + 离地间距 -->
        <origin xyz="0.0 0.0 ${car_height / 2 + distance}"/>
    </joint>
    <!-- 5. 定义车轮宏 -->
    <xacro:macro name="wheel_func" params="link_name front_flag left_flag">
        <link name="${link_name}">
            <visual>
                <geometry>
                    <cylinder radius="${wheel_radius}" length="${wheel_width}"/>
                </geometry>
                <material name="blank" />
                <!-- 设置轮子立起来 -->
                <origin rpy="${PI / 2} 0 0"/>
            </visual>
        </link>
        <joint name="${link_name}_base_link" type="continuous">
            <parent link="base_link"/>
            <child link="${link_name}"/>
            <origin xyz="${wheel_joint_x * front_flag} ${wheel_joint_y * left_flag} ${wheel_joint_z}"/>
            <!-- 车轮旋转 -->
            <axis xyz="0 1 0"/>
        </joint>
    </xacro:macro>
    <!-- 6. 调用宏生成多个车轮 -->
    <xacro:wheel_func link_name="wheel_front_left" front_flag="1" left_flag="1"/>
    <xacro:wheel_func link_name="wheel_front_right" front_flag="1" left_flag="-1"/>
    <xacro:wheel_func link_name="wheel_back_left" front_flag="-1" left_flag="1"/>
    <xacro:wheel_func link_name="wheel_back_right" front_flag="-1" left_flag="-1"/>
</robot>
```

- **精讲**：用 `front_flag`（`1/-1`）和 `left_flag`（`1/-1`）两个符号位，4 行调用生成 4 个 `<link>` + 4 个 `<joint>`，对比第 23–24 页的 80 行复制粘贴，代码量直接锐减 70% 且零抄错风险！

---

## 第 39 页

> **原文**：
> Xacro 练习_摄像头

```xml
<!-- 摄像头文件 -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro">
    <!-- 1. 声明一些参数 -->
    <!-- 摄像头：长、宽、高 -->
    <xacro:property name="camera_x" value="0.01"/>
    <xacro:property name="camera_y" value="0.08"/>
    <xacro:property name="camera_z" value="0.01"/>
    <!-- 关节偏移里 -->
    <xacro:property name="camera_joint_x" value="${car_length / 2 - 0.01}"/>
    <xacro:property name="camera_joint_y" value="0"/>
    <xacro:property name="camera_joint_z" value="${car_height / 2 + camera_z / 2}"/>
    <!-- 2. 设置 link 和 joint -->
    <link name="camera">
        <visual>
            <geometry>
                <box size="${camera_x} ${camera_y} ${camera_z}"/>
            </geometry>
        </visual>
    </link>
    <joint name="camera_base_link" type="fixed">
        <parent link="base_link"/>
        <child link="camera"/>
        <origin xyz="${camera_joint_x} ${camera_joint_y} ${camera_joint_z}"/>
    </joint>
</robot>
```

- **精讲**：`camera_joint_z = 0.035 + 0.005 = 0.040 m`，正好坐在底盘顶面；`camera_joint_x = 0.1 - 0.01 = 0.09 m`，靠近车头。（注释笔误：`关节偏移里` → `关节偏移量`。）
- **视觉项目必备补充**：课程这里只有 `camera` 机身帧（`+X` 向前），而 OpenCV/AprilTag/深度点云默认图像坐标系是 **REP-103 光学帧**（`+Z` 向前、`+X` 向右、`+Y` 向下）。因此在 [`patrol_description/urdf/sensors.xacro`](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_description/urdf/sensors.xacro#L94-L101) 中我们专门补了一个旋转 `rpy="-pi/2 0 -pi/2"` 的 `camera_optical_frame`！

---

## 第 40 页

> **原文**：
> Xacro 练习_雷达

```xml
<!-- 雷达文件 -->
<robot xmlns:xacro="http://www.ros.org/wiki/xacro">
    <!-- 1. 声明变量 -->
    <!-- 雷达尺寸 -->
    <xacro:property name="laser_radius" value="0.03" />
    <xacro:property name="laser_length" value="0.03" />
    <!-- 雷达关节的偏移量 -->
    <xacro:property name="laser_joint_x" value="0" />
    <xacro:property name="laser_joint_y" value="0" />
    <xacro:property name="laser_joint_z" value="${car_height / 2 + laser_length / 2}" />
    <!-- 2. 设置 link 和 joint -->
    <link name="laser">
        <visual>
            <geometry>
                <cylinder radius="${ laser_radius }" length="${ laser_length }"/>
            </geometry>
            <material name="blue">
                <color rgba="0.1 0.1 0.7 0.5"/>
            </material>
        </visual>
    </link>
    <joint name="laser_joint" type="fixed">
        <parent link="base_link"/>
        <child link="laser"/>
        <origin xyz="${ laser_joint_x } ${ laser_joint_y } ${ laser_joint_z }"/>
    </joint>
```

- **精讲**：雷达安装高度 `laser_joint_z = 0.035 + 0.015 = 0.050 m`，贴在车顶中心，蓝色半透明圆柱表示；注意它同样复用 `car_base.urdf.xacro` 的 `${car_height}`，所以 `car.urdf.xacro` 必须先 include 底盘文件！闭合标签 `</robot>` 被 PDF 排版挤到了第 41 页。

---

## 第 41 页

> **原文**：

```xml
</robot>
```

- **精讲**：本页为 PDF 末页 **XML 溢出尾页**（仅 8 字符 `</robot>`，无图片），接第 40 页 `car_laser.urdf.xacro` 结尾。

---

## 本篇速查表

| 主题 | 核心语法 / 命令 / 规则 | 避坑提醒 |
| --- | --- | --- |
| RViz2 启动 | `rviz2` 或 `ros2 run rviz2 rviz2 -d foo.rviz` | RViz2 只负责**看数据**，不做物理仿真；`Fixed Frame` 设对才能出画面 |
| Launch 加载 URDF | `ParameterValue(Command([FindExecutable(name='xacro'), ' ', model]), value_type=str)` | 务必显式加 `value_type=str`；用 `patrol_description/launch/display.launch.py` 为范本 |
| **课程严重 Bug #1** | **p.10 & ZIP `robot.launch.py`**：`joint_state_pub`/`jonit_state_pub` 误启动第二个 `robot_state_publisher`！ | 必须改为 `package="joint_state_publisher", executable="joint_state_publisher"`（或 `_gui`） |
| `<link>` 三子标签 | `<visual>`（外观）、`<collision>`（碰撞）、`<inertial>`（质量+惯量） | `base_footprint` 根连杆**禁止写 `<inertial>`**（KDL 警告）；仿真必须补齐碰撞和惯量 |
| `<joint>` 六类型 | `continuous` / `revolute` / `prismatic` / `planar` / `floating` / `fixed` | 原文笔误 `continues`、`planer`；`revolute`/`prismatic` 必填 `<limit>`；车轮绕 X 转 `pi/2` 立起 |
| 静态校验工具 | `sudo apt install liburdfdom-tools` → `check_urdf` / `urdf_to_graphviz` | 旧名 `urdf_to_graphiz` 已弃用；`.xacro` 需先展开成 `.urdf` 再检查 |
| Xacro 核心与模块 | `xmlns:xacro`、`<xacro:property>`、`<xacro:macro>`、`<xacro:include filename="$(find pkg)/..."/>` | 含 `wheel_joint_z = -(h/2 + d - r)` 等参数公式；本篇笔误 `blank`→`black`、`0.15`→`0.015`、`sacle`→`scale` |

[返回总索引](../00_PDF逐句精读总索引.md)
