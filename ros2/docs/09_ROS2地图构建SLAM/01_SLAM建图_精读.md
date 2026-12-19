# 09 - SLAM 地图构建 逐句精读

> **来源 PDF**：`9 ROS2地图构建/文档/index.pdf`（共 6 页，原始提取文本 2,719 字符；第 1～4 页含配图/截图，第 4 页为低文本图片页 `X30.png` 与 `X31.png`，第 6 页为空白页）
> **配套迁移手册**：[04_实物硬件迁移指南_OriginBot.md](../../project_docs/04_实物硬件迁移指南_OriginBot.md)
> **阅读说明**：逐页覆盖第 1 至第 6 页，保留原文内容与命令，整理 PDF 排版空格，每段后紧跟 `- **精讲**：`；第 4 页两张关键图片已提取至 `docs/_assets/` 并直接嵌入说明。

---

## 第 1 页

> 本页含 1 张配图（SLAM 原理示意插图，未单独导出）。

> 原文：SLAM 建图
> 原文：SLAM（Simultaneous Localization and Mapping）即同时定位与建图，通过传感器数据对环境进行实时建模并构建地图，同时估计机器人的位置和姿态，为机器人导航提供感知信息
> 原文：早在多年前，人们就已开始对 SLAM 开展技术研究。如今，随着计算机处理速度显著提升，且相机和激光测距仪等低成本传感器大为普及，SLAM 算法更是在越来越多的领域投入实际应用
> 原文：SLAM 示例
> 原文：假设有一个家用扫地机器人。没有 SLAM，它只会在房间里随机移动，无法打扫整个地面空间。此外，这种方法会消耗更多功率，因此电池会更快耗尽。相反，采用 SLAM 算法的机器人可以使用滚轮转数等信息以及来自相机和其他成像传感器的数据，确定所需的移动量。这称为定位。机器人还可以同步使用相机和其他传感器创建其周围障碍物的地图，避免同一区域清洁两次。这称为建图
> 原文：SLAM 算法还可用于许多其他应用场景中，例如让一队移动机器人在仓库中移动并整理货架，让自动驾驶汽车停泊到空车位，或者让无人机在未知环境中完成送货
> 原文：当你来到一个陌生的环境时，为了迅速熟悉环境并完成自己的任务（比如找饭馆，找旅馆），你应当做以下事情：
> 原文：1. 用眼睛观察周围地标如建筑、大树、花坛等，并记住他们的特征（特征提取）
> 原文：2. 在自己的脑海中，根据双目获得的信息，把特征地标在三维地图中重建出来（三维重建）
> 原文：3. 当自己在行走时，不断获取新的特征地标，并且校正自己头脑中的地图模型（bundle adjustment or EKF）

- **精讲**：SLAM 之所以难，是因为它是经典的“**鸡生蛋、蛋生鸡**”问题——**想画准地图，得先知道自己站在哪；想算准自己站在哪，又得依赖已有地图**。所以算法必须“同时”迭代求解机器人位姿（定位）与环境地图（建图）。
- **精讲**：第 1～3 步对应机器人的典型流水线：传感器采集环境特征（前端观测）→ 把相对观测量放进地图坐标系（局部建图）→ 用新观测不断校正累计误差（`EKF` 滤波或 `bundle adjustment`/图优化后端）。注意扫地机例子中提到的“滚轮转数”就是机器人上的**轮式里程计（`/odom`）**。

---

## 第 2 页

> 本页含 1 张配图（激光 SLAM / 点云示意插图，未单独导出）。

> 原文：4. 根据自己前一段时间行走获得的特征地标，确定自己的位置（trajectory）
> 原文：5. 当无意中走了很长一段路的时候，和脑海中的以往地标进行匹配，看一看是否走回了原路（loop-closure detection）。
> 原文：以上五步是同时进行的，就是 SLAM
> 原文：SLAM 分类
> 原文：目前用在 SLAM 上的传感器主要分为这两类，一种是基于激光雷达的激光 SLAM(Lidar SLAM) 和基于视觉的 VSLAM(Visual SLAM)
> 原文：激光 SLAM 采用 2D 或 3D 激光雷达（也叫单线或多线激光雷达），2D 激光雷达一般用于室内机器人上（如扫地机器人），而 3D 激光雷达一般使用于自动驾驶领域。激光雷达的出现和普及使得测量更快更准，信息更丰富。激光雷达采集到的物体信息呈现出一系列分散的、具有准确角度和距离信息的点，被称为点云。通常，激光 SLAM 系统通过对不同时刻两片点云的匹配与比对，计算激光雷达相对运动的距离和姿态的改变，也就完成了对机器人自身的定位。
> 原文：激光雷达测距比较准确，误差模型简单，在强光直射以外的环境中运行稳定，点云的处理也比较容易。同时，点云信息本身包含直接的几何关系，使得机器人的路径规划和导航变得直观。
> 原文：雷达驱动与数据可视化

