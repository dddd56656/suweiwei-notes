# 11_命令行工具_ros2_node_精读

> **对应源 PDF**：`3 ROS2通信机制/11. 通信机制命令行工具_ros2 node/文档/index.pdf`（共 10 页，提取文本 4,295 字符；无低文本页）
> **原始提取文本**：[index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3%20ROS2通信机制/11.%20通信机制命令行工具_ros2%20node/文档/index.txt)
> **对应课程源码**：无独立源码 ZIP（直接用系统自带 `turtlesim` 演示）
> **版本基线**：第 3 章示例基于 **ROS 2 Jazzy**（p.9 出现 `ros-jazzy-rqt*`；Humble 用户把 `jazzy` 替换为 `humble` 即可）。

---

## 第 1 页：总览与 `ros2 node`

> 原文：
> 通信机制命令行工具 _ros2 node
>
> 在 ROS2 中，通信机制相关的工具有两种类型，分别是命令行工具和图形化工具（ rqt ），前者是一系列终端命令的集合，后者则是 ROS2 基于 QT 框架，针对机器人开发的一系列可视化工具的集合

- **精讲**：学完写代码后，排障全靠调试工具！**命令行（CLI）**适合 SSH 远程连上无界面的机器人主板（如 RDK X5）快速查状态；**图形化（`rqt`）**适合在有桌面的电脑上直观拖拉看拓扑图、画曲线。

> 原文：
> 命令工具
> ROS2 中常用的命令如下：
> ros2 node：节点相关命令行工具
> ros2 interface：接口 (msg、srv、action) 消息相关的命令行工具
> ros2 topic：话题通信相关的命令行工具
> ros2 service：服务通信相关的命令行工具
> ros2 action：动作通信相关的命令行工具
> ros2 param：参数服务相关的命令行工具
> 可以通过命令 -h 或 命令 --help 的方式查看命令帮助文档
> 查看命令之前先启动小乌龟案例

- **精讲**：记住 **`-h` / `--help` 是最好的老师**，例如忘了参数顺序直接敲 `ros2 topic pub -h`。这 6 个命令正好与第 3 章通信机制一一对应，堪称 ROS 2 排障"六件套"。

> 原文：
> ros2 node
> 1. info 输出节点信息
> 2. list 输出运行中的节点的列表

```bash
ros2 run turtlesim turtlesim_node
ros2 run turtlesim turtle_teleop_key
```

- **精讲**：开两个终端分别跑小乌龟和键盘控制节点，作为后面 9 页全部命令的"活体实验对象"。

---

## 第 2 页：`ros2 interface` 介绍 与 `ros2 node` 实操

> 原文：
> 通信机制命令行工具 _ros2 interface
>
> ros2 interface 的基本使用语法如下：
> 1. list 输出所有可用的接口消息
> 2. package 输出指定功能包下的接口消息
> 3. packages 输出包含接口消息的功能包
> 4. proto 输出接口消息原型
> 5. show 输出接口消息定义格式

```bash
# 输出运行中的节点的列表
ros2 node list
# 输出节点信息
ros2 node info /turtlesim
```

- **精讲**：
  - **排版提示**：PDF 上每页常把上一节的演示命令排在页尾，`ros2 node list` 和 `ros2 node info /turtlesim` 实际上演示的是第 1 页的 `ros2 node`！
  - `ros2 node info /turtlesim` 是最常用的"节点体检报告"：它会一口气列出该节点的 **Subscribers（订阅）**、**Publishers（发布）**、**Service Servers（服务端）**、**Service Clients（客户端）**、**Action Servers**、**Action Clients**。以后遇到"节点启动了但没反应"，先 `info` 一下看话题名和消息类型对不对得上！

---

## 第 3 页：`ros2 topic`（前半）与 `ros2 interface` 实操

