# 03_ROS2与Gazebo第三章_精读（`ros_gz_sim`、`ros_gz_bridge` 与视觉巡线）

> **源文档**：`7 ROS2零成本玩转机器人/3、第三章/文档/index.pdf`（共 **22 页**，提取 **27,069 字符**，含图 8 页，无低文本页）
> **原始提取文本**：[index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/7%20ROS2零成本玩转机器人/3、第三章/文档/index.txt)
> **对应源码 ZIP**：`7 ROS2零成本玩转机器人/3、第三章/源码/learning_ros2gazebo.zip`（ROS 2 功能包：`trackroad`）
> **环境说明**：本 PDF 基于 **ROS 2 Jazzy + Gazebo Harmonic (`gz sim` / `ros_gz_*`)** 编写；文中同时标注 **Classic Gazebo（`gazebo_ros`） / Ignition Fortress（`ign`） / ROS 2 Humble** 的关键差异。
> **工程对照**：[gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py) · [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml)

---

## 第 1 页

> 原文：Gazebo 与 ROS 2 联合仿真简介
> 原文：目前经过多年的发展 Gazebo 与 ROS 2 间已经形成了一套非常完整的仿真规范和流程。在联合仿真中，Gazebo 作为仿真环境的提供者，具有两个功能，既作为命令的执行器，接收和执行来自 ROS 2 的命令，又作为数据的生成器，向 ROS 2 提供仿真环境的各种状态信息。对于联合仿真的总体流程是用 ROS 2 编写机器人程序从 Gazebo 中获得各种传感器数据，然后在分析和处理这些数据后又将执行命令发送回 Gazebo 完成机器人的控制
> 原文：Gazebo 与 ROS 2 间进行联合仿真的关键是两者间的通信
> 原文：Gazebo 和 ROS 2 程序间的通信主要通过多个 ROS 2 的功能包提供，其中 `ros_gz_sim` 和 `ros_gz_bridge` 是两个最主要的功能包。`ros_gz_sim` 功能包主要提供了启动 Gazebo 仿真环境和在 Gazebo 中创建机器人两个功能，而 `ros_gz_bridge` 功能包主要提供了 Gazebo 和 ROS 2 间的通信机制，建立了以话题为主的 Gazebo 到 ROS 2 和 ROS 2 到 Gazebo 间的通信
> 原文：此外，还有 `ros_gz_image`，`ros-jazzy-sdformat-urdf` 等功能包用于 Gazebo 和 ROS 2 的联合仿真。通过以上的 ROS 2 功能包，就能够在 ROS 2 与 Gazebo 之前建立信息和命令的交互，从而能够实现 Gazebo 与 ROS 2 的联合仿真

- **精讲**：
  - 联合仿真的闭环非常直白：**Gazebo（物理世界 + 传感器数据生成器 + 电机执行器） ⇄ `ros_gz_bridge`（翻译官） ⇄ ROS 2 节点（感知/决策/控制）**。
  - **版本差异（Classic vs Ignition vs Harmonic）**：
    - 老版 **Classic Gazebo（Gazebo 11，ROS 2 Humble 早期常用）**：使用 `gazebo_ros`、`libgazebo_ros_*.so` 插件直接把 ROS 2 话题嵌在仿真进程内，无需单独桥接节点。
    - 新版 **Modern Gazebo（Fortress / Harmonic）**：仿真器与 ROS 2 完全解耦，中间必须通过 `ros_gz_sim`（启仿真、Spawn 实体）、`ros_gz_bridge`（通用话题/服务桥接）、`ros_gz_image`（高效图像桥接，支持 `image_transport`）。
  - 小错别字提示：末句“ROS 2 与 Gazebo 之前”应为“之间”。

---

## 第 2 页

> 原文：`ros_gz_sim` 功能包 _ 启动仿真环境
> 原文：在 Gazebo 和 ROS 2 的联合仿真中，ROS 2 的功能包 `ros_gz_sim` 主要提供了启动 Gazebo 仿真环境和向仿真环境添加模型（机器人）两个功能。以上两个功能主要由 `ros_gz_sim` 功能包内相关的 Launch 文件和节点所提供
> 原文：功能包 `ros_gz_sim` 的 Launch 文件有：
> 1. `gz_server.launch.py`：对节点 `gzserver` 进行了封装，用于只启动 Gazebo 的仿真服务器，但不启动 Gazebo GUI，在提高仿真效率时十分有用
> 2. `gz_sim.launch.py`：启动 Gazebo 的仿真服务和 GUI，是 Gazebo 和 ROS 2 联合仿真时最常使用的 Launch 文件
> 3. `gz_spawn_model.launch.py`：向 Gazebo 仿真场景中添加模型，是对 `create` 节点的简单封装
> 4. `ros_gz_sim.launch.py`：将启动 Gazebo Server 的 `gz_server.launch.py` 和 `ros_gz_bridge` 功能包中的 Launch 文件 `ros_gz_bridge.launch.py` 进行了综合，可以同时启动 Gazebo 的仿真服务器和消息的传递，常用于 Gazebo 和 ROS 2 进行后台联合仿真
> 5. `ros_gz_spawn_model.launch.py`：将添加模型的 `gz_spawn_model.launch.py` 和 `ros_gz_bridge` 中的 Launch 文件 `ros_gz_bridge.launch.py` 进行了综合，将创建模型和建立模型话题的通信进行了整合
> 原文：功能包 `ros_gz_sim` 的节点有：
> - `create`：用于向 Gazebo 的仿真环境中添加模型
> - `gzserver`：用于启动 Gazebo 的仿真服务器
> 原文：启动仿真环境