- **精讲**：第 5 步**回环检测（loop-closure detection）**是让大地图“严丝合缝”的关键——机器人走一圈回到起点时，如果仅靠里程计积分，起点和终点往往错位（重影/张口）；一旦识别出“我回到老地方了”，图优化后端就会把整条轨迹和墙体强行拉拢闭合。
- **精讲**：OriginBot 配备的是 **2D 单线激光雷达**（课程支持 EAI `ydlidar_ros2_driver` 或氪见 KRJ10 `kruisee_lidar`），输出 `sensor_msgs/msg/LaserScan` 到 `/scan`。它对光线变化鲁棒，但有两类室内天然天敌：**落地玻璃/镜面**（激光穿透或镜面反射造成鬼影）和**低于/高于雷达扫描平面的矮桌腿/悬空桌面**（扫描高度 `laser_link.z ≈ 0.099 m + 0.05325 m ≈ 0.15 m`，按实车高度留意）。迁移指南排障表建议：**建图时在玻璃下沿贴一圈纸胶带**。

---

## 第 3 页

> 本页含 1 张配图（雷达驱动/点云示意截图，未单独导出）。

> 原文：雷达驱动
> 原文：SSH 连接 OriginBot 成功后，在终端中输入如下指令，即可启动机器人底盘及雷达驱动：
> 原文：数据可视化
> 原文：在同一网络中的 PC 端，启动上位机可视化显示软件：
> 原文：很快就可以看到雷达的实时数据了

```bash
ros2 launch originbot_bringup originbot.launch.py use_lidar:=true
ros2 launch originbot_viz display_lidar.launch.py
```

- **精讲**：建图前先单独跑雷达可视化做**检查 2（极性校验）**：① `Fixed Frame` 选 `base_link` / `laser_link` / `base_footprint`；② 拿纸板放在车头正前方 0.5 m，确认红点在 **X 轴正方向（红色箭头前方）**；③ 移到左侧，确认点在 **Y 轴正方向（绿色箭头一侧）**；④ 用 `ros2 topic hz /scan` 检查帧率稳定（5～15 Hz），且无大面积遮挡。
- **精讲**：PC 端须为 Ubuntu 22.04 + ROS 2 Humble 且已编译 `originbot_desktop`（见第 8 章第 19 页），虚拟机须使用**桥接模式（`vmnet0`）**。

---

## 第 4 页

> 本页为低文本图片页（仅 18 字符 + `X30.png` 与 `X31.png`），已从原 PDF 提取两张原图如下：

![RViz2 激光雷达 /scan 点云实时可视化](../_assets/ch09_p4_X30.png)

![Cartographer SLAM 二维栅格地图示例](../_assets/ch09_p4_X31.png)

> 原文：机器人 SLAM 地图构建

- **精讲（图 1：`ch09_p4_X30.png` RViz2 界面解读）**：这是 `display_lidar.launch.py` 在 RViz2 中的真实效果：
  - `Global Options`：`Fixed Frame` 为 **`base_footprint`**，`Background Color` 为 `48; 48; 48`，`Frame Rate` 为 `30`，`Global Status: Ok`（当前右下角显示 `31 fps`）。
  - `Grid` 与 `TF` 均已勾选，原点处可见 RGB 三色坐标轴（红 X、绿 Y、蓝 Z）。
  - `LaserScan`：`Status: Ok`，订阅话题 **`/scan`**，`Style` 设为 `Boxes`（方块尺寸 `0.05 m`），`Color Transformer` 为 `AxisColor`（沿 `Y` 轴上色，所以图中一侧墙面呈绿/青色，另一侧呈蓝/紫色）。四周整齐的彩色线段就是室内墙面与障碍物的轮廓。
- **精讲（图 2：`ch09_p4_X31.png` 二维栅格地图解读）**：这是一张典型的 ROS **占用栅格地图（Occupancy Grid Map，`.pgm`）**：
  - **灰色区域**：未知区域（未被雷达射线扫到，地图数值通常为 `-1`）；
  - **白色区域**：自由可通行区域（雷达穿过无障碍，数值 `0`）；
  - **黑色边界**：占用障碍物/墙体（数值 `100`）。
  - 图中可见一条 L 形走廊及侧边房间轮廓（略微倾斜是因为建图起点车头朝向决定初始 `map` 坐标轴方向）。注意轮廓清晰无明显双层重影，说明遥控速度与 IMU 约束良好。

---

## 第 5 页

> 本页为纯文字页（无配图）。