> 原文：
> 通信机制命令行工具 _ros2 topic
>
> ros2 topic 的基本使用语法如下：
> 1. bw 输出话题消息传输占用的带宽
> 2. delay 输出带有 header 的话题延迟
> 3. echo 输出某个话题下的消息
> 4. find 根据类型查找话题
> 5. hz 输出消息发布频率
> 6. info 输出话题相关信息

- **精讲**：先记住 3 个**日常高频救命命令**：`echo`（看数据有没有流过来）、`hz`（看帧率正常不正常，例如雷达是不是 10 Hz、相机是不是 30 Hz）、`info`（加 `-v` 甚至能看 QoS 策略是否不兼容！如 `ros2 topic info -v /scan`）。

```bash
# 列出所以可用的接口消息（不包含我们之前自己创建的）
ros2 interface list
# 输出指定功能包下的接口消息
ros2 interface package turtlesim
# 输出包含接口消息的功能包
ros2 interface packages
# 输出接口消息原型
ros2 interface proto std_msgs/msg/String
# 输出接口消息定义格式
ros2 interface show std_msgs/msg/String
```

- **精讲**：
  - **PDF 错字勘误**：`所以` → **`所有`**。
  - **括号补充说明**：为什么说"不包含我们之前自己创建的"？因为如果你**还没 `source <你的工作空间>/install/setup.bash`**，终端只认识系统接口！一旦 `source` 了自己的工作空间，像本项目的 `ros2 interface show patrol_interfaces/msg/RobotStatus` 就会正常显示。
  - **`proto` vs `show` 的实用区别**：
    - `show` 看"说明书"（字段类型、注释、默认值）；
    - `proto` 直接生成一段**可直接复制进 `ros2 topic pub` 的 YAML 模板**（例如 `data: ''`），超省心！

---

## 第 4 页：`ros2 topic`（后半与实操）

> 原文：
> 7. list 输出运行中的话题列表
> 8. pub 向指定话题发布消息
> 9. type 输出话题使用的接口类型

```bash
# 查看运行中的话题列表
ros2 topic list
# 查看 /turtle1/pose 占用带宽
ros2 topic bw /turtle1/pose
# 先获取话题接口类型
ros2 topic type /turtle1/pose
# 查看消息接口是否存在 header( 消息头 )（ header 是带有时间戳的）
ros2 interface proto turtlesim/msg/Pose
# 查看话题延迟
ros2 topic delay /turtle1/pose
# 输出话题消息（输出乌龟的位姿，不变是因为乌龟没有动起来）
ros2 topic echo /turtle1/pose
# 先获取话题接口类型
ros2 topic type /turtle1/pose
# 根据接口类型查找话题
ros2 topic find turtlesim/msg/Pose
# 输出消息发布频率
ros2 topic hz /turtle1/pose
# 消息发布频率是变动的，消息发布频率是通过定时器控制，定时器是有误差的
# 获取也会存在网络不稳定问题导致频率变动
# 输出话题相关信息
ros2 topic info /turtle1/pose
```

- **精讲**：
  - **非常重要的一条隐藏坑（`delay` 失效）**：`ros2 topic delay` 需要消息里带 `std_msgs/Header header` 字段（读取 `header.stamp` 与当前时间做差）；而 `turtlesim/msg/Pose` **没有 `header`**，所以跑 `ros2 topic delay /turtle1/pose` 会提示该消息无 header！在 `patrol_bot` 中，`/odom`、`/scan`、`/imu`、`/camera/image_raw` 以及自定义的 [RobotStatus.msg](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_interfaces/msg/RobotStatus.msg) / [VisionDetection.msg](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_interfaces/msg/VisionDetection.msg) 都带有 `std_msgs/Header header`，都可以用 `ros2 topic delay` 实测延迟！
  - `ros2 topic list -t` 小技巧：一次同时列出话题名和消息类型，少敲一次 `type`！
  - `ros2 topic info /turtle1/pose` 会显示 `Type`、`Publisher count`、`Subscription count`（若 `Subscription count: 0`，说明没人听；若 `Publisher count: 0`，说明没人发）。