- **精讲**：
  - 本页梳理了 `ros_gz_sim` 的核心资产：**5 个 Launch 文件 + 2 个可执行节点**。
  - 工程里最常用的组合是 `gz_sim.launch.py`（有界面调试）+ `create` 节点（或 `gz_spawn_model.launch.py`），无头服务器/CI 自动化测试则常用 `gz_server.launch.py` 或在 `gz_args` 加 `-s`（如本项目 [gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py#L45-L58) 通过 `headless:=true` 传入 `-r -s`）。
  - **版本差异**：在 Classic Gazebo 里对应的是 `gazebo_ros/launch/gazebo.launch.py` 与 `spawn_entity.py`；在 ROS 2 Humble + Ignition Fortress 的早期版本里可能还会看到 `ros_ign_gazebo`（`ign_gazebo.launch.py`）。

---

## 第 3 页

> 原文：`ros_gz_sim` 功能包中的 Launch 文件 `gz_sim.launch.py` 和 `ros_gz_sim.launch.py` 都提供了启动 Gazebo 仿真的功能。其中 `gz_sim.launch.py` 只有启动仿真环境一个功能，而 `ros_gz_sim.launch.py` 提供了同时启动 Gazebo 服务器和 `ros_gz_bridge` 进行话题中继两个功能。在一般情况下，使用 `gz_sim.launch.py` 进行 Gazebo 仿真环境的启动
> 原文：通过 `gz_sim.launch.py` 启动 Gazebo 仿真有两种用法，一种是通过命令行的方式，另一种是在另一个自定义的 Launch 文件中调用 `gz_sim.launch.py` 文件
> 原文：通过命令行启动
> 原文：`gz_sim.launch.py` 本质上是一个 `ros_gz_sim` 功能包中的 Launch 文件，通过 `gz_args` 参数来设置要启动的 Gazebo 仿真文件 SDF。例如，启动 Gazebo 内置的仿真环境 `diff_drive.sdf`

```bash
ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=diff_drive.sdf
```

> 原文：在自定义的 Launch 文件中调用 `gz_sim.launch.py`
> 原文：通过在自定义的 Launch 文件将 `gz_sim.launch.py` 作为一个功能进行调用，从而构成一个更为复杂的，具有多个功能的新 Launch 文件。下面的代码展示了在自定义中 Launch 文件 `open_world.launch.py` 内调用 `gz_sim.launch.py` 启动 Gazebo 仿真的方法
> 原文：运行

```python
# open_world.launch.py
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
def generate_launch_description():
    gazebo_node = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_sim.launch.py')),
        launch_arguments=[('gz_args', 'diff_drive.sdf -r -v4 ')]
    )
    return LaunchDescription([gazebo_node])
```

```bash
ros2 launch open_world.launch.py
```

- **精讲**：
  - `gz_args` 直接透传给底层 `gz sim`：`-r` 表示启动后**立即运行（Run）**而不是暂停，`-v4` 表示输出最详细日志级别 4（排障利器）。
  - 注意：`ros2 launch open_world.launch.py` 只能在**当前目录**下直接传文件名，正式功能包中需先在 `setup.py`/`CMakeLists.txt` 安装到 `share/<pkg>/launch/`，然后用 `ros2 launch <pkg> <file>` 调用。
  - **工程对照**：[gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py#L45-L58) 正是用同样的 `IncludeLaunchDescription` 方式包含 `ros_gz_sim/launch/gz_sim.launch.py`。

---

## 第 4 页

> 原文：`ros_gz_sim` 功能包 _ 添加模型
> 原文：Gazebo 的仿真环境在启动和运行后，可以动态的向仿真场景中添加模型，其中机器人可以看作是一种特殊的模型。`ros_gz_sim` 功能包提供了添加模型的二种方法，一是通过 `create` 节点，二是通过 Luanch 文件 `gz_spwan_model.launch.py`
> 原文：通过 `create` 节点添加模型
> 原文：`ros_gz_sim` 功能包提供了向 Gazebo 的仿真环境中添加模型的 `create` 节点，并且 `create` 节点提供了丰富的配置参数
> 原文：查看 `create` 节点的使用方法：

```bash
ros2 run ros_gz_sim create -help
# 输出结果
create: Usage: create -world [arg] [-file FILE] [-param PARAM] [-topic TOPIC]
                       [-string STRING] [-name NAME] [-allow_renaming RENAMING] [-x X] 
[-y Y] [-z Z]
                       [-R ROLL] [-P PITCH] [-Y YAW]
```

> 原文：`create` 节点各参数的含义如下：
> - `-world`：世界名称，模型添加到指定名称的世界，类型是字符串，默认值为空字符串
> - `-file`：从指定模型文件中获得模型，类型是表示文件路径的字符串，默认值为空字符串，模型文件的格式既可以是 URDF，也可以是 SDF
> - `-param`：从指定的 ROS 2 参数中获得模型的内容，类型是表示参数名的字符串，默认值为空字符串
> - `-topic`：从指定的 ROS 2 话题获得模型并加载，类型是表示话题名称的字符串，默认值是空字符串。
> - `-string`：加载用字符串表示的模型，类型是字符串，支持 URDF 和 SDF 格式表示的模型，默认值为空字符串。
> - `-name`：重新设置模型的名称，默认值为空字符串，使用模型中设置的模型名称。
> - `-x`：设置模型在仿真场景中的 x 坐标，默认值是 0.0，单位是米。
> - `-y`：设置模型在仿真场景中的 y 坐标，默认值是 0.0，单位是米。
> - `-z`：设置模型在仿真场景中的 z 坐标，默认值是 0.0，单位是米。
> - `-R`：设置模型在仿真场景中旋转的欧拉角 Roll，默认值是 0.0，单位是弧度。
> - `-P`：设置模型在仿真场景中旋转的欧拉角 Pitch，默认值是 0.0，单位是弧度。
> - `-Y`：设置模型在仿真场景中旋转的欧拉角 Yaw，默认值是 0.0，单位是弧度。

- **精讲**：
  - `create` 最常用的模型来源是 `-topic robot_description`（直接读取 `robot_state_publisher` 发布的 URDF/Xacro 描述，避免文件/字符串不一致），本项目 [gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py#L99-L112) 就是用 `-topic robot_description`。
  - **原书拼写勘误**：正文写作 `Luanch 文件 gz_spwan_model.launch.py`，实际文件名是 **`gz_spawn_model.launch.py`**（p.2 与 p.6 中是正确的）。
  - `-R / -P / -Y` 均用**弧度**（例如转 90° 要写 `1.5708`，不要写 `90`！）。

---

## 第 5 页

> 原文：启动一个空的仿真环境
> 原文：通过 `create` 向仿真场景中分别添加 SDF 和 URDF 模型
> 原文：对于上述的操作，可通过 Launch 文件将上述启动仿真环境和加载模型的 `create` 节点命令进行整合，生成一个新的 Launch 文件 `add_model.launch.py`
> 原文：运行上述 Luanch 文件
> 原文：通过 Launch 文件 `gz_spawn_model.launch.py` 添加模型

```bash
ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=empty.sdf
ros2 run ros_gz_sim create -file model.sdf -name car -z 0.3
ros2 run ros_gz_sim create -file robot.urdf -name arm -x 0.7
```

```python
# add_model.launch.py
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node
def generate_launch_description():
    gazebo_node = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_sim.launch.py')),
        launch_arguments=[('gz_args', 'empty.sdf -v4 ')]
    )
    robot_to_gazebo = Node(
        package='ros_gz_sim',
        executable='create',
        arguments=[ '-file', 'model.sdf', 
                   '-z','0.3' ,'-name', 'car']
    )
    robot_to_gazebo2 = Node(
        package='ros_gz_sim',
        executable='create',
        arguments=[ '-file', 'robot.urdf', 
                   '-x','0.7' ,'-name', 'arm']
    )
    return LaunchDescription([
        gazebo_node,
        robot_to_gazebo,
        robot_to_gazebo2
    ])
```

```bash
ros2 launch add_model.launch.py
```

- **精讲**：
  - 本页展示了“分终端手动 Spawn”到“Launch 一键编排”的过渡，注意同时 Spawn 的两个模型一定要错开坐标（`-z 0.3` / `-x 0.7`），防止刚出生就重叠爆炸或飞出场地。
  - 注意：`arguments=['-file', 'model.sdf', ...]` 依赖运行命令时的当前工作目录存在 `model.sdf` 与 `robot.urdf`；正式工程一定要用 `os.path.join(get_package_share_directory(...), ...)` 拼出绝对路径。
  - `-v4` 没加 `-r`，因此 Gazebo 启动后处于**暂停状态**，需要在 GUI 左下角手动点击 Play（第 11 页也提到了这一点）。

---

## 第 6 页

> 原文：`create` 参数与 `gz_spawn_model.launch.py` 参数映射关系：

| `create` 参数 | `gz_spawn_model.launch.py` 参数 | `create` 参数 | `gz_spawn_model.launch.py` 参数 |
| --- | --- | --- | --- |
| `world` | `world` | `x` | `x` |
| `file` | `file` | `y` | `y` |
| `string` | `model_string` | `z` | `z` |
| `topic` | `topic` | `R` | `R` |
| `name` | `entity_name` | `P` | `P` |
| | | `Y` | `Y` |

> 原文：`gz_spawn_model.launch.py` 文件实质是对 `create` 节点的一个简单封装，提供了一组与 `create` 节点相同的参数，但是在参数命名上稍有不同。`gz_spawn_model.launch.py` 与 `create` 节点参数的映射关系
> 原文：在命令行中通过 `gz_spawn_model.launch.py` 向仿真场景中添加模型
> 原文：此外，还可以将 `gz_spawn_model.launch.py` 引入到另一个 Launch 文件中，从而与其它节点配合完成更复杂的启动

```bash
ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=empty.sdf 
ros2 launch ros_gz_sim gz_spawn_model.launch.py entity_name:=car file:=model.sdf z:=0.3
ros2 launch ros_gz_sim gz_spawn_model.launch.py entity_name:=arm file:=robot.urdf x:=0.7
```

```python
# add2_model.launch.py
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node
def generate_launch_description():
    gazebo_node = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_sim.launch.py')),
        launch_arguments=[('gz_args', 'empty.sdf -v4 ')]
    )
    robot_to_gazebo = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_spawn_model.launch.py')),
        launch_arguments=[('world', 'empty'),
                          ('file','model.sdf'),
                          ('name','car'),
                          ('z','0.3')
                         ]
    )
    robot_to_gazebo2 = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_spawn_model.launch.py')),
```

- **精讲**：
  - **课程真实 Bug 警告**：上方表格明确写了 `gz_spawn_model.launch.py` 的模型名参数叫 **`entity_name`**（命令行也正确使用了 `entity_name:=car`），但下方 `add2_model.launch.py` 源码却写成了 **`('name', 'car')`**（第 7 页接续的 `('name', 'arm')` 同错）！照抄会导致重命名参数不生效，应改为 `('entity_name', 'car')` 和 `('entity_name', 'arm')`。
  - 另外 `model_string` 也是重命名参数（对应 `create` 的 `-string`），写 Launch 时很容易混淆。

---

## 第 7 页

> 原文：执行上述 Launch 文件

```python
        launch_arguments=[('world', 'empty'),
                          ('file','robot.urdf'),
                          ('name','arm'),
                          ('x','0.7')
                         ]
    )
    return LaunchDescription([
        gazebo_node,
        robot_to_gazebo,
        robot_to_gazebo2
    ])
```

```bash
ros2 launch add2_model.launch.py
```

> 原文：`ros_gz_bridge` 功能包 _ `bridge_parameter` 节点
> 原文：由于 ROS 2 和 Gazebo 分别定义了自己的通信标准，二者不能直接进行通信，需要一个工具将二者的信息进行转换。`ros_gz_bridge` 功能包就是这样的工具，提供了 Gazebo 与 ROS2 间的通信转换的功能，用于进行二者间信息和命令的传输。简单来说 `ros_gz_bridge` 功能包主要提供了 Gazebo 和 ROS 2 间的话题通信的“桥接”
> 原文：Gazebo 和 ROS 2 间的话题间的通信的桥接主要是通过 `ros_gz_bridge` 功能包中的 `parameter_bridge` 节点完成的。查看 `parameter_bridge` 节点的使用方法

- **精讲**：
  - 本页上半部分是第 6 页 `add2_model.launch.py` 的续代码（注意 `('name', 'arm')` 应修正为 `('entity_name', 'arm')`）。
  - 下半部分引入 `ros_gz_bridge`：**标题写错成 `bridge_parameter`**，但正文与实际可执行文件名是 **`parameter_bridge`**（p.10、p.11 正文中也有同样的口误）。
  - 底层原理：ROS 2 使用 DDS（`rmw_*`），Gazebo Harmonic 使用 `gz-transport`（ZeroMQ + Protobuf），`parameter_bridge` 就是两边各挂一个订阅/发布端做序列化格式翻译。

---

## 第 8 页

> 原文：`parameter_bridge` 节点进行话题桥接时需要提供一个参数，该参数包含三个部分，用于设置桥接的话题、以及该话题在 ROS 2 和 Gazebo 里消息类型
> 原文：桥接话题的消息类型在 ROS 2 和 Gazebo 间的映射关系十分重要，只有正确的设置才能实现话题的桥接
> 原文：ROS 2 和 Gazebo 间的映射关系

```bash
ros2 run ros_gz_bridge parameter_bridge -h
topic@ROS2_type@gz_type
```

| ROS 话题消息类型 | Gazebo 话题消息类型 |
| --- | --- |
| `actuator_msgs/msg/Actuators` | `gz.msgs.Actuators` |
| `builtin_interfaces/msg/Time` | `gz.msgs.Time` |
| `geometry_msgs/msg/Point` | `gz.msgs.Vector3d` |
| `geometry_msgs/msg/Pose` | `gz.msgs.Pose` |
| `geometry_msgs/msg/PoseArray` | `gz.msgs.Pose_V` |
| `geometry_msgs/msg/PoseStamped` | `gz.msgs.Pose` |
| `geometry_msgs/msg/PoseWithCovariance` | `gz.msgs.PoseWithCovariance` |
| `geometry_msgs/msg/PoseWithCovarianceStamped` | `gz.msgs.PoseWithCovariance` |
| `geometry_msgs/msg/Quaternion` | `gz.msgs.Quaternion` |
| `geometry_msgs/msg/Transform` | `gz.msgs.Pose` |
| `geometry_msgs/msg/TransformStamped` | `gz.msgs.Pose` |
| `geometry_msgs/msg/Twist` | `gz.msgs.Twist` |
| `geometry_msgs/msg/TwistStamped` | `gz.msgs.Twist` |
| `geometry_msgs/msg/TwistWithCovariance` | `gz.msgs.TwistWithCovariance` |
| `geometry_msgs/msg/TwistWithCovarianceStamped` | `gz.msgs.TwistWithCovariance` |
| `geometry_msgs/msg/Vector3` | `gz.msgs.Vector3d` |
| `geometry_msgs/msg/Wrench` | `gz.msgs.Wrench` |
| `geometry_msgs/msg/WrenchStamped` | `gz.msgs.Wrench` |
| `gps_msgs/msg/GPSFix` | `gz.msgs.NavSat` |
| `nav_msgs/msg/Odometry` | `gz.msgs.Odometry` |
| `nav_msgs/msg/Odometry` | `gz.msgs.OdometryWithCovariance` |
| `rcl_interfaces/msg/ParameterValue` | `gz.msgs.Any` |
| `ros_gz_interfaces/msg/Altimeter` | `gz.msgs.Altimeter` |
| `ros_gz_interfaces/msg/Contact` | `gz.msgs.Contact` |
| `ros_gz_interfaces/msg/Contacts` | `gz.msgs.Contacts` |

- **精讲**：
  - 记住三个方向符号（见第 11–12 页）：
    - `@`：**双向**（`BIDIRECTIONAL`）
    - `[`：**GZ → ROS**（`GZ_TO_ROS`，如传感器、里程计、时钟）
    - `]`：**ROS → GZ**（`ROS_TO_GZ`，如 `/cmd_vel`）
  - **Jazzy / Humble 注意**：表中同时支持 `geometry_msgs/msg/Twist` 和 `geometry_msgs/msg/TwistStamped` 映射到 `gz.msgs.Twist`。在 **ROS 2 Jazzy 的 Nav2 默认启用 `enable_stamped_cmd_vel: true`** 时，如果桥接配置写成 `Twist` 而 Nav2 发的是 `TwistStamped`，底盘就收不到速度！本项目在 [nav2_jazzy.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_navigation/nav2/nav2_jazzy.yaml#L3-L69) 中统一锁定 `enable_stamped_cmd_vel: false`，确保与 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L15-L19) 和 Humble 真机完全一致。
  - **Ignition Fortress 差异**：老版消息前缀是 `ignition.msgs.*`（虽在部分 Harmonic 版本有兼容别名，但新项目应统一写 `gz.msgs.*`）。

---

## 第 9 页

> 原文：ROS 2 和 Gazebo 间的映射关系（续）

| ROS 话题消息类型 | Gazebo 话题消息类型 |
| --- | --- |
| `ros_gz_interfaces/msg/Dataframe` | `gz.msgs.Dataframe` |
| `ros_gz_interfaces/msg/Entity` | `gz.msgs.Entity` |
| `ros_gz_interfaces/msg/EntityWrench` | `gz.msgs.EntityWrench` |
| `ros_gz_interfaces/msg/Float32Array` | `gz.msgs.Float_V` |
| `ros_gz_interfaces/msg/GuiCamera` | `gz.msgs.GUICamera` |
| `ros_gz_interfaces/msg/JointWrench` | `gz.msgs.JointWrench` |
| `ros_gz_interfaces/msg/Light` | `gz.msgs.Light` |
| `ros_gz_interfaces/msg/ParamVec` | `gz.msgs.Param` |
| `ros_gz_interfaces/msg/ParamVec` | `gz.msgs.Param_V` |
| `ros_gz_interfaces/msg/SensorNoise` | `gz.msgs.SensorNoise` |
| `ros_gz_interfaces/msg/StringVec` | `gz.msgs.StringMsg_V` |
| `ros_gz_interfaces/msg/TrackVisual` | `gz.msgs.TrackVisual` |
| `ros_gz_interfaces/msg/VideoRecord` | `gz.msgs.VideoRecord` |
| `rosgraph_msgs/msg/Clock` | `gz.msgs.Clock` |
| `sensor_msgs/msg/BatteryState` | `gz.msgs.BatteryState` |
| `sensor_msgs/msg/CameraInfo` | `gz.msgs.CameraInfo` |
| `sensor_msgs/msg/FluidPressure` | `gz.msgs.FluidPressure` |
| `sensor_msgs/msg/Image` | `gz.msgs.Image` |
| `sensor_msgs/msg/Imu` | `gz.msgs.IMU` |
| `sensor_msgs/msg/JointState` | `gz.msgs.Model` |
| `sensor_msgs/msg/Joy` | `gz.msgs.Joy` |
| `sensor_msgs/msg/LaserScan` | `gz.msgs.LaserScan` |
| `sensor_msgs/msg/MagneticField` | `gz.msgs.Magnetometer` |
| `sensor_msgs/msg/NavSatFix` | `gz.msgs.NavSat` |
| `sensor_msgs/msg/PointCloud2` | `gz.msgs.PointCloudPacked` |
| `std_msgs/msg/Bool` | `gz.msgs.Boolean` |
| `std_msgs/msg/ColorRGBA` | `gz.msgs.Color` |
| `std_msgs/msg/Empty` | `gz.msgs.Empty` |
| `std_msgs/msg/Float32` | `gz.msgs.Float` |
| `std_msgs/msg/Float64` | `gz.msgs.Double` |
| `std_msgs/msg/Header` | `gz.msgs.Header` |
| `std_msgs/msg/Int32` | `gz.msgs.Int32` |

- **精讲**：
  - 大小写敏感的高频踩坑点（**课程 Bug #4 相关**）：
    - `rosgraph_msgs/msg/Clock`（**大写 `Clock`**，写成小写 `clock` 会静默失败或报错！本项目 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L1-L13) 的注释特别标注修复了重复 `/clock` 与大小写问题）。
    - `sensor_msgs/msg/Imu` 对应 `gz.msgs.IMU`（ROS 驼峰 `Imu`，Gazebo 全大写 `IMU`）。
    - `sensor_msgs/msg/JointState` 对应 `gz.msgs.Model`（最容易直觉猜错成 `JointState`！）。
    - `sensor_msgs/msg/PointCloud2` 对应 `gz.msgs.PointCloudPacked`。

---

## 第 10 页

> 原文：ROS 2 和 Gazebo 间的映射关系（续）

| ROS 话题消息类型 | Gazebo 话题消息类型 |
| --- | --- |
| `std_msgs/msg/String` | `gz.msgs.StringMsg` |
| `std_msgs/msg/UInt32` | `gz.msgs.UInt32` |
| `tf2_msgs/msg/TFMessage` | `gz.msgs.Pose_V` |
| `trajectory_msgs/msg/JointTrajectory` | `gz.msgs.JointTrajectory` |
| `vision_msgs/msg/Detection2D` | `gz.msgs.AnnotatedAxisAligned2DBox` |
| `vision_msgs/msg/Detection2DArray` | `gz.msgs.AnnotatedAxisAligned2DBox_V` |
| `vision_msgs/msg/Detection3D` | `gz.msgs.AnnotatedOriented3DBox` |
| `vision_msgs/msg/Detection3DArray` | `gz.msgs.AnnotatedOriented3DBox_V` |

> 原文：在一个复杂的仿真中，通常需要桥接多个话题，每次只桥接一个话题将十分繁琐，`bridge_parameter` 节点提供了通过 YAML 配置文件一次性桥接多个话题的功能。只需要将桥接的所有话题的配置写入到 YAML 配置文件中，随后在运行 `bridge_parameter` 节点时设置 `config_file` 参数即可
> 原文：加载 YAML 文件启动多个话题桥接的命令：
> 原文：其中 `config.yaml` 就为配置文件，其内定义了话题桥接的配置信息。
> 原文：以下为 `config.yaml` 配置文件示例，内容如下：

```bash
ros2 run ros_gz_bridge parameter_bridge --ros-args -p config_file:=config.yaml
```

```yaml
# 将 Gazebo 的话题名和 ROS 2 话题名设置为相同
- topic_name: "chatter"
  ros_type_name: "std_msgs/msg/String"
  gz_type_name: "gz.msgs.StringMsg"
 
# 只设置 ROS 2 话题名，并应用到 Gazebo
- ros_topic_name: "chatter_ros"
  ros_type_name: "std_msgs/msg/String"
  gz_type_name: "gz.msgs.StringMsg"
# 只设置 Gazebo 的话题名，并应用于 ROS 2
- gz_topic_name: "chatter_gz"
  ros_type_name: "std_msgs/msg/String"
  gz_type_name: "gz.msgs.StringMsg"
# 分别设置 ROS 2 话题名和 Gazebo 话题名
- ros_topic_name: "chatter_both_ros"
  gz_topic_name: "chatter_both_gz"
  ros_type_name: "std_msgs/msg/String"
  gz_type_name: "gz.msgs.StringMsg"
# 一个话题的全部配置
- ros_topic_name: "ros_chatter"
  gz_topic_name: "gz_chatter"
  ros_type_name: "std_msgs/msg/String"
  gz_type_name: "gz.msgs.StringMsg"
  subscriber_queue: 5 # Default 10
  publisher_queue: 6 # Default 10
  lazy: true # Default "false"
  direction: BIDIRECTIONAL # Default "BIDIRECTIONAL" - Bridge both directions
    # "GZ_TO_ROS" - Bridge Gz topic to ROS
```

- **精讲**：
  - 注意：`std_msgs/msg/String` ↔ `gz.msgs.StringMsg`，`tf2_msgs/msg/TFMessage` ↔ `gz.msgs.Pose_V`（带 `_V` 表示 Vector 列表）。
  - 强烈推荐在 YAML 中显式写出 `ros_topic_name`、`gz_topic_name` 和 `direction`（如第 11 页末尾接续了 `# "ROS_TO_GZ"` 注释），避免默认双向桥接引发回环或不必要的带宽浪费。
  - `lazy: true` 表示只有另一侧存在订阅者时才真正转发消息，能降低大型仿真（尤其是点云/相机）的 CPU 占用，但对于 `/clock`、`/tf` 等基础话题一般保持 `false`。
  - 正文口误再次写作 `bridge_parameter`，实际可执行名是 `parameter_bridge`。

---

## 第 11 页

> 原文：案例：桥接单个话题
> 原文：本案例将介绍使用 `bridge_parameter` 节点进行 Gazebo 和 ROS 2 间单个话题的桥接方法。以下将实现 ROS 2 发布速度控制话题实现 Gazebo 中车辆的控制，实现 Gazebo 中车辆的里程记话题发布到 ROS 2，以及实现 Gazebo 中的图像话题发布 ROS 2 三个例子
> 原文：首先，启动上一节中添加了模型的仿真环境：
> 原文：在上述命令执行后，打开 Gazebo 仿真环境，然后点击 Gazebo 中的启动仿真按钮，启动仿真
> 原文：其次，建立 ROS 2 速度控制话题 `/cmd_vel` 到 Gazebo 车辆控制话题的桥接：
> 原文：在上述命令中，通过设置 `parameter_bridge` 节点的参数，建立了将 ROS 2 中表示速度控制话题的 `/cmd_vel` 桥接到 Gazebo 中车辆的 `Diff_Drive` 差速控制器的话题

```yaml
    # "ROS_TO_GZ" - Bridge ROS topic to Gz
```

```bash
ros2 launch add_model.launch.py
ros2 run ros_gz_bridge parameter_bridge /cmd_vel@geometry_msgs/msg/Twist]gz.msgs.Twist
```

- **精讲**：
  - 第一行 YAML 注释是第 10 页 `config.yaml` 的溢出尾行。
  - **口诀助记**：想象左边是 ROS 2、右边是 Gazebo：
    - `]` 像箭头指向右边 → **ROS → GZ**（发指令 `/cmd_vel`）
    - `[` 像箭头指向左边 → **GZ → ROS**（收里程计 `/model/car/odometry`、图像 `/camera`）
    - `@` 双向同步（默认，少用）。
  - 注意小车模型名若改过，Gazebo 里 `DiffDrive` 默认监听的话题可能是 `/cmd_vel` 或 `/model/<name>/cmd_vel`，排障时先用 `gz topic -l` 看真实话题名！

---

## 第 12 页

> 原文：随后在一个新的终端里向话题 `/cmd_vel` 发布控制速度的命令
> 原文：命令行运行后 ROS 2 会不断的向话题 `/cmd_vel` 发布线速度为 1.0，角速度为 0.3 的控制信息，仿真环境中的车辆开始运动
> 原文：再次，将 Gazebo 中车辆的里程计话题桥接到 ROS 2 中并在 RViz 中显示接收到的里程计信息
> 原文：随后打开 Rviz，添加一个里程计 Odometry 的数据可视化功能，将话题名设置为 `/model/car/odometry`，然后设置 Fixed Frame 参数为 `car/odom`，随后即可在 RViz 中看到车辆实时的里程计数据
> 原文：最后，将 Gazebo 中相机的图像桥接到 ROS 2 中
> 原文：上述命令运行后，将 Gazebo 中的发布图像的 `/camera` 话题桥接到 ROS 2 中，随后在 Rviz 中添加 Image 的可视化，并设置话题为 `/camera` 后，即可在显示图像的 Image 窗体中显示图像
> 原文：案例：桥接多个话题

```bash
ros2 topic pub /cmd_vel geometry_msgs/msg/Twist "{linear: {x: 0.3, y: 0.0, z: 0.0}, angular: {x: 0.0, y: 0.0, z: 0.3}}"
ros2 run ros_gz_bridge parameter_bridge /model/car/odometry@nav_msgs/msg/Odometry[gz.msgs.Odometry
ros2 run ros_gz_bridge parameter_bridge /camera@sensor_msgs/msg/Image[gz.msgs.Image
```

- **精讲**：
  - **原文图文不一致提示**：正文写“线速度为 **1.0**，角速度为 0.3”，但下方实际命令发布的是 `linear: {x: 0.3, ...}, angular: {z: 0.3}`（0.3 m/s 更安全，转弯半径约 1 m）。
  - 注意：`ros2 topic pub` 不加 `--once` / `-1` 时默认以 1 Hz 持续发布，适合测试仿真车持续运动；停止时按 `Ctrl+C` 并建议补发一次零速（`0.0`）。
  - 桥接图像时如果带宽较大或要接 OpenCV/视觉压缩流，第 19 页展示了专用 `ros_gz_image` 的 `image_bridge` 节点。
  - 若 RViz2 显示 `Fixed Frame [car/odom] does not exist`，说明还没桥接 `/tf` 或模型里程计 `frame_id` 命名不带 `car/` 前缀。

---

## 第 13 页

> 原文：对于一个真实的仿真通常需要桥接多个话题，此时就需要使用 YAML 文件存储所有需要桥接话题的配置信息，然后通过 ROS 2 参数 `config_file` 设置 YAML 文件，由 `parameter_bridge` 运行时从 YAML 文件中加载和桥接相应的话题。与命令行进行话题的桥接时不能更改话题名称相比，使用 YAML 文件可以完成更改话题名称，以及设置更多的配置项信息
> 原文：编辑进行话题桥接的 YAML 文件。创建一个名为 `car_bridge.yaml` 的文件
> 原文：第一种方法，通过命令行的方式桥接以上 YAML 配置
> 原文：启动上一节中添加了模型的仿真环境
> 原文：启动 `parameter_bridge` 节点并加载话题桥接配置文件 `car_bridge.yaml`
> 原文：随后在一个新的终端里向话题 `/cmd_vel` 发布控制速度的命令
> 原文：第二种方法，将方法一中的 `parameter_bridge` 节点启动也添加到 Launch 文件中，使用一个 Launch 文件完成仿真环境，加载模型和话题桥接三个功能。创建一个名为 `add_model_and_bridge.launch.py` 的文件

```yaml
# 将 ROS 2 发布的 cmd_vel 话题桥接到Ｇazebo 车辆
- ros_topic_name: "/cmd_vel"
  gz_topic_name: "/cmd_vel"
  ros_type_name: "geometry_msgs/msg/Twist"
  gz_type_name: "gz.msgs.Twist"
  direction: "ROS_TO_GZ" 
 
# 将 Gazebo 发布的里程计话题桥接到 ROS 2，话题名重命名为 odom
- ros_topic_name: "/odom"
  gz_topic_name: "/model/car/odometry"
  ros_type_name: "nav_msgs/msg/Odometry"
  gz_type_name: "gz.msgs.Odometry"
  direction: "GZ_TO_ROS" 
 
# 将 Gazebo 发布的 camera 话题桥接到 ROS 2
- ros_topic_name: "/camera"
  gz_topic_name: "/camera"
  ros_type_name: "sensor_msgs/msg/Image"
  gz_type_name: "gz.msgs.Image"
  direction: "GZ_TO_ROS"
```

```bash
ros2 launch add_model.launch.py
ros2 run ros_gz_bridge parameter_bridge --ros-args -p config_file:=car_bridge.yaml
ros2 topic pub /cmd_vel geometry_msgs/msg/Twist "{linear: {x: 0.3, y: 0.0, z: 0.0}, angular: {x: 0.0, y: 0.0, z: 0.3}}"
```

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
```

- **精讲**：
  - 使用 YAML 的最大工程优势是**重命名话题**：例如把 Gazebo 侧冗长的 `/model/car/odometry` 映射为 ROS 2 生态标准名 `/odom`，Nav2 与 SLAM 无需到处改名。
  - **实战对比（课程 Bug #4）**：课程后续或示例 YAML 曾出现重复 `/clock`、小写 `clock`、缺失 `/imu` 桥接以及写死 `/world/empty/` 前缀等问题；本项目 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L1-L61) 用 `${ROBOT_NAME}` 模板 + `gazebo.launch.py` 运行时渲染彻底消除了这些坑，并补齐了 `/clock`（大写 `Clock`）、`/imu`、`/scan`、`/camera/image_raw`、`/camera/camera_info`、`/joint_states`、`/tf`。

---

## 第 14 页

> 原文：启动 Launch 文件
> 原文：RViz 可视化 SDF 模型

```python
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node
def generate_launch_description():
    gazebo_node = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_sim.launch.py')),
        launch_arguments=[('gz_args', 'empty.sdf -r -v4 ')]
    )
    robot_to_gazebo = Node(
        package='ros_gz_sim',
        executable='create',
        arguments=[ '-file', 'model.sdf', 
                   '-z','0.3' ,'-name', 'car']
    )
    robot_to_gazebo2 = Node(
        package='ros_gz_sim',
        executable='create',
        arguments=[ '-file', 'robot.urdf', 
                   '-x','0.7' ,'-name', 'arm']
    )
    car_bridge_node = Node(
        package='ros_gz_bridge',
        executable='parameter_bridge',
        parameters=[{"config_file" :"car_bridge.yaml"},]
    )
    return LaunchDescription([
        gazebo_node,
        robot_to_gazebo,
        robot_to_gazebo2,
        car_bridge_node
    ])
```

```bash
ros2 launch add_model_and_bridge.launch.py
```

- **精讲**：
  - 注意这里 `gz_args` 加上了 `-r`，启动即开始物理仿真，不用再手动点 Play。
  - 在 `car_bridge_node` 中传递 `parameters=[{"config_file": "car_bridge.yaml"}]` 同样依赖启动时的当前目录；在正式包里必须用 `os.path.join(get_package_share_directory(...), 'config', 'car_bridge.yaml')`。
  - 另外本 Launch 尚未桥接 `/clock` 和设置 `use_sim_time: True`，在只发 `/cmd_vel` 的小测试里无妨，但接 TF2 / RViz2 / Nav2 时必须桥接 `/clock` 并开启仿真时间（见第 16 页）。

---

## 第 15 页

> 原文：在进行机器人的联合仿真时，机器人模型通常使用 ROS 2 的 URDF 格式，从而在 RViz 中进行显示。在 ROS 2 Jazzy 中提供了功能包 `ros-jazzy-sdformat-urdf`，其内部将 SDF 格式的机器人转化为 URDF 格式，从而使得在 ROS 2 开发上支持原生的 SDF 格式的机器人，将 SDF 格式的机器人在 RViz 中进行可视化
> 原文：RViz 中可视化 SDF 模型（机器人）主要包括以下几个步骤：
> 原文：第一步：安装功能包 `ros-jazzy-sdformat-urdf`
> 原文：第二步：在 Launch 文件中使用 `robot_state_publisher` 功能包发布模型

```bash
sudo apt install ros-jazzy-sdformat-urdf -y
```

```python
# add_and_vis_model.launch.py
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node
def generate_launch_description():
    gazebo_node = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch',
            'gz_sim.launch.py')),
        launch_arguments=[('gz_args', 'empty.sdf -v4 ')]
    )