> 原文：启动底盘和雷达
> 原文：SSH 连接 OriginBot 成功后，在终端中输入如下指令，启动机器人底盘和激光雷达：
> 原文：启动 SLAM
> 原文：继续通过 SSH 连接 OriginBot，在终端中输入如下指令，启动 cartographer 建图算法：
> 原文：上位机可视化显示
> 原文：为了便于查看 SLAM 的完整过程，在同一网络下的 PC 端，启动上位机可视化软件：
> 原文：即可看到此时已经创建出的地图
> 原文：键盘控制建图
> 原文：为了让机器人建立周边环境的完整信息，我们还需要启动一个键盘控制节点：
> 原文：现在，我们就可以在键盘控制的终端中，点击键盘的上下左右键，控制机器人探索未知的环境啦，Rviz 中会逐渐出现地图的全貌
> 原文：保存地图
> 原文：建图完成后，可以使用如下指令来保存地图：

```bash
ros2 launch originbot_bringup originbot.launch.py use_lidar:=true use_imu:=true
ros2 launch originbot_navigation cartographer.launch.py
ros2 launch originbot_viz display_slam.launch.py
ros2 run teleop_twist_keyboard teleop_twist_keyboard
ros2 run nav2_map_server map_saver_cli -f my_map --ros-args -p save_map_timeout:=10000.0
```
（注：`map_saver_cli` 命令在原 PDF 第 102–103 行跨两行折行显示。）

- **精讲（5 条命令逐条拆解）**：
  1. 启动底盘时这次**额外加上了 `use_imu:=true`**——在真实地面转弯时提供角速度约束，能大幅减少地图墙面歪斜和重影！
  2. `cartographer.launch.py` 是 Google 开源的 2D 激光 SLAM（基于子图 Submap + 回环优化）。**关联原版 Bug #3（重大避坑！）**：`04_实物硬件迁移指南_OriginBot.md` 指出，课程第 7 章 `with_odom_2d.lua` 文件名虽叫 `with_odom`，但内部却写成了 `use_odometry=false` 与 `use_imu_data=false`，白白浪费了真车里程计和 IMU！在 `patrol_bot` 的 `ros2_ws/src/patrol_navigation/cartographer/patrol_2d.lua` 中已显式修复并开启 `use_odometry = true` 与 `use_imu_data` 开关。
  3. **原文小勘误**：`teleop_twist_keyboard` 默认用的是 **`i/j/k/l/u/o/m/,/.`** 键（以及 `q/z/w/x/e/c` 调速），**并不是键盘的“上下左右方向键”**！操作时记得按终端里的英文键位表按键，并把速度调低慢速绕圈。
  4. `map_saver_cli -f my_map` 会生成两个配套文件：`my_map.pgm`（灰度图像）和 `my_map.yaml`（分辨率 `resolution`、左下角原点 `origin`、阈值等元数据）。**保存时必须保持 SLAM 节点继续运行**（不要提前 `Ctrl+C`），否则会超时报错；`save_map_timeout:=10000.0`（10 秒，单位 ms）就是防止默认超时太短导致保存失败。
  5. **迁移至 `patrol_bot`**：在 `patrol_navigation` 中同时支持 `cartographer`（`patrol_2d.lua`）与 `slam_toolbox`（`mapper_params_online_async.yaml`），真车端通过一条 `ros2 launch patrol_bringup bringup.launch.py mode:=real profile:=real_originbot_x5.yaml task:=slam` 即可拉起整套建图栈。

---

## 第 6 页

> 本页为空白页（原始 PDF 第 6 页无文字、无配图）。

- **精讲**：原 PDF 结尾留白页，无遗漏内容。

---

## 本篇速查表

| 环节 | 命令 / 关键信息 | 避坑 / 迁移要点 |
| :--- | :--- | :--- |
| SLAM 五步 | 特征提取 → 重建 → 优化（BA/EKF）→ 轨迹估计 → 回环检测 | 回环闭合消除累计误差与重影 |
| 激光点云 | `ros2 launch originbot_bringup originbot.launch.py use_lidar:=true` | 先验证前方 = +X、左侧 = +Y、`hz` 5～15 Hz |
| 建图启动 | 加 **`use_imu:=true`** + `cartographer.launch.py` | 修复课程 Bug #3：`use_odometry=true`（见 `patrol_2d.lua`） |
| 遥控建图 | `ros2 run teleop_twist_keyboard teleop_twist_keyboard` | 用 **`i/j/k/l`** 键而非方向键；低速慢转、玻璃贴纸胶带 |
| 保存地图 | `ros2 run nav2_map_server map_saver_cli -f my_map --ros-args -p save_map_timeout:=10000.0` | **保持 SLAM 运行**；产出 `my_map.pgm` + `my_map.yaml` |
| `patrol_bot` 启动 | `ros2 launch patrol_bringup bringup.launch.py mode:=real profile:=real_originbot_x5.yaml task:=slam` | 可选 `slam_toolbox`（`mapper_params_online_async.yaml`） |

[返回总索引](../00_PDF逐句精读总索引.md)