---

## 第 5 页：`ros2 topic pub` 详解 与 `ros2 service` 介绍

> 原文：
> -r 10：频率 10 HZ
> /turtle1/cmd_vel：话题
> geometry_msgs/msg/Twist：具体消息
> "{'linear':{'x':1.0}}"：线速度指令
> "{'linear':{'x':1.0},'angular':{'z':0.5}}"：角速度指令

> 原文：
> 通信机制命令行工具 _ros2 service
>
> ros2 service 的基本使用语法如下：
> 1. call 向某个服务发送请求
> 2. find 根据类型查找服务
> 3. list 输出运行中的服务列表
> 4. type 输出服务使用的接口类型

```bash
# 通过 pub 发布速度指令，控制乌龟运动
ros2 topic pub -r 10 /turtle1/cmd_vel geometry_msgs/msg/Twist "{'linear':{'x':1.0}}"
ros2 topic pub -r 10 /turtle1/cmd_vel geometry_msgs/msg/Twist "{'linear':{'x':1.0},'angular':{'z':0.5}}"
```

- **精讲**：
  - `-r 10`（`--rate 10`）表示以 10 Hz 循环发布；如果只想发**一次**，用 **`--once`**（或 `-1`），这在测试触发指令时非常有用！
  - 省略的字段（如 `linear.y`、`linear.z`）默认填 `0.0`。
  - **实战安全提醒（实物小车！）**：对真实 OriginBot / `patrol_bot` 跑 `ros2 topic pub /cmd_vel` 前务必架起车轮！记得 Ctrl+C 停止后 `patrol_bot` 的 `safety_watchdog_node` 会在 `0.5s` 超时后自动发零速急停；而普通原生小车若无看门狗，可能停不下来继续冲！

---

## 第 6 页：`ros2 action` 标题 与 `ros2 service` 实操

> 原文：
> 通信机制命令行工具 _ros2 action

```bash
# 列出当前正在运行的服务
ros2 service list
# 使用 /clear 清除运行轨迹   # std_srvs/srv/Empty 接口类型消息
ros2 service call /clear std_srvs/srv/Empty "{}"
# 生成一直新的乌龟
ros2 service call /spawn turtlesim/srv/Spawn "{'x':1.0,'y':6.0,'name':'turtle2'}"
# 杀死一直乌龟
ros2 service call /kill turtlesim/srv/Kill "{'name':turtle2}"
# type 输出服务使用的接口类型
ros2 service type /spawn
# find 根据类型查找服务（逆向查找服务）
ros2 service find turtlesim/srv/Spawn
```

- **精讲**：
  - **PDF 错字勘误**：两处 `一直` → **`一只`**。
  - **YAML 引号细节**：`"{'name':turtle2}"` 里 `turtle2` 建议加上引号 `"{name: 'turtle2'}"`（纯字母虽能解析，但养成给字符串加引号的习惯可避免碰到数字/布尔关键词如 `on`/`true`/`123` 时被 YAML 解析错类型！）。
  - `ros2 service call /clear std_srvs/srv/Empty "{}"`：空请求服务也必须传 `"{}"`（不能完全省略，部分版本会报缺少参数）。
  - **在 `patrol_bot` 中**：可以这样直接测距离服务：
    `ros2 service call /patrol/compute_distance patrol_interfaces/srv/ComputeDistance "{x: 1.2, y: 3.1, yaw: 0.0}"`（定义见 [ComputeDistance.srv](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_interfaces/srv/ComputeDistance.srv)）。

---

## 第 7 页：`ros2 action` 实操 与 `ros2 param` 标题

> 原文：
> ros2 action 的基本使用语法如下：
> 1. info 输出指定动作的相关信息
> 2. list 输出运行中的动作的列表
> 3. send_goal 向指定动作发送请求
> 4. type 输出动作类型