```

- **精讲**：
  - 以前 RViz2 只认 URDF，SDF 模型想在 RViz2 显示只能再维护一份 URDF（极易不同步）。`sdformat_urdf` 插件让 `robot_state_publisher` 可以**直接解析 SDF 字符串**发布 `/robot_description` 和静态 TF！
  - **版本差异（Humble vs Jazzy）**：Humble 下对应包名为 `ros-humble-sdformat-urdf`（同样存在，但不如 Jazzy 成熟）；更稳妥且跨真机/仿真的工业做法是**主模型用 Xacro/URDF**（如本项目 `patrol_description/urdf/patrol_bot.urdf.xacro`），仿真时通过 `mode:=sim` 注入 Gazebo `<gazebo>` 标签，真机用 `mode:=real`，一份模型通吃 RViz2 / Gazebo / 真机。

---

## 第 16 页

> 原文：第三步：配置模型的坐标信息 `/tf` 话题和关节状态 `/joint_state` 话题的桥接，并在 Launch 文件中使用 `ros_gz_bridge` 进行桥接

```python
    robot_to_gazebo = Node(
        package='ros_gz_sim',
        executable='create',
        arguments=[ '-file', 'model.sdf', 
                   '-z','0.3' ,'-name', 'car']
    )
    robot_to_gazebo2 = Node(
        package='ros_gz_sim',
        executable='create',
        arguments=[ '-file', 'robot.urdf', 
                   '-x','0.7' ,'-name', 'arm']
    )
    car_bridge_node = Node(
        package='ros_gz_bridge',
        executable='parameter_bridge',
        parameters=[{"config_file" :"vis_bridge.yaml"},]
    )
    robot_desc=open('model.sdf').read()
    robot_desc_node=Node(
        package='robot_state_publisher',
        executable='robot_state_publisher',
        name='robot_state_publisher',
        output='both',
        parameters=[
            {'use_sim_time': True},
            {'robot_description': robot_desc},
        ]  )
    return LaunchDescription([
        gazebo_node,
        robot_to_gazebo,
        robot_to_gazebo2,
        car_bridge_node,
        robot_desc_node
    ])
```

- **精讲**：
  - 注意小字细节：正文写 `/joint_state`（单数），但 ROS 2 标准话题名和第 17 页 `vis_bridge.yaml` 中实际使用的是 **`/joint_states`（复数）**！
  - `robot_desc_node` 设置了 `'use_sim_time': True`，但注意 `vis_bridge.yaml`（见下页）里**没有桥接 `/clock`**！在真实仿真中若开启 `use_sim_time: True` 却不桥接 `/clock`，TF 时间戳会一直卡在 0 秒，导致 RViz2 / Nav2 报 TF extrapolation/timeout 错误（参考 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L9-L13)）。
  - 另外 `open('model.sdf').read()` 没用 `with` 关闭文件句柄，正式代码建议用 `with open(...) as f:`。

---

## 第 17 页

> 原文：第四步：运行 Launch 文件 `add_and_vis_model.launch.py`，然后打开 RViz。在 RViz 中添加 RobotModel 可视化功能，选择话题为 `/robot_description`，并设置 Fixed Frame 为 `body`。RViz 可视化 SDF 模型的效果
> 原文：温馨提示
> 原文：目前 `ros-jazzy-sdformat-urdf` 功能包在将 SDF 转化为 URDF 时，模型的关节只支持基本的几何体，如圆柱、长方体等类型，以及 STL 格式或 DAE 格式的三维格网。对于其他类型的三维数据并不支持，在 RViz 中可视化 SDF 模型时需要注意。
> 原文：视觉巡线移动轮式机器人

```yaml
# vis_bridge.yaml
- ros_topic_name: "/tf"
  gz_topic_name: "/tf"
  ros_type_name: "tf2_msgs/msg/TFMessage"
  gz_type_name: "gz.msgs.Pose_V"
  direction: GZ_TO_ROS  