> 原文：
> 通信机制命令行工具 _ros2 param

```bash
# 输出动作
ros2 action list
# 查看动作具体信息
ros2 action info /turtle1/rotate_absolute
# 获取动作类型
ros2 action type /turtle1/rotate_absolute
# 发送一个动作请求，让乌龟转动
ros2 action send_goal /turtle1/rotate_absolute turtlesim/action/RotateAbsolute "{'theta':5.15}"
```

- **精讲**：
  - `theta` 单位是**弧度（rad）**，取值范围约 $[-\pi, \pi]$（`5.15 rad ≈ 295°`，等价转到 `-65°` 方向）。
  - **实用参数补充**：在 `send_goal` 后加上 **`-f`（或 `--feedback`）**，就能实时看到执行过程中的连续反馈（剩余角度 / 剩余距离），第 3.12 篇 p.34 会用到！
  - 在 `ros2 node list` 或 `ros2 topic list` 默认输出里你可能看不到动作——但 `ros2 action info` 底层其实就是 3 个服务 + 2 个话题组合而成的（`_action/send_goal`、`_action/cancel_goal`、`_action/get_result`、`_action/feedback`、`_action/status`）。

---

## 第 8 页：`ros2 param` 详解与实操

> 原文：
> ros2 param 的基本使用语法如下：
> 1. delete 删除参数
> 2. describe 输出参数的描述信息
> 3. dump 以 YAML 文件格式显示节点的所有参数
> 4. get 获取某个参数
> 5. list 输出可用的参数的列表
> 6. load 加载节点参数文件
> 7. set 设置参数

```bash
# 获取参数的列表
ros2 param list
# 获取某个参数（ /turtlesim 节点   background_r：参数名称）
ros2 param get /turtlesim background_r
ros2 param get /turtlesim background_g
ros2 param get /turtlesim background_b
# 设置参数
ros2 param set /turtlesim background_b 0
# 删除参数（不能删除背景颜色）
ros2 param delete /turtlesim background_b
# 输出参数详细信息
ros2 param describe /turtlesim background_b
# 以 YAML 文件格式显示节点的所有参数
ros2 param dump /turtlesim
# 加载节点参数文件
# 在根目录创建 params
# 在文件夹 params 创建 demo.yaml 文件 (touch demo.yaml)
# 写入参数信息，并修改
ros2 param load /turtlesim params/demo.yaml
```

- **精讲**：
  - **为什么"不能删除背景颜色"？** 因为 `turtlesim` 在启动时用 `declare_parameter` 静态声明了 `background_r/g/b`；ROS 2 只允许 `delete` **运行时动态声明且未设为只读**的参数，已声明的核心参数删除会被拒绝！
  - **重要细节（`dump` 怎么存文件？）**：`ros2 param dump /turtlesim` 默认把 YAML 打印到终端屏幕！想存成文件请重定向：`ros2 param dump /turtlesim > params/demo.yaml`（或在部分版本用 `--output-dir params/`）。另外注意 `background_r/g/b` 改完后通常需要调用一次 `/clear` 服务才会重绘背景色！
  - 别忘了 `ros2 param list` 里常见的 **`use_sim_time`**——几乎每个节点都自带这个隐藏的内置参数，调试仿真时钟时随时 `ros2 param get /某节点 use_sim_time` 检查！

---

## 第 9 页：通信机制工具箱 _`rqt` 与命令行传参补充

> 原文：
> 通信机制工具箱 _rqt
>
> rqt 是 ROS2 基于 QT 框架，针对机器人开发的一系列可视化工具的集合
> 一般只要安装的是 desktop 版本就会默认安装 rqt 工具箱
> 如果需要安装可以以如下方式安装： sudo apt install ros- jazzy- rqt*
>
> 启动
> 常用的 rqt 启动命令有：
> 1. rqt
> 2. ros2 run rqt_gui rqt_gui