- ros_topic_name: "/joint_states"
  gz_topic_name: "/joint_states"
  ros_type_name: "sensor_msgs/msg/JointState"
  gz_type_name: "gz.msgs.Model"
  direction: GZ_TO_ROS
```

- **精讲**：
  - `vis_bridge.yaml` 假设 SDF 模型插件已把 TF 和关节状态显式发布到 `/tf` 和 `/joint_states`；如果用的是 Gazebo 默认命名空间（`/model/<robot>/tf`、`/model/<robot>/joint_state`），则需像 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L27-L37) 一样写完整的 `gz_topic_name`。
  - `Fixed Frame` 设成 `body` 是因为本例 `model.sdf` 里的根 Link 叫 `body`（第 2 章模板）；如果你用自己的机器人（如 `patrol_bot`），则应设为 `base_footprint`、`odom` 或 `map`。
  - 记住 `sdformat_urdf` 的几何限制：**基本几何体（box/cylinder/sphere）+ STL/DAE 网格**，不要用 SDF 专有复杂几何类型指望 RViz2 原样渲染。

---

## 第 18 页

> 原文：以下将以一个视觉巡线移动轮式机器人的例子来介绍 Gazebo 和 ROS 2 进行联合仿真的完整过程和详细步骤。本案例的任务是使一台具有图像采集功能的差速车辆，其相机采集地面图像，然后识别图像中的引导线，最后根据识别结果控制车辆在仿真场景中沿着引导线移动
> 原文：要完成该任务，首先要创建一个功能包，其次制作包含地面和车辆的仿真场景，再次创建 Launch 文件启动仿真环境，以及进行速度控制话题和图像话题的桥接，最后，编辑和添加车辆控制节点控制车辆进行巡线
> 原文：创建功能包
> 原文：在上述命令中创建了一个名为 `trackroad` 的 Python 功能包，此外，还创建了一个用于实现巡线功能的 `trackroad` 节点
> 原文：创建一个包含地面和车辆的仿真场景
> 原文：仿真场景在建模时先利用 Gazebo 的 SDF 分别进行地面的建模和车辆的建模，然后再将地面和车辆加载到仿真场景中进行调整和测试车辆的控制和图像采集功能，最后利用 Gazebo 导出整个仿真场景为名称 `raceworldallinone.sdf` 的 SDF 文件

```bash
ros2 pkg create --build-type ament_python --node-name trackroad --license MIT trackroad
```

- **精讲**：
  - 这是一个非常经典的 **“感知 → 决策 → 控制”** 端到端闭环小项目：
    1. 建包 `trackroad`（`ament_python`）
    2. 准备带纹理赛道的 `raceworldallinone.sdf`
    3. `parameter_bridge` 桥接 `/cmd_vel` + `ros_gz_image` 桥接 `/camera`
    4. `trackroad.py` 用 NumPy 找蓝线质心并发布速度指令
  - 注意 `ros2 pkg create` 会自动在 `setup.py` 的 `entry_points['console_scripts']` 注册 `trackroad = trackroad.trackroad:main`。

---

## 第 19 页

> 原文：添加仿真场景到功能包
> 原文：首先，在功能包 `trackroad` 内创建一个名为 `models` 的文件夹，将仿真场景 SDF 文件和地面贴图放置在该文件夹内；其次，编辑功能包的 `setup.py` 文件，在文件头导入 `glob` 函数
> 原文：此外，将 `models` 文件夹中的文件添加到功能包 `trackroad`，方法是向 `data_files` 变量添加 `models` 文件夹
> 原文：创建 Launch 文件启动仿真环境
> 原文：在功能包 `trackroad` 内创建一个名为 `launch` 的文件夹，在该文件夹内创建名为 `trackroad.launch.py` 的 Launch 文件

```python
from glob import glob
('share/' + package_name + '/models', glob('models/*.*'))
```

```python
import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node
packagepath = get_package_share_directory('trackroad')  
worldsdf=packagepath+'/models/raceworldallinone.sdf'
def generate_launch_description():
    gazebo_node = IncludeLaunchDescription(
        PythonLaunchDescriptionSource([os.path.join(
            get_package_share_directory('ros_gz_sim'), 'launch'),
                                       '/gz_sim.launch.py']),
        launch_arguments=[('gz_args',worldsdf + ' -r')]
    )
    bridge_node=Node(
        package='ros_gz_bridge',
        executable='parameter_bridge',
        parameters=[ {'config_file':packagepath+'/config/track_bridge.yaml'},],
    )
    image_bridge_node=Node(
        package='ros_gz_image',
        executable='image_bridge',
        arguments=['/camera']
    )
    track_node =Node(
        package='trackroad',
        executable='trackroad',
    )
    rviz_node =Node(
        package='rviz2',
```

- **精讲**：
  - 重点掌握 Python 功能包安装资源文件的套路：`('share/' + package_name + '/<子目录>', glob('<子目录>/*.*'))`。**漏改 `setup.py` 的 `data_files` 是新手最常遇到的 `FileNotFoundError` 原因！**
  - 注意 `glob('models/*.*')` **不会匹配子目录**（如果贴图在 `models/textures/` 下），若存在子目录要单独加规则。
  - `image_bridge_node` 使用了 `ros_gz_image` 包而非 `parameter_bridge`，它除了转发 `sensor_msgs/msg/Image`，还能自动配合 `image_transport` 发布压缩图像（`compressed`），性能更优于通用桥接。

---

## 第 20 页

> 原文：编辑 `setup.py` 文件
> 原文：进行车辆速度话题和图像话题的桥接
> 原文：首先，在功能包 `trackroad` 内创建一个名为 `config` 的文件夹，在该文件夹内创建一个名为 `track_bridge.yaml` 的文件
> 原文：编辑 `setup.py` 文件
> 原文：编辑 Launch 文件

```python
        executable='rviz2',
        arguments=[ '-d', packagepath+'/config/rviz.rviz', ]
    )
    return LaunchDescription([
        gazebo_node,
        bridge_node,
        image_bridge_node,
        track_node,
        rviz_node
    ])
```

```python
('share/' + package_name + '/launch', glob('launch/*.*')),
```

```yaml
# 进行速度控制话题的桥接
- ros_topic_name: "/cmd_vel"
  gz_topic_name: "/cmd_vel"
  ros_type_name: "geometry_msgs/msg/Twist"
  gz_type_name: "gz.msgs.Twist"
  lazy: false
  direction: "ROS_TO_GZ"  # Default "BIDIRECTIONAL" - Bridge both directions
                            # "GZ_TO_ROS" - Bridge Ignition topic to ROS
                            # "ROS_TO_GZ" - Bridge ROS topic to Ignition
```

```python
('share/' + package_name + '/config', glob('config/*.*')),
```

- **精讲**：
  - `track_bridge.yaml` 的注释仍残留老名字 `"Ignition"`（Gazebo 在 Harmonic 之前叫 Ignition Gazebo），但配置本身使用的是新版 `gz.msgs.Twist` 与 `ROS_TO_GZ`，说明这是课程从 Ignition 迁移到 Harmonic 时的遗留注释。
  - `setup.py` 里一共要补齐 **3 条** `data_files`：`models`、`launch`、`config`（每条末尾注意逗号）。
  - 注意 `trackroad.launch.py` 里 `rviz_node` 加载了 `packagepath+'/config/rviz.rviz'`，别忘了该文件也必须在 `config/` 目录里。

---

## 第 21 页

> 原文：编写车辆视觉巡线控制节点
> 原文：添加到 Launch 文件中。首先，编辑节点 `trackroad.py` 文件，实现图像的接收，分析，识别蓝色引导线的位置，并根据蓝色线的位置发出车辆速度的控制指令，使得车辆沿引导线前进

```python
bridge_node=Node(
    package='ros_gz_bridge',
    executable='parameter_bridge',
    parameters=[ {'config_file':packagepath+'/config/track_bridge.yaml'},],
)
image_bridge_node=Node(
    package='ros_gz_image',
    executable='image_bridge',
    arguments=['/camera']
)
```

```python
import numpy as np
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist
from sensor_msgs.msg import Image as RosImg
class TrackRoad(Node):
    def __init__(self):
        super().__init__('track_node')
        self.speed = Twist()
        self.cmd_publisher = self.create_publisher(Twist, '/cmd_vel', 10) 
        self.camera_subscription = self.create_subscription(RosImg, '/camera', 
self.image_cb, 10)        
    def control(self, imgarr):
        # 根据检测的轨迹结果，计算车辆的线速度和角速度
        roadpos = self.detectroad(imgarr)  
        dist = 160 - roadpos
        dr = np.sign(dist)
        absdist = abs(dist)
        
        if absdist < 10:
            lspeed, rspeed = 1.0, 0
        elif absdist < 20:
            lspeed, rspeed = 1.0, 0.1 * dr
        elif absdist < 30:
            lspeed, rspeed = 0.8, 0.2 * dr
        else:
            lspeed, rspeed = 0.5, 0.5 * dr
        self.set_speed(float(lspeed), float(rspeed))
    def image_cb(self, msg):
        # 图像接收回调函数，每接收一幅图像进行一次控制
        height = msg.height
        width = msg.width
        data = np.frombuffer(msg.data, dtype=np.uint8)
        data = data.reshape((height, width, 3))