```bash
# 另一种方式设置参数
ros2 run turtlesim turtlesim_node --ros-args -p background_b:=100
# 记载文件参数设置方式
ros2 run turtlesim turtlesim_node --ros-args --params-file params/demo.yaml
```

- **精讲**：
  - **排版与错字勘误**：① `ros- jazzy- rqt*` 去掉多余空格 → `sudo apt install ros-jazzy-rqt*`（**Humble 用户**请换成 `ros-humble-rqt*`）；② `记载文件参数设置方式` → **`加载`**文件参数设置方式。
  - 这两行命令实际上是第 8 页 `ros2 param` 的延伸：**启动时就注入参数**（比启动后再 `param set` 更可靠，尤其是只读参数！）：
    - 单参数：`-p background_b:=100`
    - 整文件：`--params-file params/demo.yaml`

---

## 第 10 页：`rqt` 插件使用

> 原文：
> 插件使用
> 启动 rqt 之后，可以通过 plugins 添加所需的插件
> 1. Node 节点信息查看
> 2. topic 插件
> 3. service 插件
> 4. Configuration 插件 ( 参数插件 )

- **精讲**：打开 `rqt` 后点顶部菜单 `Plugins`，最推荐新手马上记住这 4 个神级插件（菜单路径补充）：
  1. **Node 节点图**：`Plugins -> Introspection -> Node Graph`（也可终端直接敲 `rqt_graph`！）——排查话题没接上、节点重名最直观！
  2. **Topic 插件**：`Plugins -> Topics -> Topic Monitor`（看所有话题频率/数值）、`Message Publisher`（界面发速度指令）、`Plot`（`rqt_plot` 实时画速度/位置曲线）。
  3. **Service 插件**：`Plugins -> Services -> Service Caller`（点点鼠标调 `/spawn`、`/patrol/set_mode`）。
  4. **Configuration 插件**：`Plugins -> Configuration -> Dynamic Reconfigure`（拖动滑条实时调参，如 HSV 颜色阈值、PID 增益！）。
  - 另外第 11 章视觉调试还常用 `Plugins -> Visualization -> Image View`（或直接 `rqt_image_view`）看摄像头画面！

---

## 本篇速查表

| 工具 | 常用子命令 | 高频实战写法 |
| --- | --- | --- |
| `ros2 node` | `list`, `info` | `ros2 node info /turtlesim` |
| `ros2 interface` | `list`, `package`, `packages`, `proto`, `show` | `ros2 interface show patrol_interfaces/msg/RobotStatus` |
| `ros2 topic` | `list`, `info`, `type`, `find`, `echo`, `hz`, `bw`, `delay`, `pub` | `ros2 topic list -t`、`ros2 topic info -v /scan`、`ros2 topic pub -1 ...` |
| `ros2 service` | `list`, `type`, `find`, `call` | `ros2 service call /clear std_srvs/srv/Empty "{}"` |
| `ros2 action` | `list`, `info`, `type`, `send_goal` | `ros2 action send_goal <name> <type> "<yaml>" -f` |
| `ros2 param` | `list`, `get`, `set`, `delete`, `describe`, `dump`, `load` | `ros2 param dump /node > demo.yaml`、`--ros-args -p k:=v` |
| `rqt` | `rqt` / `rqt_graph` / `rqt_plot` / `rqt_image_view` | `sudo apt install ros-$ROS_DISTRO-rqt*` |

- **避坑清单**：① p.3 `所以`→`所有`，自建接口需先 `source install/setup.bash`；② p.4 无 `header` 的消息（如 `turtlesim/msg/Pose`）无法用 `ros2 topic delay`；③ p.6 `一直`→`一只`，YAML 字符串建议加引号；④ p.8 `param delete` 不能删已静态声明的参数；⑤ p.9 `记载`→`加载`，Humble 把 `jazzy` 改成 `humble`。

[返回总索引](../00_PDF逐句精读总索引.md)