```

- **精讲**：
  - **课程真实问题 / 硬编码风险清单（务必留意）**：
    1. **图像中心硬编码 `dist = 160 - roadpos`**：假设相机分辨率**永远是 320 px 宽**（`320 / 2 = 160`）！如果把相机改成 640×480 或换到 OriginBot 实物相机（640×480 / 1280×720），小车会死命往左侧打转！工程修复应改为 `center = imgarr.shape[1] / 2`（即 `width / 2 - roadpos`）。
    2. **硬假设 `rgb8` 三通道**：`data.reshape((height, width, 3))` 未检查 `msg.encoding`；若收到 `bgr8`（OpenCV 默认）或 `rgba8`（4 通道），要么直接崩溃，要么把红色通道误认成蓝色！
    3. **分段 bangs-bangs（阶跃）控制**：`<10 / <20 / <30 / else` 容易在边界处抖动（振荡），实际工程里通常改用平滑的 **P / PID 控制器**（如 `angular.z = Kp * dist`）。
    4. **使用无时间戳 `Twist`**：在 Jazzy 上直接接 Harmonic `diff_drive` 没问题；但如果接入 Nav2 Jazzy，要留意 `enable_stamped_cmd_vel` 是否统一。
  - 注意这里 `image_cb` 符号约定：`roadpos < 160`（蓝线偏左）→ `dist > 0` → `dr = +1` → `angular.z > 0`（左转，符合 ROS 右手定则 +Z 逆时针为正）。

---

## 第 22 页

> 原文：编辑 Launch 文件
> 原文：将车辆控制节点添加到 `trackroad.launch.py` 文件
> 原文：编译和运行功能包
> 原文：上述 Launch 文件在启动后会运行整个仿真，Gazebo 中的小车就沿着线路在场景中进行移动

```python
        self.control(data)
    def set_speed(self, linear_x, angular_z):
        # 发布车辆速度控制话题
        self.speed.linear.x = linear_x
        self.speed.angular.z = angular_z
        self.cmd_publisher.publish(self.speed)
    def detectroad(self, imgarr):
        # 检测图像中蓝线的 x 坐标
        r = imgarr.argmax(axis=2)  
        r = r == 2
        r = r.sum(axis=0)
        r = np.convolve(r, np.ones(11), 'same')
        return r.argmax()  
    
def main():
    rclpy.init()
    node = TrackRoad()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()
if __name__ == '__main__':
    main()
```

```python
track_node =Node(
    package='trackroad',
    executable='trackroad',
)
```

```bash
colcon build --symlink-install
source install/setup.bash
ros2 launch trackroad trackroad.launch.py
```

- **精讲**：
  - 读懂 `detectroad(self, imgarr)` 这 5 行 NumPy 技巧：
    1. `r = imgarr.argmax(axis=2)`：对每个像素取 R(0)/G(1)/B(2) 中最大值所在的通道索引。
    2. `r = r == 2`：生成布尔掩码（蓝色分量最大的像素为 `True`）。**局限**：没有阈值约束，只要 B 比 R、G 大 1（比如带蓝调的灰色地面/天空）也会被判成“蓝线”；且全画面无蓝线时 `r.argmax()` 返回 **`0`**（最左边缘），导致小车立刻猛左转！
    3. `r = r.sum(axis=0)`：沿竖直方向（行）求和，得到每一列有多少蓝色像素。
    4. `np.convolve(r, np.ones(11), 'same')`：用宽度 11 的滑动窗平滑列直方图，抑制单像素噪声。
    5. `r.argmax()`：返回平滑后蓝线能量最集中的列坐标 `x`。
  - **实战对比**：`patrol_vision` 中如果做颜色/车道/二维码识别，通常会加 HSV 阈值过滤、ROI（只看图像下半部地面）以及 `try / except KeyboardInterrupt` 优雅退出（原文 `main()` 未捕获 `KeyboardInterrupt`，按 `Ctrl+C` 时会打印长串 traceback）。
  - `colcon build --symlink-install` 在 Python 包开发时极为方便：修改 `.py` / `.launch.py` / `.yaml` 后无需重编（但**新增文件**或改动 `setup.py` 后仍需重跑一次）。

---

## 本篇速查表

| 主题 | 核心命令 / 配置 / 知识点 | 高频避坑 |
| --- | --- | --- |
| 启动 Gazebo | `ros2 launch ros_gz_sim gz_sim.launch.py gz_args:="<world.sdf> -r -v4"` | 不加 `-r` 会暂停；无头模式加 `-s` |
| Spawn 模型 | `ros2 run ros_gz_sim create -topic robot_description -name car -z 0.3` | 欧拉角 `-R/-P/-Y` 为弧度；`gz_spawn_model.launch.py` 参数名是 **`entity_name`** 而非 `name`（p.6 源码 Bug） |
| 话题桥接符号 | `topic@ROS@GZ`（双向）/ `topic@ROS[GZ`（GZ→ROS）/ `topic@ROS]GZ`（ROS→GZ） | `Clock` 大写、`IMU` 大写、`JointState` ↔ `gz.msgs.Model`、`TFMessage` ↔ `gz.msgs.Pose_V` |
| YAML 批量桥接 | `ros2 run ros_gz_bridge parameter_bridge --ros-args -p config_file:=<abs.yaml>` | 生产环境使用绝对路径与显式 `direction`；参考 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml) |
| 图像专用桥接 | `ros2 run ros_gz_image image_bridge /camera` | 性能优于通用桥接，配合 `image_transport` |
| RViz2 直读 SDF | `sudo apt install ros-jazzy-sdformat-urdf` + `robot_state_publisher` | 仅支持基本几何体与 STL/DAE；开启 `use_sim_time: True` 必须同时桥接 `/clock` |
| Jazzy vs Humble | `ros_gz_*` + `gz.msgs.*`（Harmonic）；`enable_stamped_cmd_vel` 默认值变化 | Nav2 Jazzy 若接 `Twist` 桥接须设 `enable_stamped_cmd_vel: false` |
| `trackroad.py` 风险 | `dist = 160 - roadpos`（硬编码 320px 宽）、`argmax(axis=2)==2`（无阈值/无 ROI） | 换分辨率必先改为 `width / 2 - roadpos`，并校验 `msg.encoding` |

[返回总索引](../00_PDF逐句精读总索引.md)
