# 02_Gazebo第二章_精读（SDF 基础、场景实体、建模、关节控制器与传感器仿真）

> **源文档**：`7 ROS2零成本玩转机器人/2、第二章/文档/index.pdf`（共 **90 页**，提取 **117,228 字符**，含图 33 页，无低文本页）
> **原始提取文本**：[index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/7%20ROS2零成本玩转机器人/2、第二章/文档/index.txt)
> **对应源码 ZIP**：`7 ROS2零成本玩转机器人/2、第二章/源码/gz_models.zip`、`gz_robots.zip`、`learning_gazebo.zip`（非 ROS 2 包，纯 Gazebo 资源与 SDF 示例）
> **环境说明**：本 PDF 基于 **Gazebo Harmonic（`gz-sim8`，SDF `1.11`）** 编写；文中同时标注 **Classic Gazebo（Gazebo 11） / Ignition Fortress（`ign`）** 的关键差异及课程真实 SDF 错误。
> **工程对照**：[patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf) · [gazebo.launch.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/launch/gazebo.launch.py) · [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml)

---

## 第 1 页

> 原文：SDF 基础
> 原文：Gazebo 为了描述仿真环境和模型，定义了一种以 XML 格式为基础的标准和规范 — SDFormat
> 原文：SDFormat（Simulation Description Format），通常简称为 SDF，是一种用于机器人仿真过程中描述环境和机器人的可视化和控制的 XML 格式，同时也是一种标准。最初 SDF 作为 Gazebo 仿真工具的一部分，全方位的描述和定义了物理仿真的所有要素，并且 SDF 设计时特别考虑了在机器人各方面中的应用。经过多年的发展，SDF 已经成为一种稳定、强大且可扩展的文件格式，能够描述机器人、静态和动态物体、照明、地形，甚至物理世界中的各种场景
> 原文：SDF 的官网 (`http://sdformat.org/`) 上提供了所有 SDF 的资源，包括 SDF 标准，SDF 格式的详细文档，以及读写 SDF 的库
> 原文：SDF、URDF 与 XACRO
> 原文：SDF、URDF（Unified Robot Description Format）与 XACRO（XML Macros）是在 ROS 中进行机器人仿真的三种不同格式

| 格式 | 优点 | 缺点 |
| --- | --- | --- |
| SDF | 支持环境的仿真，也支持机器人仿真，支持多机器人的仿真，可通过功能包 `sdformat_urdf` 将 SDF 转为 URDF 供 ROS 使用和可视化 | 较复杂 |

- **精讲**：
  - 一句话分清三者：**SDF** 面向整个 Gazebo 世界（环境+光照+物理+多机器人+闭环运动链）；**URDF** 面向单个机器人（树状运动链，RViz2 原生支持）；**XACRO** 是 URDF 的“带变量/宏的模板预处理器”。
  - 本项目工程选型：仿真环境用 SDF（[patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf)），机器人本体用 **XACRO**（一套模型同时服务仿真 `mode:=sim` 和真机 `mode:=real`）。

---

## 第 2 页

| 格式 | 优点 | 缺点 |
| --- | --- | --- |
| URDF | 只支持单机器人的仿真 | 需要转化为 SDF 后在 Gazebo 中仿真，并且需要额外学习 gazebo 标签中的 SDF 元素的用法 |
| XACRO | 支持定义变量和函数，增加了 URDF 的灵活性，可有效的减少 URDF 的代码长度 | 复杂，需要额外的处理步骤生成 URDF，学习成本增加 |

> 原文：SDF 的结构
> 原文：Gazebo 的 SDF 文件格式实质上一种定义了特定元素标签的 XML 格式。SDF 中每个元素的标签都必须成对，有开始标签和结束标签，并将所有元素构成一个树形结构
> 原文：SDF 中根节点使用标签 `<sdf>` 作为元素的标记，`<sdf>` 元素必须要有一个表示 SDF 标准版本的 `version` 属性，在 Gazebo Harmonic 中设置为 `1.11`
> 原文：子元素：`<world>` 元素、`<model>` 元素、`<actor>` 元素、`<light>` 元素
> 原文：`<world>` 元素：用于描述整个仿真场景，包括环境和环境中的机器人。一般在一个 SDF 文件中只包含一个 `<world>` 元素，在 Gazebo 启动时会根据该元素加载和创建仿真场景。`<world>` 元素包含一个名为 `name` 的属性用于设置名称

```xml
<?xml version='1.0'?>
<sdf version='1.11'></sdf>
<?xml version='1.0'?>
<sdf version='1.11'>
    <world name='default'>
        ...
    </world>
</sdf>
```

- **精讲**：
  - XML 规则铁律：**标签大小写敏感、必须成对闭合（或自闭合 `<tag/>`）、只能有一个根节点 `<sdf>`**。
  - **版本对照**：Gazebo Harmonic 支持 SDF 1.11（向下兼容 1.9 等旧版本，例如 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L2) 声明 `version="1.9"` 也能正常加载）；Classic Gazebo 11 主要使用 SDF 1.6 / 1.7。

---

## 第 3 页

> 原文：`<model>` 元素：用于描述一个模型，这个模型既可以是静态的，如地面、建筑物、桌子等，也可以是动态的，如车、飞机、船、潜艇等不同种类的机器人。此外，`<model>` 元素可作为 `<world>` 元素的子元素，即成为仿真场景中的一个实体。`<model>` 元素包含一个名为 `name` 的属性用于设置名称
> 原文：`<actor>` 元素：用于描述一种具有动画效果的特殊模型。通过脚本可以设置模型在仿真时的移动动画效果和骨架运动动画效果。此外，`<actor>` 元素可作为 `<world>` 元素的子元素，成为仿真场景中的一个具有动画效果的模型。`<actor>` 元素包含一个名为 `name` 的属性用于设置名称
> 原文：`<light>` 元素：用于描述光源，在仿真场景中添加光照。此外，`<light>` 元素可作为 `<world>` 元素的子元素，为仿真场景添加光源。`<light>` 元素包含一个名为 `name` 的属性用于设置名称

```xml
<?xml version='1.0'?>
<sdf version='1.11'>
    <model name='my_model'>
        ...
    </model>
</sdf>
<?xml version='1.0'?>
<sdf version='1.11'>
    <actor name='my_actor'>
        ...
    </actor>
</sdf>
<?xml version='1.0'?>
<sdf version='1.11'>
    <light name='my_light'>
        ...
    </light>
</sdf>
```

- **精讲**：
  - 独立的 `<model>` / `<actor>` / `<light>` 文件用于封装可复用的资产放到模型库里；然后由 `<world>` 文件通过 `<include>` 拼装成完整场景。同一 `<world>` 内实体的 `name` 不能重名！

---

## 第 4 页

> 原文：SDF 基础 _ 环境仿真
> 原文：在 Gazebo 仿真时，SDF 文件中的 `<world>` 元素完整地描述了整个仿真场景。通过设置 `<world>` 元素的内容即可创造出各种不同的仿真环境
> 原文：`<world>` 元素可设置的子元素有：`<audio>`、`<wind>`、`<gravity>`、`<magnetic_field>`、`<atmosphere>`、`<gui>`、`<physics>`、`<scene>`、`<audio>`、`<light>`、`<frame>`、`<joint>`、`<model>`、`<actor>`、`<plugin>`、`<road>`、`<state>`、`<population>`、`<spherical_coordinates>`、`<include>` 等
> 原文：基础插件
> 原文：插件为 Gazebo 仿真提供了具体的功能，通过插件可以按需灵活地在仿真时开启某一项功能，如传感器仿真，物理环境仿真等
> 原文：对于一次仿真来说默认情况下包含了 `Physics`、`UserCommands` 和 `SceneBroadcaster` 三个基础插件，插件都使用 `<plugin>` 标签设置，通过设置 `filename` 和 `name` 属性共确定插件的类型和功能
> 原文：`Physics` 插件是 Gazebo 仿真的基础插件
> 原文：`UserCommands` 插件提供了在仿真时以 Transport 库为通信方式的用户交互接口，使得用户可通过话题和服务等方式与 Gazebo 交互

```xml
<plugin
        filename="gz-sim-physics-system"
        name="gz::sim::systems::Physics">
</plugin>
```

- **精讲**：
  - **版本重大差异（Classic vs Ignition vs Harmonic）**：
    - Classic Gazebo：库名 `libgazebo_ros_*.so` / 物理引擎内置在 `gzserver`；
    - Ignition Fortress：`ignition-gazebo-physics-system` + `ignition::gazebo::systems::Physics`；
    - Gazebo Harmonic：**`gz-sim-physics-system` + `gz::sim::systems::Physics`**（`ignition` 全部更名为 `gz`）。
  - 注意小笔误：原文子元素列表把 `<audio>` 重复写了两次。

---

## 第 5 页

> 原文：`SceneBroadcaster` 插件提供了用 `Trasport` 库广播仿真消息的功能。Gazebo 的 GUI 需要接收该插件广播的信息以显示仿真场景
> 原文：除了以上三个基础插件外，Gazebo 还拥有实现各种多样仿真功能的插件。这些插件都位于 `gz::sim::systems` 命名空间下
> 原文：物理要素仿真：风速仿真、重力加速度仿真、磁场强度仿真、大气的各种要素仿真
> 原文：风速仿真：`<wind>` 元素：用于设置风速，表示为 x，y 和 z 三个分量，单位是 m/s，默认值是 `0 0 0`，表示无风。该元素对于飞行机器人的仿真十分重要。例如，将风速设置为东南风 $15\sqrt{2}\text{ m/s}$
> 原文：除了设置 `<wind>` 元素外，还需要将受风影响的模型和模型的连杆添加 `<enable_wind>true</enable_wind>` 的内容，并且向 `<world>` 元素添加 `WindEffects` 插件
> 原文：Gazebo 的示例仿真场景 `wind.sdf` 给出了风速的仿真效果
> 原文：重力加速度仿真：`<gravity>` 元素：用于设置重力加速度，表示为 x，y 和 z 方向的矢量，单位是 $\text{m/s}^2$，默认值是 `0,0,-9.8`，表示地球的重力加速度。改变该元素的值会改变仿真环境中的重力加速度

```xml
<plugin
        filename="gz-sim-user-commands-system"
        name="gz::sim::systems::UserCommands">
</plugin>
<plugin
        filename="gz-sim-scene-broadcaster-system"
        name="gz::sim::systems::SceneBroadcaster">
</plugin>
<wind>
    <linear_velocity>15 15 0</linear_velocity>
</wind>
```

```bash
gz sim wind.sdf
```

```xml
<gravity>0.0 2.0 0.0</gravity>
```

- **精讲**：
  - **记住“世界级三大件”**：只要自己手写 `.sdf` 世界，务必同时声明 `Physics` + `UserCommands` + `SceneBroadcaster`（缺 `SceneBroadcaster` 的现象是：GUI 打开一片黑/空；缺 `UserCommands` 则无法在 GUI 或 `ros_gz_sim create` 动态生成/拖动模型！见 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L11-L13)）。
  - 小拼写提示：`Trasport` → `Transport`。

---

## 第 6 页

> 原文：上述代码中将重力加速度设置为 y 方向，值为 $2\text{ m/s}^2$
> 原文：磁场强度仿真：`<magnetic_field>` 元素：用于设置磁场强度，表示为 x，y 和 z 方向的矢量，单位是特斯拉
> 原文：大气的各种要素仿真：`<atmosphere>` 元素：用于设置大气温度、压强和温度梯度等大气要素。通过 `<temperature>` 和 `<pressure>` 等子元素设置大气的各种要素

```xml
<?xml version='1.0'?>
<!--gravity-->
<sdf version='1.11'>
  <world name='gravity'>
      <gravity>0.0 2.0 0.0</gravity>
      <model name='ball'>
        <link name='b'>
          <!-- 设置 link 的质量、质心位置和中心惯性特性 -->
          <inertial auto="true">
            <density>8000</density>
          </inertial>
          <visual name="v">
            <geometry>
              <sphere>
                <radius>0.3</radius>
              </sphere>
            </geometry>
          </visual>
          <!-- link 的碰撞属性 -->
          <collision name="c">
            <geometry>
                <sphere>
                  <radius>0.3</radius>
                </sphere>
            </geometry>  
          </collision>
        </link>
      </model>
  </world>
</sdf>
<!-- 将三个方向的磁场强度均设置为 0.01 特斯拉 -->
<magnetic_field>0.01 0.01 0.01</magnetic_field>
<atmosphere type="adiabatic">
    <!-- 温度 : 单位是开尔文 -->
    <temperature>300</temperature>
    <!-- 气压 : 单位是帕斯卡 -->
    <pressure>101325</pressure>
    <!-- 温度梯度 : 气温随高度的减小速度，单位是开尔文 / 米（K/m） -->
    <!-- -0.006K/m 大约是地球对流层中气温随高度的减小的幅度 -->
    <temperature_gradient>-0.006</temperature_gradient>
</atmosphere>
```

- **精讲**：
  - **SDF 1.11 超好用新特性：`<inertial auto="true"><density>8000</density></inertial>`！** 以前写 URDF/老 SDF 必须手算长方体/圆柱体的惯性张量矩阵（`ixx/iyy/izz`），填错一点机器人就在仿真里疯狂抽搐起飞；现在直接给材料密度（`kg/m^3`，水=1000、钢≈8000），Gazebo 会根据 `<collision>` 几何形状自动算出质量和惯量！
  - 注意：`gravity.sdf` 未显式声明三大基础插件（命令行 `gz sim` 默认会自动注入默认配置，但第 8 页显式写出才是规范做法）。

---

## 第 7 页

> 原文：物理要素仿真案例
> 原文：物理要素仿真：风速仿真、重力加速度仿真、磁场强度仿真、大气的各种要素仿真

```xml
<?xml version='1.0'?>
<sdf version='1.11'>
  <world name='physicsele'>
    <!-- 风 -->
    <wind> 
      <linear_velocity>10 0 10</linear_velocity>
    </wind>
    <!-- 重力加速度 -->
    <gravity>0.0 3.0 0.0</gravity> 
    <!-- 磁场 -->
```

- **精讲**：
  - 本页引入综合演示例子 `physicsele`，完整内容接第 8 页。

---

## 第 8 页

```xml
    <magnetic_field>0.01 0.01 0.01</magnetic_field> 
    <!-- 大气 -->
    <atmosphere type="adiabatic"> 
      <temperature>300</temperature>
      <pressure>101325</pressure>
      <temperature_gradient>-0.006</temperature_gradient>
    </atmosphere>
    <!-- 小球 -->
    <model name='ball'>
      <!-- 使小球受风的作用 -->
      <enable_wind>true</enable_wind>
      <link name='b'>
        <enable_wind>true</enable_wind>
        <!-- 设置 link 的质量、质心位置和中心惯性特性 -->
        <inertial auto="true">
          <density>0.1</density>
        </inertial>
        <visual name="v">
          <geometry>
            <sphere>
              <radius>0.3</radius>
            </sphere>
          </geometry>
        </visual>
        <!-- link 的碰撞属性 -->
        <collision name="c">
          <geometry>
            <sphere>
              <radius>0.3</radius>
            </sphere>
          </geometry>
        </collision>
      </link>
    </model>
    <!-- 设置风仿真的插件 -->
    <plugin
      filename="gz-sim-wind-effects-system"
      name="gz::sim::systems::WindEffects">
    </plugin>
    <!-- 启用三个基础插件 -->
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
      filename="gz-sim-user-commands-system"
      name="gz::sim::systems::UserCommands">
    </plugin>
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
  </world>
</sdf>
```

- **精讲**：
  - 注意风速仿真必须满足**三重开关**：① `<world>` 下配置 `<wind>`；② 加载 `WindEffects` 插件；③ `<model>` 和 `<link>` 下都加上 `<enable_wind>true</enable_wind>`。且这里特意把 `<density>` 设得很轻（`0.1`），风效果才明显！

---

## 第 9 页

> 原文：SDF 基础 _ 环境显示效果
> 原文：`<scene>` 元素用于设置仿真的显示效果，用于设置环境的光照、背景色、天空贴图、阴影、雾、格网和原点标记等显示效果
> 原文：`<scene>` 中各子元素的功能和含义
> 原文：`<ambient>` 元素：设置全局环境光照。为了能够在计算机中模拟更自然的物理光照效果就需要构建光照模型来简化和估计真实的物理光照。元素内的四个值分别表示红（R）、绿（G）、蓝（B）和透明度（A），每个值范围都是 0~1
> 原文：`<background>` 元素：设置背景色。背景色是设置整个仿真窗体内的颜色，不影响物体的颜色

```xml
<ambient>0.8 0.5 0.5 0.3</ambient>
<background>1 0 1 0.2</background>
```

- **精讲**：
  - `<ambient>` 决定了**背光面**有多亮；如果你仿真室内场景觉得墙角/机器人黑成一团，先调高 `<scene><ambient>`（如 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L19-L23) 设为 `0.65 0.65 0.65 1.0`）。

---

## 第 10 页

> 原文：元素内的四个值分别表示红（R）、绿（G）、蓝（B）和透明度（A），每个值范围都是 0~1
> 原文：`<sky>` 元素：设置背景贴图为天空，可以较好的仿真天空的效果，与 `<background>` 元素冲突，二者同时存在时 `<sky>` 元素的设置优先
> 原文：`<shadows>` 元素：设置是否开启阴影效果，默认是开始
> 原文：上述代码中值为 `true` 时开启阴影，值为 `false` 时关闭阴影
> 原文：`<grid>` 元素：设置是否开启指示格网。指示格网是一种用格网标记高度为 0 的平面，可作为仿真场景中的参照物，起到标识和辅助定位的作用。值为 `true` 时开启格网，值为 `false` 时关闭格网
> 原文：完整代码实现

```xml
<sky></sky>
<shadows>true</shadows>
<grid>true</grid>
```

```xml
<!-- sceneele.sdf -->
<?xml version='1.0'?>
<sdf version='1.11'>
    <world name='sceneele'>
        <scene>
            <!-- 环境光照 -->
            <ambient>0.8 0.5 0.5 0.3</ambient>
            <!-- 背景颜色和天空纹理只能二选一 -->
            <!-- 背景颜色 -->
            <background>0 1 1 0.2</background>
            <!-- 天空纹理 -->
            <sky>
                <time>12</time>
                <sunrise>6</sunrise>
                <sunset>18</sunset>
                <clouds>
                    <speed>2</speed>
                    <direction>1</direction>
                    <humidity>0.7</humidity>
                    <mean_size>0.3</mean_size>
                    <ambient>0 1 0 1</ambient>
                </clouds>
            </sky>
            <!-- 是否开启阴影 -->
            <shadows>true</shadows>
```

- **精讲**：
  - 性能提示：虚拟机 / 核显跑 Gazebo 卡顿，可以把 `<shadows>false</shadows>` 关掉，并删除 `<sky>` 云层渲染，帧率会立刻明显提升。
  - 小错别字：“默认是开始”→“开启”。

---

## 第 11 页

```xml
            <!-- 是否显示格网 -->
            <grid>true</grid>
            <!-- 是否显示原点标记 -->
            <origin_visual>true</origin_visual>
        </scene>
    </world>
</sdf>
```

> 原文：Gazebo 场景实体 _ 模型
> 原文：在仿真环境中存在最多的就是实体，Gazebo 将场景中的实体分为模型（Model）、光源（Light）和演员（Actor）三类
> 原文：模型是 Gazebo 仿真中最关键的实体
> 原文：模型库本质上是一个目录，只需要将目录的地址添加到环境变量 `GZ_SIM_RESOURCE_PATH` 中即可成为模型库。模型库中的模型需要具有正确的结构才能够被 Gazebo 识别和使用

- **精讲**：
  - 记住 Gazebo 三代环境变量名字演变（新手配了一晚上还报 `Unable to find uri[model://...]` 多半是配错变量名！）：
    - **Classic Gazebo 11**：`GAZEBO_MODEL_PATH`
    - **Ignition Fortress**：`IGN_GAZEBO_RESOURCE_PATH`
    - **Gazebo Harmonic**：**`GZ_SIM_RESOURCE_PATH`**

---

## 第 12 页

> 原文：配置模型库
> 原文：将文件夹 `gz_models` 作为模型库添加到 Gazebo 中。首先，打开 `.bashrc` 文件
> 原文：然后，向 `.bashrc` 文件内部添加环境变量 `GZ_SIM_RESOURCE_PATH`，并设置其值为 `gz_models` 文件夹的路径
> 原文：保存退出后，在终端里重新加载 `.bashrc` 文件
> 原文：在模型库中每个模型是一个文件夹，必须要有一个名为 `model.config` 的文件，用于配置模型的基本信息，是一个 XML 格式的文件，此外还必须要有一个描述模型的 SDF 文件，模型的文件名由 `model.config` 中的字段进行设置，通常命名为 `model.sdf`。此外，为了在 Gazebo 的 `Resource Spawner` 插件中预览模型外观，需要在模型文件夹内创建一个名为 `thumbnails` 的子文件夹，在该文件夹内放置模型的效果图即可，效果图格式通常是 PNG
> 原文：模型的基本结构
> 原文：`model.config` 配置
> 原文：模型的 `model.config` 文件用于描述和配置模型的一些信息，是标准的 XML 格式

```bash
code ~/.bashrc
export GZ_SIM_RESOURCE_PATH=~/gazebo_models:~/gz_models
source ~/.bashrc
```

```xml
<?xml version="1.0" ?>
<model>
    <name>templatemodel</name>
    <sdf version="1.11">model.sdf</sdf>
    <version>2.0</version>
    <author>
        <name>iwen</name>
        <email>iwenwiki@163.com</email>
```

- **精讲**：
  - 工程建议：在 `.bashrc` 里写 **`export GZ_SIM_RESOURCE_PATH=$GZ_SIM_RESOURCE_PATH:~/gazebo_models:~/gz_models`**（用冒号保留已有路径），防止覆盖 ROS 2 / 功能包 Launch 注入的路径！
  - `code ~/.bashrc` 需要装有 VS Code；终端通用替代命令是 `nano ~/.bashrc` 或 `gedit ~/.bashrc`。

---

## 第 13 页

> 原文：在上述配置文件中，包含一个顶级元素 `<model>`，在 `<model>` 元素内包含了若干个子元素，各子元素的含义如下：
> - `<name>`：设置模型的名称，当模型通过 `<include>` 方式引入到世界时，表示模型在世界中的名称
> - `<sdf>`：设置模型 SDF 文件的名称，一般设置为 `model.sdf` 即可，属性 `version` 设置定义模型的 SDF 标准，推荐设置值为 `1.11` 从而可使用最新的 SDF 的特性。
> - `<version>`：设置模型的版本，根据情况设置即可。
> - `<author>`：设置作者信息，可以设置名称和邮箱等信息。可以添加多个 `<author>` 元素以设置多个作者。
> - `<description>`：设置模型的描述和说明信息，根据情况设置即可。
> 原文：`model.sdf` 文件
> 原文：模型的 `model.sdf` 文件用于按照 SDF 规范定义模型，模型的文件名称 `model.sdf` 需要与 `model.config` 中 `<sdf>` 元素内的名称一致

```xml
    </author>
    <description>
        model template for sdf, you should copy and model this model.
    </description>
</model>
```

```xml
<?xml version="1.0"?>
<sdf version="1.11">
    <model name="box">
        <link name="body">
            <inertial auto="true">
                <density>1000</density>
            </inertial>
            <collision name="collision1">
                <geometry>
                    <box>
                        <size>1 1 1</size>
                    </box>
                </geometry>
            </collision>
            <visual name="visual1">
                <geometry>
                    <box>
                        <size>1 1 1</size>
                    </box>
                </geometry>
                <material>
                    <ambient>1.0 0.0 0.3 1</ambient>
                    <diffuse>1.0 0.0 0.3 1</diffuse>
                    <specular>1.0 0.0 0.3 1</specular>
                </material>
            </visual>
        </link>
    </model>
</sdf>
```

- **精讲**：
  - 记住模型解析的真规则：`model://<folder_name>` 匹配的是**模型文件夹名**，而不是 `model.config` 里的 `<name>` 也不是 `model.sdf` 里的 `<model name="...">`！第 12–14 页里三处名字都不同（`templatemodel` / `box` / `modeltemplate`），极易让初学者困惑。

---

## 第 14 页

> 原文：模型的定义中按照 SDF 的规范在 `<sdf>` 顶级元素下创建了一个 `<model>` 子元素，对于一个模型来说，只能有一个 `<model>` 子元素。`<model>` 元素用于定义整个模型，一个模型通常有反映模型外观的杆件（Link），模型运动的关节（Joint）和模型功能的插件（Plugin）等构成。在上述模型中，模型具有一个用 `<link>` 元素定义的杆件，并设置了杆的转动惯量（Inertial）、碰撞体积（Collision）和外观（Visual）三个特性，整个模型呈现为一个紫红色的立方体
> 原文：模型的引入
> 原文：对于模型库中的模型可以通过引入的方式方便的添加到仿真场景中。通过 `<include>` 元素引入模型到仿真环境
> - `<name>`：设置模型在仿真场景中的名称，一个模型可以在场景中添加多个副本，但必须要设置为不同的名称
> - `<uri>`：设置模型所在的路径，有三种形式：模型在本地模型库时，通过 `model://<模型名>` 的形式引入，模型在本地时，通过绝对路径引入，例如 `/home/hw/gz_models/modeltemplate`，模型在 Gazebosim APP 网站上时，可以通过网络地址引入
> - `<pose>`：设置模型在场景中的位置和姿态，需要包含 6 个用空格分隔开的值，前三个值表示三维空间中的位置（x，y，z），后三个值表示三维空间中的欧拉角（r，p，y）

```xml
<?xml version='1.0'?>
<sdf version='1.11'>
    <world name='importmodel'>
        <include>
            <name>model</name>
            <pose>0 0 0.5 0 0 0</pose>
            <uri>model://modeltemplate</uri>
        </include>
    </world>
</sdf>
```

- **精讲**：
  - 每个动态 `<link>` 建议都写齐三要素：**`<inertial>`（质量与惯量，物理引擎用）+ `<collision>`（碰撞体，物理接触用）+ `<visual>`（外观，相机和人眼看）**。
  - `<pose>` 默认单位是**米 + 弧度**；如果嫌弧度难算，SDF 1.8+ 支持 `<pose degrees="true">0 0 0.5 90 0 0</pose>`（见第 87 页）。
  - 注意 `<uri>model://modeltemplate</uri>`：如 p.12–13 所述，需确保 `gz_models/` 目录下确实有叫 `modeltemplate` 的子文件夹。

---

## 第 15 页

> 原文：Gazebo 场景实体 _ 点光源
> 原文：在仿真环境中存在最多的就是实体，Gazebo 将场景中的实体分为光源（Light）、模型（Model）和演员（Actor）三类。实体既可以直接作为子元素定义在 `<world>` 元素内，也可以按照 Gazebo 的模型结构作为单独的文件存储到模型库，然后通过 `<include>` 元素引入到 `<world>` 元素内，由 Gazebo 在加载时根据 `<include>` 元素的子元素 `<uri>` 加载相应的实体。
> 原文：光源：光源使用 `<light>` 标签定义，Gazebo 目前支持点光源（Point）、平行光（Directional）、聚光（Spot）三种类型
> 原文：光源配置项

- **精讲**：
  - 三种光源应用场景速记：
    - `directional`（平行光）：模拟太阳/户外全局光照（光线互相平行）；
    - `point`（点光源）：模拟白炽灯泡（向四面八方发散）；
    - `spot`（聚光灯）：模拟手电筒/汽车大灯/舞台灯（带圆锥光束角）。

---

## 第 16 页

| 名称 | 含义 | 值的设置 |
| --- | --- | --- |
| `<cast_shadows>` | 是否产生阴影 | 当值为 `true` 时，产生阴影；当值为 `false` 时，不产生阴影 |
| `<light_on>` | 是否发光 | 当值为 `true` 时，光源发光；当值为 `false` 时，光源不发光 |
| `<visualize>` | 是否在 GUI 中可见 | 当值为 `true` 时，在 GUI 值中可见，用一个标记显示光源的位置，当值为 `false` 时，在 GUI 中不显示光源的标记 |
| `<intensity>` | 光强的比例因子 | 默认值是 `1.0` |
| `<diffuse>` | 散射光颜色 | 默认值是 `1 1 1 1`，分别表示 R，G，B 和 A，各值的范围为 0~1 |
| `<specular>` | 镜面光颜色 | 默认值是 `0.1 0.1 0.1 1`，分别表示 R，G，B 和 A，各值的范围为 0~1 |
| `<pose>` | 光源的姿态 | 默认值是 `0 0 0 0 0 0`，前三个值表示光源的坐标 x，y，z，后三个值为欧拉角 r，p，y，表示光源的方向。 |
| `<attenuation>` | 光衰减 | 通过设置子元素 `<range>`，`<linear>`，`<constant>` 和 `<quadratic>` 等调整光源随距离变化时强度的变化 |

> 原文：点光源：该光源向四面八方发射光线

```xml
<?xml version="1.0" ?>
<sdf version="1.11">
  <light type="point" name="pointlight">
    <!-- 是否产生阴影 -->
    <cast_shadows>true</cast_shadows>
    <!-- 是否发光 -->
    <light_on>true</light_on>
    <!-- 是否在 GUI 中可见 -->
    <visualize>true</visualize>
    <!-- 光强的比例因子 -->
    <intensity>1.0</intensity>
    <!-- 散射光颜色 -->
    <diffuse>0.8 0.0 0.0 1</diffuse>
    <!-- 镜面光颜色 -->
    <specular>0.9 0.0 0.0 1</specular>
    <!-- 光源的姿态 -->
    <pose>0 0 10 0 0 0</pose>
    <!-- 光衰减 -->
    <attenuation>
        <!-- 光的最大影响距离，单位为米。超过这个距离，光的影响为零 -->
        <range>1000</range>
        <!-- 常数衰减系数。值越大，整体光强越弱。通常用于基础光强调整 -->
        <constant>0.9</constant>
        <!-- 线性衰减系数。光强随距离线性减弱。值越大，距离越远光越弱 -->
```

- **精讲**：
  - 光衰减经典物理公式近似：衰减因子 $= \frac{1}{constant + linear \cdot d + quadratic \cdot d^2}$。做**视觉巡线/目标检测仿真**时，光照太暗或阴影过重会直接改变 RGB 颜色识别结果！

---

## 第 17 页

> 原文：引入模型

```xml
        <linear>0.01</linear>
        <!-- 二次衰减系数。光强随距离的平方成比例减弱。值越大，光随距离衰减得更快 -->
        <quadratic>0.001</quadratic>
    </attenuation>
  </light>
</sdf>
```

```xml
<?xml version='1.0'?>
<sdf version='1.11'>
    <world name='lighttest'>
        <include>
            <name>pointlight</name>
            <pose>-10 0 1 0 0 0</pose>
            <uri>model://lightpoint</uri>
        </include>
        <model name="plane">
            <static>true</static>
            <link name="l">
                <visual name="v">
                    <geometry>
                        <plane>
                            <normal>0 0 1</normal>
                            <size>100 100</size>
                        </plane>
                    </geometry>
                    <material>
                        <ambient>0.800000012 0.800000012 0.800000012 1</ambient>
                        <diffuse>0.800000012 0.800000012 0.800000012 1</diffuse>
                        <specular>0.800000012 0.800000012 0.800000012 1</specular>
                    </material>
                </visual>
                <collision name='collision'>
                    <geometry>
                        <plane>
                            <normal>0 0 1</normal>
                            <size>100 100</size>
                        </plane>
                    </geometry>
                </collision>
            </link>
        </model>
    </world>
</sdf>
```

- **精讲**：
  - 地面一定要加 `<static>true</static>`！否则它就成了受重力下落的动态实体（第 32 页的例子就漏写了这个）。`<static>true</static>` 的模型不需要 `<inertial>`。

---

## 第 18 页

> 原文：Gazebo 场景实体 _ 聚光光源
> 原文：在仿真环境中存在最多的就是实体，Gazebo 将场景中的实体分为光源（Light）、模型（Model）和演员（Actor）三类。实体既可以直接作为子元素定义在 `<world>` 元素内，也可以按照 Gazebo 的模型结构作为单独的文件存储到模型库，然后通过 `<include>` 元素引入到 `<world>` 元素内，由 Gazebo 在加载时根据 `<include>` 元素的子元素 `<uri>` 加载相应的实体。
> 原文：光源：光源使用 `<light>` 标签定义，Gazebo 目前支持点光源（Point）、平行光（Directional）、聚光（Spot）三种类型

- **精讲**：
  - 本页为聚光灯小节引言页（重复了实体与光源总览，正文接第 19 页）。

---

## 第 19 页

> 原文：光源配置项（同第 16 页表）
> 原文：聚光光源：相较于点光源和平行光源，聚光光源增加了一个 `<spot>` 元素用于设置聚光光源的辐射角度范围

```xml
<light type="spot" name="spotlight">
    <cast_shadows>true</cast_shadows>
    <light_on>true</light_on>
    <visualize>true</visualize>
    <intensity>1.0</intensity>
    <diffuse>0.8 0.8 0.7 1</diffuse>
    <specular>0.7 0.7 0.7 1</specular>
    <pose>0 0 10 0 0 0</pose>
    <!-- 光衰减 -->
    <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
    </attenuation>
    <!-- 方向 -->
    <direction>-0.5 0.1 -0.9</direction>
    <spot>
        <inner_angle>0.3</inner_angle>
        <outer_angle>1.5</outer_angle>
        <falloff>1</falloff>
    </spot>
```

- **精讲**：
  - `<spot>` 三参数（弧度）：`<inner_angle>` 内锥角（完全明亮区域）、`<outer_angle>` 外锥角（光照衰减到 0 的边界）、`<falloff>` 过渡锐度（1 为线性，越大边缘越硬）。

---

## 第 20 页

> 原文：Gazebo 场景实体 _ 平行光源
> 原文：在仿真环境中存在最多的就是实体，Gazebo 将场景中的实体分为光源（Light）、模型（Model）和演员（Actor）三类。实体既可以直接作为子元素定义在 `<world>` 元素内，也可以按照 Gazebo 的模型结构作为单独的文件存储到模型库，然后通过 `<include>` 元素引入到 `<world>` 元素内，由 Gazebo 在加载时根据 `<include>` 元素的子元素 `<uri>` 加载相应的实体。
> 原文：光源：光源使用 `<light>` 标签定义，Gazebo 目前支持点光源（Point）、平行光（Directional）、聚光（Spot）三种类型

```xml
</light>
```

- **精讲**：
  - 顶部 `</light>` 为第 19 页 `spotlight` 结束标签；本页其余为平行光源小节引言。

---

## 第 21 页

> 原文：光源配置项（同第 16 页表）
> 原文：平行光源：相较于点光源，平行光源需要设置光线的入射角，通过 `<direction>` 元素用欧拉角的方式设置光线入射的三个方向

```xml
<light type="directional" name="directionallight">
    <cast_shadows>true</cast_shadows>
    <light_on>true</light_on>
```

- **精讲**：
  - **原书概念勘误**：正文写“用**欧拉角**的方式设置光线入射的三个方向”——**错！** `<direction>` 实际上是一个 **3D 方向向量 `(dx, dy, dz)`**（Gazebo 会自动归一化），而不是欧拉角 `(roll, pitch, yaw)`！例如 `0 0 -1` 表示光线垂直向下射向地面（见第 22 页 `-0.5 0.1 -0.5`）。

---

## 第 22 页

> 原文：Gazebo 场景实体 _ 演员

```xml
    <visualize>true</visualize>
    <intensity>1.0</intensity>
    <diffuse>0.5 0.5 0.9 1</diffuse>
    <specular>0.3 0.3 0.9 1</specular>
    <pose>0 0 10 0 0 0</pose>
    <!-- 光衰减 -->
    <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
    </attenuation>
    <!-- 方向 -->
    <direction>-0.5 0.1 -0.5</direction>
</light>
```

- **精讲**：
  - 上半为第 21 页 `directionallight` 续代码（提示：平行光在渲染中通常忽略距离衰减 `<attenuation>`，直接对照 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L25-L31) 可见简洁写法）；标题引入下一节 `<actor>` 演员。

---

## 第 23 页

> 原文：演员也称为动画模型，是一种特殊的实体，通过 SDF 脚本命令使其具备一定的动画功能，为仿真环境增加动态效果，类似于游戏中的 NPC。演员不会受 Gazebo 物理仿真的影响，遵循预定义的运动路径，不会因重力而掉落或与其他物体碰撞，但是能够被 RGB 摄像头和雷达感知到，用于增强场景动态性。演员使用标签 `<actor>` 进行定义
> 原文：演员具备骨架动画（Skeleton Animation）和轨迹动画（Trajectory Animation）两种动画类型。骨架动画是由演员自身关节的相对运动产生，是在建模时由 COLLADA（`.dae`）或 BVH（`.bvh`）定义的。轨迹动画是让整个演员移动，通过 `<script>` 子元素在 SDF 中进行定义
> 原文：演员元素 `<actor>` 内主要包含的元素：
> - `<skin>` 元素：设置演员的模型，支持 COLLADA（`.dae`）或 BVH（`.bvh`）格式的模型
> - `<animation>` 元素：设置演员骨架的动画，支持 COLLADA（`.dae`）或 BVH（`.bvh`）格式的模型
> - `<script>` 元素：设置演员动画的循环方式，启动延时，启动控制以及移动轨迹，支持设置动画的执行效果
> 原文：温馨提示：Gazebo 本身没有提供高级的三维建模功能，但是 Gazebo 支持从多种三维模型（例如 STL，DAE 和 GLB 等格式）创建模型
> 原文：实例

```xml
<!-- model.config -->
<?xml version="1.0" ?>
<model>
    <name>human</name>
    <sdf version="1.11">model.sdf</sdf>
    <version>2.0</version>
    <author>
        <name>iwen</name>
        <email>iwenwiki@163.com</email>
    </author>
    <description>
        model template for sdf, you should copy and model this model.
    </description>
</model>
<!-- model.sdf -->
<?xml version="1.0" ?>
<sdf version="1.11">
    <actor name="my_actors">
        <pose>0 0 1.0 0 0 0</pose>
        <skin>
            <filename>model://human/meshes/walk.dae</filename>
            <scale>1.0</scale>
```

- **精讲**：
  - `<actor>` 在**动态避障测试**（如测试 Nav2 躲避行人）中非常实用！注意：因为 `<actor>` **不受物理碰撞引擎影响**，它默认会被 `gpu_lidar` 看到（需要确认具体 Gazebo 版本的 actor collision/render 行为），但不会产生物理碰撞反作用力。

---

## 第 24 页

```xml
        </skin>
        <animation name="walk">
            <filename>model://human/meshes/walk.dae</filename>
            <scale>1.0</scale>
            <interpolate_x>true</interpolate_x>
        </animation>
        <script>
            <loop>true</loop>
            <delay_start>1.0</delay_start>
            <auto_start>true</auto_start>
            <trajectory id="0" type="walk" tension="0.6">
                <waypoint>
                    <time>0</time>
                    <pose>0 0 1.0 0 0 0</pose>
                </waypoint>
                <waypoint>
                    <time>2</time>
                    <pose>2.0 0 1.0 0 0 0</pose>
                </waypoint>
                <waypoint>
                    <time>2.5</time>
                    <pose>2 0 1.0 0 0 1.57</pose>
                </waypoint>
                <waypoint>
                    <time>4</time>
                    <pose>2 2 1.0 0 0 1.57</pose>
                </waypoint>
                <waypoint>
                    <time>4.5</time>
                    <pose>2 2 1.0 0 0 3.142</pose>
                </waypoint>
                <waypoint>
                    <time>6</time>
                    <pose>0 2 1 0 0 3.142</pose>
                </waypoint>
                <waypoint>
                    <time>6.5</time>
                    <pose>0 2 1 0 0 4.72</pose>
                </waypoint>
                <waypoint>
                    <time>8</time>
                    <pose>0 0 1.0 0 0 4.72</pose>
                </waypoint>
                <waypoint>
                    <time>8.5</time>
                    <pose>0 0 1.0 0 0 0</pose>
                </waypoint>
            </trajectory>
        </script>
    </actor>
</sdf>
```

- **精讲**：
  - 看懂轨迹动画的节奏：`0→2s` 走 2m 直线 → `2→2.5s` 原地转 90° (`1.57 rad`) → `2.5→4s` 再走 2m → 走完一个 **2×2 米正方形**并在 `8.5s` 闭环回到起点，`<loop>true</loop>` 循环播放。`<interpolate_x>true</interpolate_x>` 让走路迈腿步幅与位移速度匹配，减少“太空步/脚滑”。

---

## 第 25 页

> 原文：模型创建 _ 带有贴图的 DAE 模型
> 原文：从三维模型创建
> 原文：Gazebo 本身没有提供高级的三维建模功能，但是 Gazebo 支持从多种三维模型（例如 STL，DAE 和 GLB 等格式）创建模型，从而更好的建模仿真环境。多数情况下三维模型在 Gazebo 中主要以静态模型的方式存在，向仿真场景提供视觉效果和碰撞体积两个功能，因此，只需要设置连杆 `<link>` 内 `<viusal>` 和 `<collision>` 元素的子元素 `<geometry>` 即可
> 原文：`<geometry>` 元素设置三维模型时通过子元素 `<mesh>` 进行设置，`<mesh>` 可配置的主要选项有

```xml
<!-- human.sdf -->
<?xml version="1.0" ?>
<sdf version="1.11">
    <world name="importmodel">
        <include>
            <name>model</name>
            <pose>0 0 0.5 0 0 0</pose>
            <uri>model://human</uri>
        </include>
    </world>
</sdf>
```

- **精讲**：
  - 顶部 `human.sdf` 是上一节 `<actor>` 的引入世界示例。
  - 原书拼写勘误：`<viusal>` 应为 **`<visual>`**。
  - 工程经验：如果复杂 DAE/GLB 模型面数极高（数万三角形），`<collision>` 里**尽量不要直接套用高精度 Mesh**，改用简单的 `<box>`/`<cylinder>` 包络代替，否则物理碰撞检测会卡爆！

---

## 第 26 页

> 原文：1. `<uri>` 元素：设置表示格网的三维模型的路径，即可以根据模型库设置相对路径，也可设置绝对路径，设置方法与上一节中 `<include>` 元素中的 `<uri>` 元素设置方法相同
> 原文：2. `<scale>` 元素：设置三维模型在 x，y 和 z 方向的缩放比例，格式为由空格分割的三个数字，例如 “1 2 3”，表示在 x 方向为原尺寸，在 y 方向为原尺寸的 2 倍，在 z 方向为原尺寸的 3 倍。不设置时，默认值为 “1 1 1”
> 原文：带有贴图的 DAE 模型：DAE 模型如果自带纹理只需要在模型中设置连杆的 `<visual>` 和 `<collision>` 元素中的 `<geometry>` 子元素即可

```xml
<?xml version="1.0" ?>
<sdf version="1.11">
    <model name="gazebo">
        <static>true</static>
        <link name="link">
            <visual name="visual">
                <geometry>
                    <mesh>
                        <scale>3 3 2.5</scale>
                        <uri>model://kiosk/meshes/kiosk.dae</uri>
                    </mesh>
                </geometry>
            </visual>
            <collision name="collision">
                <geometry>
                    <mesh>
                        <scale>3 3 2.5</scale>
                        <uri>model://kiosk/meshes/kiosk.dae</uri>
                    </mesh>
                </geometry>
            </collision>
        </link>
    </model>
</sdf>
```

- **精讲**：
  - 务必让 `<visual>` 和 `<collision>` 的 `<scale>` **保持完全一致**！否则你会看到机器人对着空气撞墙，或者直接穿模进物体内部。
  - 三种常用网格格式选型：**STL**（纯几何无颜色，轻巧，常用机器人连杆）；**DAE**（COLLADA，支持材质/UV 贴图/骨架）；**GLB**（二进制 glTF，单文件打包网格+PBR 贴图+动画，Gazebo Harmonic 极佳支持，见第 29 页）。

---

## 第 27 页

> 原文：模型创建 _ 指定模型的贴图
> 原文：三维模型在导出时很多情况下格网和纹理是分开的，格网内部也没有指定纹理，需要在构建 Gazebo 模型时通过 `<visual>` 元素下的 `<material>` 元素进行设置模型的颜色或纹理

```xml
<?xml version="1.0" ?>
<sdf version="1.11">
    <model name="House 1">
        <static>true</static>
        <link name="link">
            <collision name="collision">
                <geometry>
                    <mesh>
                        <uri>model://house_1/meshes/house_1.dae</uri>
                        <scale>1.5 1.5 1.5</scale>
                    </mesh>
                </geometry>
            </collision>
            <visual name="visual">
                <geometry>
                    <mesh>
                        <uri>model://house_1/meshes/house_1.dae</uri>
                        <scale>1.5 1.5 1.5</scale>
                    </mesh>
                </geometry>
                <material>
                    <pbr>
                        <metal>
                            <albedo_map>materials/textures/House_1_Diffuse.png</albedo_map>
                            <emissive_map>materials/textures/House_1_Spec.png</emissive_map>
                            <normal_map>materials/textures/House_1_Normal.png</normal_map>
                        </metal>
                    </pbr>
                </material>
            </visual>
        </link>
```

- **精讲**：
  - **课程材质小错误提示**：`House_1_Spec.png`（高光/Specular 贴图）被填进了 **`<emissive_map>`（自发光贴图）**！这会导致房子高光处像灯泡一样在黑暗中自发光。在 PBR `metal` 工作流里，通常只填 `albedo_map`（底色）、`normal_map`（法线凹凸）、`roughness_map`（粗糙度）或 `metalness_map`（金属度）。

---

## 第 28 页

> 原文：`<material>` 元素用于设置连杆 `<link>` 的外观 `<visual>` 的颜色或纹理
> 原文：设置颜色：可以设置环境光 `<ambient>`，散射光 `<diffuse>` 和镜面光 `<specular>` 三个值
> 原文：设置纹理贴图：目前 Gazebo 支持 PBR（Physically Based Rendering）中的 `metal` 纹理贴图，通过 `<albedo_map>`，`<emissive_map>` 和 `<normal_map>` 等元素设置着色的纹理，元素内的值都指向相应的纹理图片。纹理图像推荐使用 PNG 格式
> 原文：模型创建 _ 带有光照和纹理效果的 GLB 模型

```xml
    </model>
</sdf>
<material>
    <ambient>1.0 0.0 0.3 1</ambient>
    <diffuse>1.0 0.0 0.3 1</diffuse>
    <specular>1.0 0.0 0.3 1</specular>
</material>
<material>
    <pbr>
        <metal>
            <albedo_map>materials/textures/House_1_Diffuse.png</albedo_map>
            <emissive_map>materials/textures/House_1_Spec.png</emissive_map>
            <normal_map>materials/textures/House_1_Normal.png</normal_map>
        </metal>
    </pbr>
</material>
```

- **精讲**：
  - **Classic Gazebo 差异**：Classic Gazebo 11 常依赖 OGRE `.material` 脚本（`<script><uri>...`）；**Gazebo Harmonic（OGRE2）已全面转向 SDF `<pbr><metal>` 写法**，旧版 `<script>` 经常失效变成全白模型！

---

## 第 29 页

> 原文：相对于 DAE 和 STL 等三维模型格式，GLB 格式的文件不仅能包含三维模型，还能包含纹理和动画等信息，将三维模型的所有信息存储在一个文件中。使用 GLB 格式创建模型十分方便
> 原文：只需要将 `<collision>` 和 `<visual>` 中 `<geometry>` 元素内的 `<mesh>` 的 `<uri>` 设置为 GLB 文件的路径即可

```xml
<?xml version="1.0"?>
<sdf version="1.11">
    <model name="naruto">
        <link name="body">
            <inertial auto="true">
                <density>1000</density>
            </inertial>
            <collision name="collision1">
                <geometry>
                    <mesh> 
                        <uri>models://statu_naruto/mesh.glb</uri>
                    </mesh>
                </geometry>
            </collision>
            <visual name="visual1">
                <geometry>
                    <mesh> 
                        <uri>models://statu_naruto/mesh.glb</uri>
                    </mesh>
                </geometry>
            </visual>
        </link>
    </model>
</sdf>
<?xml version="1.0" ?>
<sdf version="1.11">
    <world name="importmodel">
        <include>
            <name>house</name>
            <pose>0 0 0.7 1.57 -1.57 0</pose>
            <uri>model://naruto</uri>
        </include>
    </world>
</sdf>
```

- **精讲**：
  - **课程真实 Bug 警告**：第 11/17 行写了 **`models://statu_naruto/mesh.glb`（多了一个 `s`！）**！SDF 规范只识别单数 **`model://`**，照抄会报找不到网格文件！正确应为 `model://statu_naruto/mesh.glb`（或按实际目录名 `model://naruto/mesh.glb`）。
  - 另外提醒第 7.3 章 p.17 提到的限制：`ros-jazzy-sdformat-urdf` 在 RViz2 中只支持基本几何体 + **STL/DAE**，不支持 GLB（所以 GLB 更适合纯环境装饰物，机器人本体优先用 STL/DAE）。

---

## 第 30 页

> 原文：模型创建 _ 几何体
> 原文：除了引入模型外，Gazebo 也支持几种简单的几何体：长方体 `<box>`、平面 `<plane>`、球体 `<sphere>`、圆柱 `<cylinder>`、圆锥 `<cone>`、椭球 `<ellipsoid>`、胶囊 `<capsule>`、自定义多边形 `<polylines>`
> 原文：基本环境

```xml
<?xml version='1.0'?>
<sdf version='1.11'>
    <world name="shapes">
        <!-- model -->
        <light name='sun' type='directional'>
            <pose>0 0 10 0 0 0</pose>
            <cast_shadows>true</cast_shadows>
            <intensity>1</intensity>
            <direction>-0.5 0.10000000000000001 -0.90000000000000002</direction>
            <diffuse>0.800000012 0.800000012 0.800000012 1</diffuse>
```

- **精讲**：
  - 勘误：列表里写作 `<polylines>`（复数），实际 SDF 标签是**单数 `<polyline>`**（见第 35 页代码）。
  - `cone` / `ellipsoid` / `capsule` 是 SDF 1.7+ 新增的几何体，在老版 Classic Gazebo 或 URDF 中并不原生支持！

---

## 第 31 页

> 原文：长方体 `<box>`：通过 `<size>` 设置长方体的长、宽和高
> 原文：平面 `<plane>`：表示没有高度的二维平面，常用于表示地面，通过 `<normal>` 设置平面的法线方向，通过 `<size>` 设置平面的长和宽

```xml
            <specular>0.200000003 0.200000003 0.200000003 1</specular>
            <attenuation>
                <range>1000</range>
                <linear>0.01</linear>
                <constant>0.90000000000000002</constant>
                <quadratic>0.001</quadratic>
            </attenuation>
            <spot>
                <inner_angle>0</inner_angle>
                <outer_angle>0</outer_angle>
                <falloff>0</falloff>
            </spot>
        </light>
    </world>
</sdf>
<model name='box'>
    <pose>0 0 0.5 0 0 0</pose>
    <link name='box_link'>
        <collision name='box_collision'>
            <geometry>
                <box>
                    <size>1 1 1</size>
                </box>
            </geometry>
        </collision>
        <visual name='box_visual'>
            <geometry>
                <box>
                    <size>1 1 1</size>
                </box>
            </geometry>
            <material>
                <ambient>1 0 0 1</ambient>
                <diffuse>1 0 0 1</diffuse>
                <specular>1 0 0 1</specular>
            </material>
        </visual>
    </link>
</model>
```

- **精讲**：
  - 记住几何体原点永远在**几何中心**！所以高 `1` 的立方体想正好贴在 `z=0` 地面上，`<pose>` 的 `z` 必须设成 `0.5`（一半高度）。

---

## 第 32 页

> 原文：球体 `<sphere>`：通过 `<radius>` 设置球体的半径

```xml
<model name="ground_plane">
    <link name="link">
        <collision name="collision">
            <geometry>
                <plane>
                    <normal>0 0 1</normal>
                    <size>100 100</size>
                </plane>
            </geometry>
        </collision>
        <visual name="visual">
            <geometry>
                <plane>
                    <normal>0 0 1</normal>
                    <size>100 100</size>
                </plane>
            </geometry>
            <material>
                <ambient>0.8 0.8 0.8 1</ambient>
                <diffuse>0.8 0.8 0.8 1</diffuse>
                <specular>0.8 0.8 0.8 1</specular>
            </material>
        </visual>
    </link>
</model>
<model name='sphere'>
    <pose>0 1.5 0.5 0 0 0</pose>
    <link name='sphere_link'>
        <collision name='sphere_collision'>
            <geometry>
                <sphere>
                    <radius>0.5</radius>
                </sphere>
            </geometry>
        </collision>
        <visual name='cylinder_visual'>
            <geometry>
                <sphere>
                    <radius>0.5</radius>
                </sphere>
            </geometry>
            <material>
                <ambient>0 0 1 1</ambient>
                <diffuse>0 0 1 1</diffuse>
                <specular>0 0 1 1</specular>
            </material>
        </visual>
    </link>
</model>
```

- **精讲**：
  - **课程真实坑点**：`ground_plane` 漏写了 **`<static>true</static>`**！放进带物理引擎的世界后地面会受重力直接往下掉（应补上 `<static>true</static>`，对照第 17 / 41 / 58 页）。
  - 小命名笔误：`sphere` 里的 `<visual>` 误命名为 `cylinder_visual`（不影响运行，但可读性差）。

---

## 第 33 页

> 原文：圆柱 `<cylinder>`：通过 `<radius>` 设置底面的半径，通过 `<length>` 设置圆柱高度
> 原文：圆锥 `<cone>`：通过 `<radius>` 设置底面的半径，通过 `<length>` 设置圆锥高度

```xml
<model name='cylinder'>
    <pose>0 -1.5 0.5 0 0 0</pose>
    <link name='cylinder_link'>
        <collision name='cylinder_collision'>
            <geometry>
                <cylinder>
                    <radius>0.5</radius>
                    <length>1</length>
                </cylinder>
            </geometry>
        </collision>
        <visual name='cylinder_visual'>
            <geometry>
                <cylinder>
                    <radius>0.5</radius>
                    <length>1</length>
                </cylinder>
            </geometry>
            <material>
                <ambient>0 1 0 1</ambient>
                <diffuse>0 1 0 1</diffuse>
                <specular>0 1 0 1</specular>
            </material>
        </visual>
    </link>
</model>
<model name='cone'>
    <pose>0 4.5 0.5 0 0 0</pose>
    <link name='cone_link'>
        <collision name='cone_collision'>
            <geometry>
                <cone>
                    <radius>0.5</radius>
                    <length>1</length>
                </cone>
            </geometry>
        </collision>
        <visual name='cone_visual'>
            <geometry>
                <cone>
```

- **精讲**：
  - **提醒**：SDF `<cylinder>` 默认竖立（轴线沿 **Z 轴**）！所以拿它当小车轮子时，必须绕 X 轴旋转 90°（`<pose degrees="true">... 90 0 0</pose>`，见第 87 页）。

---

## 第 34 页

> 原文：椭球 `<ellipsoid>`：通过 `<radii>` 设置椭球体在 x，y 和 z 方向上的半径
> 原文：胶囊 `<capsule>`：通过 `<radius>` 设置其截面半径，`<length>` 设置胶囊体中部圆柱体的长度

```xml
                    <radius>0.5</radius>
                    <length>1</length>
                </cone>
            </geometry>
            <material>
                <ambient>1 0.469999999 0 1</ambient>
                <diffuse>1 0.469999999 0 1</diffuse>
                <specular>1 0.469999999 0 1</specular>
            </material>
        </visual>
    </link>
</model>
<model name='ellipsoid'>
    <pose>0 3 0.5 0 0 0</pose>
    <link name='ellipsoid_link'>
        <collision name='ellipsoid_collision'>
            <geometry>
                <ellipsoid>
                    <radii>0.2 0.3 0.5</radii>
                </ellipsoid>
            </geometry>
        </collision>
        <visual name='ellipsoid_visual'>
            <geometry>
                <ellipsoid>
                    <radii>0.2 0.3 0.5</radii>
                </ellipsoid>
            </geometry>
            <material>
                <ambient>1 0 1 1</ambient>
                <diffuse>1 0 1 1</diffuse>
                <specular>1 0 1 1</specular>
            </material>
        </visual>
    </link>
</model>
<model name='capsule'>
    <pose>0 -3 0.5 0 0 0</pose>
    <link name='capsule_link'>
```

- **精讲**：
  - 注意 `<capsule>` 的总高度 = `length + 2 * radius`（这里是 `0.6 + 2 * 0.2 = 1.0 m`，所以 `z=0.5` 正好贴地）。

---

## 第 35 页

> 原文：自定义多边形 `<polylines>`：通过设置一系列相互连接的 `<point>` 构成多边形，通过设置 `<height>` 指定多边形向上拉伸的高度

```xml
    <collision name='capsule_collision'>
        <geometry>
            <capsule>
              <radius>0.2</radius>
              <length>0.6</length>
            </capsule>
        </geometry>
    </collision>
    <visual name='capsule_visual'>
        <geometry>
            <capsule>
              <radius>0.2</radius>
              <length>0.6</length>
            </capsule>
        </geometry>
        <material>
            <ambient>1 1 0 1</ambient>
            <diffuse>1 1 0 1</diffuse>
            <specular>1 1 0 1</specular>
        </material>
    </visual>
    </link>
    </model>
<model name='pentagon'>
    <pose>0 -4 0 0 0 0</pose>
    <link name='pentagon_link'>
        <collision name='pentagon_collision'>
            <geometry>
                <polyline>
                    <point>-0.3 0.5</point>
                    <point>0.3 0.3</point>
                    <point>0.3 -0.3</point>
                    <point>-0.3 -0.5</point>
                    <point>-0.5 0</point>
                    <height>0.5</height>
                </polyline>
            </geometry>
        </collision>
        <visual name='pentagon_visual'>
            <geometry>
                <polyline>
                    <point>-0.3 0.5</point>
                    <point>0.3 0.3</point>
                    <point>0.3 -0.3</point>
                    <point>-0.3 -0.5</point>
                    <point>-0.5 0</point>
                    <height>0.5</height>
                </polyline>
            </geometry>
            <material>
```

- **精讲**：
  - **`<polyline>`** 是快速画 L 型房间墙体、梯形斜坡的轻量神器（注意：标签是单数 `<polyline>`，且顶点须按逆时针或顺时针顺序给出，不要自相交叉！）。

---

## 第 36 页

> 原文：模型创建 _ 建模简易桌子
> 原文：Gazebo 模型的一个连杆 `<link>` 元素能够支持多个 `<visual>` 和 `<collision>` 子元素，从而可以将多个几何体结合，从而形成一些外观复杂的模型，并且通过纹理贴图也可以从简单的几何体创建具有仿真意义的模型
> 原文：一张简易桌子由桌面和 4 条桌腿构成，桌面和桌腿是固定在一起的，理论上不会发生相对运动，因此，可以将桌面和 4 条桌腿看作是一个连杆，而且都可以认为是长方体，只需要将这些长方体放置到合适的位置固定在一起即可

```xml
                <ambient>0 0.3 1 1</ambient>
                <diffuse>0 0.3 1 1</diffuse>
                <specular>0 0.3 1 1</specular>
            </material>
        </visual>
    </link>
</model>
<?xml version="1.0"?>
<sdf version="1.11">
    <model name="simpletable">
        <static>true</static>
        <link name="body">
            <inertial auto="true">
                <density>1000</density>
            </inertial>
            <collision name="tabletopc">
                <pose>0 0 0.98 0 0 0</pose>
```

- **精讲**：
  - **好习惯**：没有相对运动的刚体零件尽量合并到**同一个 `<link>`** 下用多个 `<visual>`/`<collision>` 摆放 `<pose>`，避免堆砌无谓的 `fixed` 关节（计算更快、TF 树更干净）。

---

## 第 37 页

```xml
                <geometry>
                    <box>
                        <size>1 2 0.04</size>
                    </box>
                </geometry>
            </collision>
            <visual name="tabletopv">
                <pose>0 0 0.98 0 0 0</pose>
                <geometry>
                    <box>
                        <size>1 2 0.04</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0.6 0.6 1.0 1</ambient>
                    <diffuse>0.6 0.6 1.0 1</diffuse>
                    <specular>0.6 0.6 1.0 1</specular>
                </material>
            </visual>
            <!--legs-->
            <collision name="leg1c">
                <pose>-0.45 -0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
            </collision>
            <visual name="leg1v">
                <pose>-0.45 -0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0.0 1.0 1.0 1</ambient>
                    <diffuse>0.0 1.0 1.0 1</diffuse>
                    <specular>0.0 1.0 1.0 1</specular>
                </material>
            </visual>
            <collision name="leg2c">
                <pose>-0.45 0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
            </collision>
            <visual name="leg2v">
                <pose>-0.45 0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0.0 1.0 1.0 1</ambient>
                    <diffuse>0.0 1.0 1.0 1</diffuse>
                    <specular>0.0 1.0 1.0 1</specular>
                </material>
```

- **精讲**：
  - 核对几何尺寸（养成心算 Z 坐标的好习惯）：桌腿高 `0.96` 中心在 `z=0.48`（底 `0.00`、顶 `0.96`）；桌面厚 `0.04` 中心在 `z=0.98`（底 `0.96`、顶 `1.00`），严丝合缝！桌腿 XY `±0.45, ±0.95` 内缩于桌面 `1×2`（`±0.5, ±1.0`），美观稳固。

---

## 第 38 页

```xml
            </visual>
            <collision name="leg3c">
                <pose>0.45 -0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
            </collision>
            <visual name="leg3v">
                <pose>0.45 -0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0.0 1.0 1.0 1</ambient>
                    <diffuse>0.0 1.0 1.0 1</diffuse>
                    <specular>0.0 1.0 1.0 1</specular>
                </material>
            </visual>
            <collision name="leg4c">
                <pose>0.45 0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
            </collision>
            <visual name="leg4v">
                <pose>0.45 0.95 0.48 0 0 0</pose>
                <geometry>
                    <box>
                        <size>0.04 0.04 0.96</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0.0 1.0 1.0 1</ambient>
                    <diffuse>0.0 1.0 1.0 1</diffuse>
                    <specular>0.0 1.0 1.0 1</specular>
                </material>
            </visual>
        </link>
    </model>
</sdf>
```

- **精讲**：
  - 另外记住：激光雷达若安装在小车 `z=0.2 m` 高度，它**只能扫到 4 条细桌腿**，扫不到 `z=0.98 m` 的桌面！真实项目做室内建图/避障时，需要格外留意这类“悬空桌面/玻璃门/低矮门槛”。

---

## 第 39 页

> 原文：模型创建 _ 建模饮料瓶
> 原文：Gazebo 模型的一个连杆 `<link>` 元素能够支持多个 `<visual>` 和 `<collision>` 子元素，从而可以将多个几何体结合，从而形成一些外观复杂的模型，并且通过纹理贴图也可以从简单的几何体创建具有仿真意义的模型
> 原文：饮料瓶在形状上为一个圆柱体，而外观上只需要进行贴图即可
> 原文：建模饮料瓶只需要在圆柱体上贴上纹理即可

```xml
<?xml version="1.0" ?>
<sdf version="1.11">
  <model name="beer">
    <link name="link">
      <pose>0 0 0.115 0 0 0</pose>
      <inertial auto="true">
        <density>1000</density>
      </inertial>
      <collision name="collision">
        <geometry>
          <cylinder>
            <radius>0.055000</radius>
            <length>0.230000</length>
          </cylinder>
        </geometry>
      </collision>
      <visual name="visual">
        <geometry>
          <cylinder>
            <radius>0.055000</radius>
            <length>0.230000</length>
          </cylinder>
        </geometry>
        <!-- 材质的总标签，包含所有材质相关属性 -->
        <material>
          <!-- 漫反射颜色，决定模型被光照射后的主要颜色。这里是白色（1.0 1.0 1.0 1.0） -->
          <diffuse>1.0 1.0 1.0 1.0</diffuse>
          <!-- 镜面反射颜色，影响高光效果。这里为黑色（0.0 0.0 0.0 1.0），表示没有高光。 -->
          <specular>0.0 0.0 0.0 1.0</specular>
          <!-- 物理基础渲染设置，使材质更真实 -->
          <pbr>
```

- **精讲**：
  - 饮料瓶高 `0.23 m`，因此 `<pose>` 设为 `0.115`（正好贴地），密度设为水密度 `1000 kg/m^3`（总质量约 `2.18 kg` 略偏重，但很稳）。

---

## 第 40 页

> 原文：模型创建 _ 建模地面
> 原文：地面通常是一个平面，为其他模型提供支撑。在许多场景中，可以通过对地面增加纹理形成特定的环境，用于车辆的导航等
> 原文：一个具有环形轨迹的平面，后续可用于车辆的视觉导航

```xml
            <metal>
              <!-- 反照率贴图，决定模型的基础颜色纹理，这里引用了 beer.png。 -->
              <albedo_map>model://beer/beer.png</albedo_map>
              <!-- 自发光贴图，决定模型哪些区域会发光，也引用了 beer.png。 -->
              <emissive_map>model://beer/beer.png</emissive_map>
            </metal>
          </pbr>
        </material>
      </visual>
    </link>
  </model>
</sdf>
```

```xml
<?xml version="1.0"?>
<sdf version="1.11">
```

- **精讲**：
  - 提示：`beer` 把 `beer.png` 同时填给 `<emissive_map>`，会让瓶子自己发光不受阴影影响——教学展示清晰，但做逼真光照/视觉检测泛化训练时应删掉 `<emissive_map>`！

---

## 第 41 页

```xml
  <model name="roadplane">
  <static>true</static>
    <link name="link">
      <collision name="collision">
        <geometry>
          <plane>
            <normal>0 0 1</normal>
            <size>50 30</size>
          </plane>
        </geometry>
        <!-- 定义碰撞体的表面物理属性 -->
        <surface>
          <!-- 摩擦力设置 -->
          <friction>
            <!-- 使用 ODE 物理引擎的摩擦参数 -->
            <ode>
              <!-- 主方向摩擦系数，值越大摩擦越大 -->
              <mu>100</mu>
              <!-- 副方向摩擦系数，控制垂直于主方向的摩擦力 -->
              <mu2>50</mu2>
            </ode>
          </friction>
        </surface>
      </collision>
      <visual name="visual">
        <!-- 设置该物体不产生阴影 -->
        <cast_shadows>false</cast_shadows>
        <geometry>
          <!-- 指定该物体为平面 -->
          <plane>
            <!-- 平面的法向量，0 0 1 表示平面朝上的方向（z 轴正方向） -->
            <normal>0 0 1</normal>
            <!-- 平面的尺寸，宽为 50，长为 30（单位为米） -->
            <size>50 30</size>
          </plane>
        </geometry>
        <!-- 材质 -->
        <material>
          <!-- 漫反射颜色 这里是白色（RGBA） -->
          <diffuse>1.0 1.0 1.0 1.0</diffuse>
          <!-- 镜面反射颜色，影响高光效果。这里为黑色 -->
          <specular>0.0 0.0 0.0 1.0</specular>
          <!-- 物理基础渲染设置，使材质更真实 -->
          <pbr>
            <metal>
              <!-- 反照率贴图，决定模型的基础颜色纹理 -->
              <albedo_map>model://raceroadplane/bg.png</albedo_map>
            </metal>
          </pbr>
        </material>
      </visual>
    </link>
  </model>
</sdf>
```

- **精讲**：
  - 注意摩擦系数：地面 `<mu>100</mu>`、`mu2=50` 极大，确保差速轮不打滑（正常项目如 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L44-L48) 一般设 `mu=1.0, mu2=1.0`；若万向球轮摩擦过大则会原地转不动，所以需要单独降低球轮的 `mu/mu2`！）。
  - 另外看 `roadplane` 的 `model.sdf` 贴图路径是 `model://raceroadplane/bg.png`，这意味着它在模型库里的文件夹必须叫 `raceroadplane`。

---

## 第 42 页

> 原文：机器人仿真 _ 关节
> 原文：机器人是一种内部存在相对运动部件的模型。与前面介绍的静态模型只需要一个连杆不同，机器人内部存在相对运动，因此，一个机器人通常会拥有多个连杆 `<link>`，并且要通过关节 `<joint>` 将多个连杆组合在一起。关节在机器人内部的作用是提供连杆间的相对运动，例如人体的各部分主要就是依靠关节的转动来活动的
> 原文：关节为机器人内部的运动提供了约束。机器人的关节 `<joint>` 元素支持设置 `type` 属性为以下几种关节类型：
> - `continuous`：在一个固定轴上可连续转动的关节，不提供当前关节的角度
> - `revolute`：在一个固定轴上具有转动范围的关节，能够提供当前关节的角度
> - `revolute2`：在两个转轴上都能够转动的关节，此种类型的关节不常使用
> - `prismatic`：沿着一个轴能够在一定范围内移动的关节，是最常用的一种关节
> - `fixed`：固定关节，具有 0 自由度，将两个连杆刚性连接在一起
> - `ball`：球窝关节，具有两个自由度
> 原文：关节 `<joint>` 元素可以配置的子元素参数有
> - `<pose>`：设置关节坐标的位置
> - `<parent>`：关节父连杆的名称
> - `<child>`：关节子连杆的名称

```xml
<joint name='motor' type='revolute'>
...
</joint>
```

- **精讲**：
  - **原书 3 处概念勘误（务必纠正！）**：
    1. **`ball`（球窝关节）** 实际上有 **3 个旋转自由度**（Roll/Pitch/Yaw），万向节（`universal`）才是 2 个自由度！
    2. **`continuous`** 只是**没有角度上下限**（适合车轮），在仿真/ROS 2 `/joint_states` 里依然会正常发布当前角度（不是“不提供”）。
    3. **`prismatic`** 是直线导轨/升降柱等平移关节（很常用，但车轮用 `continuous`、机械臂用 `revolute`、传感器用 `fixed` 同样是最常用关节）。

---

## 第 43 页

> 原文：`<axis>`：对于转动关节来说是转动的轴，对于移动关节来说是移动的轴。通过子元素 `<xyz>` 设置轴的朝向
> 原文：`<limit>`：是 `<axis>` 的子元素，设置关节的约束，其包括以下子元素
> - `<effort>`：可施加在关节上最大的力或力矩
> - `<lower>`：关节位置下限，当是转动关节时，表示弧度；当是移动关节时，表示米
> - `<upper>`：关节位置上限，含义与 `<lower>` 元素相同
> - `<velocity>`：关节的最大移动速度
> 原文：JointController 控制器

```xml
<joint name='motor' type='revolute'>
    <pose>0.0 0.0 1.0 0 0 0</pose>
    <parent>base</parent>
    <child>child</child>
    <axis>
        <xyz>0 0 1</xyz> 
        <limit>
            <effort>100.0</effort>
            <!-- 最小的数字 -->
            <lower>-1.79769e+308</lower> 
            <!-- 最大的数字 -->
            <upper>1.79769e+308</upper> 
            <velocity>3.0</velocity>
        </limit>
    </axis>
</joint>
```

- **精讲**：
  - `-1.79769e+308` / `1.79769e+308` 是 IEEE 754 `double` 双精度浮点极限，SDF 常把 `revolute` 配成这样来等价表达无限旋转的 `continuous` 关节（避免部分插件或导出器对 `continuous` 兼容不良）。

---

## 第 44 页

> 原文：关节并不能在仿真时真的活动，关节的运动需要由控制关节的系统来提供。这些驱动关节运动的系统又可分为通用的关节控制插件和专用的关节控制插件。
> 原文：通用关节控制插件主要有：`JointController`、`JointPositionController`、`JointTractoryController`
> 原文：而专用控制插件主要用于特殊机器人的驱动，如 `DiffDrive`，`DetachableJoint`，`Thruster` 和 `JointStatePublisher` 等近二十多种
> 原文：`JointController` 是一种控制关节速度的控制器，一个 `JointController` 只能控制一个关节，当一个机器人需要控制多个关节的运动时，需要为每个关节添加一个该控制器
> 原文：`JointController` 支持两种模式，一种是速度模式，可以直接设置理想的关节运动速度，也就是使关节运动的速度恒定，不会出现关节运动开始时的加速和结束时的减速；另一种是力模式，通过 PID 控制器来调节力或力矩使关节达到设定的速度，更符合真实物理规律。
> 原文：温馨提示：`PID(Proportion Integration Differentiation，比例-积分-微分)` 控制器是一种经典的控制算法，广泛应用于温度、无人机飞行姿态、速度和力/力矩控制等
> 原文：`JointController` 控制器可供设置的子元素和参数：
> - `<joint_name>`：被控关节的名称，必须的参数。可以使用多个 `<joint_name>` 标签来一次性添加多个具有相同运动方式的关节
> - `<use_force_commands>`：当设置为 `true` 时将关节设置为力模式。如果该参数不设置或设置为 `false` 时将使用速度模式
> - `<use_actuator_msg>`：当设置为 `true` 时，将启用进行关节速度控制的执行器消息。从而可以使用一个话题一次性控制多个机器人关节，为同时控制多个关节提供便利。执行器消息是一个包含位置、速度和归一化命令的浮点数数组。每个关节通过 `<actuator_number>` 设置其在执行器中的索引，当 `<topic>` 或 `<sub_topic>` 元素没有设置时，使用默认话题名 `/actuators`
> - `<actuator_number>`：当启用 `<use_actuator_msg>` 时，用于设置该关节在执行器消息中的索引号。关节通过索引号来获取执行器消息中本关节的运动速度指令。每个关节的索引号不能相同
> - `<topic>`：设置接收关节速度控制的话题名称。不设置时，采用默认话题名称 `/model/<model_name>/joint/<joint_name>/cmd_vel`
> - `<sub_topic>`：设置接收关节速度控制的副话题名称。当不设置 `<topic>` 时将会产生一个名为 `/model/<model_name>/<sub_topic>` 的默认话题
> - `<initial_velocity>`：设置关节的初始速度，对于移动关节速度单位是 m/s，对于转动关节速度是 rad/s
> 原文：当 `JointController` 为速度模式时，只需要设置上述参数，而当 `JointController` 为力模式时，需要设置以下额外的 PID 参数：
> - `<p_gain>`：代表比例增益（Proportional Gain），控制输出与当前误差成正比。默认值为 1
> - `<i_gain>`：代表积分增益（Integral Gain），用于消除稳态误差，累积过去的误差。默认值为 0
> - `<d_gain>`：代表微分增益（Derivative Gain），预测未来误差变化，提升系统稳定性。默认值为 0
> - `<i_max>`：代表积分的上限，当误差过大时，可以防止积分过饱和。默认值为 1
> - `<i_min>`：代表积分的下限，确保积分不会低于此值。默认值为 -1
> - `<cmd_max>`：PID 输出的最大值，限制了控制信号的上限。默认值为 1000
> - `<cmd_min>`：PID 输出的最小值，限制了控制信号的下限。默认值为 -1000
> - `<cmd_offset>`：PID 的命令偏差（前馈），用于改善系统的响应。默认值为 0

- **精讲**：
  - **两处原书拼写/表述问题**：
    1. `JointTractoryController` 漏了 `jec`，正确类名是 **`JointTrajectoryController`**（p.47/50/51/52/55 同错）。
    2. 上段说“一个 `JointController` 只能控制一个关节”，下段又说“可以使用多个 `<joint_name>` 标签”——其实**可以挂多个同速关节（同步转速）**，要各自独立控速才需多个插件实例（或开启 `<use_actuator_msg>`）。

---

## 第 45 页

> 原文：配置动态模型库
> 原文：将文件夹 `gz_robots` 作为动态模型库添加到 Gazebo 中。首先，打开 `.bashrc` 文件
> 原文：然后，向 `.bashrc` 文件内部添加环境变量 `GZ_SIM_RESOURCE_PATH`，并设置其值为 `gz_robots` 文件夹的路径
> 原文：保存退出后，在终端里重新加载 `.bashrc` 文件
> 原文：转盘实例
> 原文：通过一个转台的例子来展示 `JointController` 控制器的用法。类似于餐厅中的圆形转盘，转台有一个底座，以及由底座支撑的能够旋转的台面。转台的底座和台面之间就是一个能够旋转的关节，同时底座需要固定在地面，因此，转台可以看作是具有一个活动关节和一个固定关节的“机器人”

```bash
code ~/.bashrc
export GZ_SIM_RESOURCE_PATH=~/gazebo_models:~/gz_models:~/gz_robots
source ~/.bashrc
```

```xml
<?xml version="1.0"?>
<sdf version="1.11">
    <model name='roundtable'>
        <static>false</static>
        <pose>0.0 0.0 0.01 0 0 0</pose>
        <link name='base'>
            <inertial auto="true">
                <density>500</density>
            </inertial>
            <collision name='collision'>
                <geometry>
                    <box>
                        <size>0.02 0.02 0.02</size>
                    </box>
                </geometry>
            </collision>
            <visual name='visual'>
                <geometry>
                    <box>
                        <size>0.02 0.02 0.02</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0 1 0 1</ambient>
                    <diffuse>0 1 0 1</diffuse>
                    <specular>0 1 0 1</specular>
                </material>
            </visual>
        </link>
        <link name='roundpad'>
            <pose>0.0 0.0 0.04 0 0 0</pose>
```

- **精讲**：
  - 记住要把模型底座“钉死在地上”又让上面关节能转，技巧是：**`<static>false</static>`**（整个模型不能静态）+ 加一条 `<joint type="fixed">` 把 `<parent>world</parent>` 接到 `<child>base</child>`（见第 46 页）。

---

## 第 46 页

> 原文：`JointController` 中的话题 `/speed` 可以用于控制关节改变通过话题改变转台的速度。通过话题将转台的速度设置为 `3rad/s`

```xml
            <inertial auto="true">
                <density>1500</density>
            </inertial>
            <collision name='collision'>
                <geometry>
                    <cylinder>
                        <radius>0.5</radius>
                        <length>0.05</length>
                    </cylinder>
                </geometry>
            </collision>
            <visual name='visual'>
                <geometry>
                    <cylinder>
                        <radius>0.5</radius>
                        <length>0.05</length>
                    </cylinder>
                </geometry>
                <material>
                    <pbr>
                        <metal>
                            <albedo_map>bg.jpg</albedo_map>
                            <emissive_map>bg.jpg</emissive_map>
                        </metal>
                    </pbr>
                </material>
            </visual>
        </link>
        <joint name='motor' type='revolute'>
            <pose relative_to='roundpad' />
            <parent>base</parent>
            <child>roundpad</child>
            <axis>
                <xyz expressed_in='roundpad'>0 0 1</xyz> 
                <limit>
                    <effort>100.0</effort>
                    <lower>-1.79769e+308</lower>   
                    <upper>1.79769e+308</upper>  
                    <velocity>3.0</velocity> 
                </limit>
            </axis>
        </joint>
        <joint name='wj' type='fixed'>
            <parent>world</parent>
            <child>base</child>
        </joint>
        <!-- Velocity mode -->
        <plugin
                filename="gz-sim-joint-controller-system"
                name="gz::sim::systems::JointController">
            <joint_name>motor</joint_name>
            <initial_velocity>0.3</initial_velocity>
            <topic>/speed</topic>
        </plugin>  
    </model>
</sdf>
```

- **精讲**：
  - `<pose relative_to='roundpad' />` 与 `<xyz expressed_in='roundpad'>0 0 1</xyz>` 是 SDF 1.7+ 的“显式参考系”语法，比老版更容易避免坐标旋转错位！
  - 注意 `<velocity>3.0</velocity>` 限制了电机最高转速为 `3.0 rad/s`；即使后面往 `/speed` 发 `10`，它也只会跑到 `3.0`。

---

## 第 47 页

> 原文：`JointPositionController` 控制器
> 原文：通用关节控制插件主要有：`JointController`、`JointPositionController`、`JointTractoryController`
> 原文：`JointPositionController` 是一种关节位置控制器，用于控制一个具有一个自由度的关节位置（可以是角度也可是距离）。`JointPositionController` 控制器支持两种模式，一种是能够以恒定的速度令关节精确地到达指定位置的理想模式，另一种是使用 PID 控制器的力模式令关节到达指定位置，力模式更符合实际，相对也更复杂
> 原文：为模型添加 `JointPositionController` 插件时需要将其做为模型的子元素

```bash
gz topic -t /speed -m gz.msgs.Double -p "data: 3"
```

- **精讲**：
  - **版本 CLI 差异**：Gazebo Harmonic 用 **`gz topic -t /speed -m gz.msgs.Double -p "data: 3"`**；Ignition Fortress 用 `ign topic -t /speed -m ignition.msgs.Double -p "data: 3"`；Classic Gazebo 11 则没有统一的 `gz topic` + protobuf 控制器用法。
  - 拼写提示：`JointTractoryController` → `JointTrajectoryController`。

---

## 第 48 页

> 原文：`JointPositionController` 控制器支持设置的子元素：
> - `<joint_name>`：被控关节的名称，必须的参数。可以使用多个 `<joint_name>` 标签来一次性添加多个具有相同运动方式的关节
> - `<joint_index>`：所控制关节的轴编号。默认值是 0，表示控制关节的第 0 个轴，轴的编号是由 `<joint_name>` 所确定的 `<joint>` 元素内设置的
> - `<use_actuator_msg>`：当设置为 `true` 时，将启用关节位置控制的执行器消息，含义与 `JointController` 控制器的同名参数相同
> - `<actuator_number>`：当启用 `<use_actuator_msg>` 时，用于设置该关节在执行器消息中的索引号
> - `<p_gain>`：PID 的比例增益值，可选设置，默认值是 1
> - `<i_gain>`：PID 的积分增益值，可选设置，默认值是 0.1
> - `<d_gain>`：PID 的微分增益值，可选设置，默认值是 0.01
> - `<i_max>`：PID 的积分上限，可选设置，默认值是 1
> - `<i_min>`：PID 的积分下限，可选设置，默认值是 1
> - `<cmd_max>`：PID 输出的最大值，可选设置，默认值是 1000
> - `<cmd_min>`：PID 输出的最小值，可选设置，默认值是 -1000
> - `<cmd_offset>`：PID 输出命令的偏移量，可选设置，默认值是 0
> - `<use_velocity_commands>`：绕过 PID 控制，创建一个理想的位置控制器
> - `<topic>`：设置控制关节位置的话题名称。默认值是 `/model/<model_name>/joint/<joint_name>/<joint_index>/cmd_pos`
> - `<sub_topic>`：设置接收关节位置控制的副话题名称。当不设置 `<topic>` 时将会产生一个格式为 `/model/<model_name>/<sub_topic>` 的话题
> - `<initial_position>`：设置关节的初始位置，可选参数，默认值是 0
> 原文：滑台实例：通过一个滑台的例子来展示 `JointPositionController` 控制器的用法。滑台有一个底座，以及底座支撑的能够滑动的滑块。滑台的底座和滑块之间就是一个平移的关节，同时底座需要固定在地面，因此，滑台可以看作是具有一个活动关节和一个固定关节的“机器人”

```xml
<model>
    (此处省略<link>，<joint>等元素)
    <plugin
            filename="gz-sim-joint-position-controller-system"
            name="gz::sim::systems::JointPositionController">
        <joint_name>motor</joint_name>
        <use_velocity_commands>true</use_velocity_commands>
        <initial_position>0.5</initial_position>
        <topic>setpose</topic>
    </plugin>
</model>
<?xml version="1.0"?>
<sdf version="1.11">
    <model name='sliderpad'>
        <static>false</static>
        <pose>0.0 0.0 0.025 0 0 0</pose>
        <link name='base'>
            <inertial auto="true">
                <density>500</density>
```

- **精讲**：
  - **原书文档笔误**：`<i_min>` 写成了“默认值是 **1**”，实际应为 **`-1`**（与 p.44 对齐）。
  - 注意 `<use_velocity_commands>true</use_velocity_commands>` 在滑台/升降台教学里省去 PID 调参非常方便，但如果涉及抓取/受力碰撞仿真，需改为 `false` 走真实力矩 PID 模式。

---

## 第 49 页

```xml
            </inertial>
            <collision name='collision'>
                <geometry>
                    <box>
                        <size>1 0.1 0.05</size>
                    </box>
                </geometry>
            </collision>
            <visual name='visual'>
                <geometry>
                    <box>
                        <size>1 0.1 0.05</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0 0.5 0.5 1</ambient>
                    <diffuse>0 0.5 0.5 1</diffuse>
                    <specular>0 0.5 0.5 1</specular>
                </material>
            </visual>
        </link>
        <link name='slideblock'>
            <pose>-0.5 0.0 0.035 0 0 0</pose>
            <inertial auto="true">
                <density>1500</density>
            </inertial>
            <collision name='collision'>
                <geometry>
                    <box>
                        <size>0.1 0.1 0.02</size>
                    </box>
                </geometry>
            </collision>
            <visual name='visual'>
                <geometry>
                    <box>
                        <size>0.1 0.1 0.02</size>
                    </box>
                </geometry>
                <material>
                    <diffuse>1.0 1.0 0.0 1.0</diffuse>
                    <specular>1.0 1.0 0.0 1.0</specular>
                    <ambient>1.0 1.0 0.0 1.0</ambient>
                </material>
            </visual>
        </link>
        <!-- prismatic ：沿着一个轴能够在一定范围内移动的关节，是最常用的一种关节 -->
        <joint name='motor' type='prismatic'>
            <pose relative_to='slideblock' />
            <parent>base</parent>
            <child>slideblock</child>
            <axis>
                <xyz expressed_in='base'>1 0 0</xyz>
                <limit>
                    <effort>100.0</effort>
                    <lower>0</lower>
                    <upper>1</upper> 
                    <velocity>0.3</velocity>
                </limit>
            </axis>
        </joint>
```

- **精讲**：
  - 滑台行程核对：导轨长 `1 m`（`x ∈ [-0.5, +0.5]`），滑块初始在 `-0.5`，`prismatic` 沿 `+X` 轴限位 `[0, 1]`，所以滑块正好从左端滑到右端！高度上导轨顶面 `z = +0.025`，滑块中心 `z = 0.035`、厚 `0.02`，底面正好贴着导轨顶面（`0.035 - 0.01 = 0.025`）。

---

## 第 50 页

> 原文：`JointPositionController` 中的话题 `/setpose` 可以用于控制关节改变滑块的位置。通过话题将滑块的位置设置为 `0.1` 米
> 原文：`JointTractoryController` 控制器
> 原文：通用关节控制插件主要有：

```xml
        <joint name='wj' type='fixed'>
            <parent>world</parent>
            <child>base</child>
        </joint>
        <!-- Velocity mode -->
        <plugin
                filename="gz-sim-joint-position-controller-system"
                name="gz::sim::systems::JointPositionController">
            <joint_name>motor</joint_name>
            <use_velocity_commands>true</use_velocity_commands>
            <initial_position>0.5</initial_position>
            <topic>setpose</topic>
        </plugin>
    </model>
</sdf>
```

```bash
gz topic -t /setpose -m gz.msgs.Double -p "data: 0.1"
```

- **精讲**：
  - 提示：如果 `<topic>` 没写前导 `/`（如 `setpose`），具体生成的是 `/setpose` 还是带模型前缀话题，最稳妥的方法是启动后先敲 `gz topic -l` 确认真实话题名，或在 SDF 里显式写 `/setpose`。

---

## 第 51 页

> 原文：`JointController`、`JointPositionController`、`JointTractoryController`
> 原文：`JointTractoryController` 是一种高级的关节运动控制器，主要功能是通过精确的控制关节的位置、速度和力，使机器人关节按照预定的轨迹运动。`JointTractoryController` 默认控制一个模型中的所有关节，也可以设置控制指定数量个关节
> 原文：为模型添加 `JointTractoryController` 插件时需要做为模型的子元素：
> 原文：`JointTractoryController` 控制器支持设置的子元素有：
> - `<topic>`：设置 `JointTractoryController` 控制器订阅的话题名称。默认值是 `/model/${MODEL_NAME}/joint_trajectory`
> - `<use_header_start_time>`：设置是否按照接收到的关节轨迹消息中的时间截运行。默认值是 `false`
> - `<joint_name>`：被控关节的名称，该参数可以设置多次，例如对每个关节设置一次。不设置该参数时，默认会按照顺序加入模型中的所有的关节
> - `<initial_position>`：关节的初始角度，该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0
> - `<s_p_gain>`：设置 PID 的比例增益，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的比例增益值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0，表示不启用
> - `<s_i_gain>`：设置 PID 的积分增益，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的积分增益值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0，表示不启用
> - `<s_d_gain>`：设置 PID 的微分增益，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的微分增益值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0，表示不启用

```xml
<model>
    (此处省略<link>，<joint>等元素）
    <plugin
            filename="gz-sim-joint-trajectory-controller-system"
            name="gz::sim::systems::JointTrajectoryController">
        <joint_name>RR_position_control_joint1</joint_name>
        <initial_position>0.7854</initial_position>
        <position_p_gain>20</position_p_gain>
        <position_i_gain>0.4</position_i_gain>
        <position_d_gain>1.0</position_d_gain>
        <position_i_min>-1</position_i_min>
        <position_i_max>1</position_i_max>
        <position_cmd_min>-20</position_cmd_min>
        <position_cmd_max>20</position_cmd_max>
        
        <joint_name>RR_position_control_joint2</joint_name>
        <initial_position>-1.5708</initial_position>
        <position_p_gain>10</position_p_gain>
        <position_i_gain>0.2</position_i_gain>
        <position_d_gain>0.5</position_d_gain>
        <position_i_min>-1</position_i_min>
        <position_i_max>1</position_i_max>
        <position_cmd_min>-10</position_cmd_min>
        <position_cmd_max>10</position_cmd_max>
    </plugin>
</model>
```

- **精讲**：
  - 看代码里的真正类名：**`gz::sim::systems::JointTrajectoryController`**（标题/正文的 `JointTractoryController` 拼写有误！）。
  - 注意 XML 标签的**顺序依赖**：每个关节的 `<initial_position>` 与 `<position_*_gain>` 必须紧跟在对应的 `<joint_name>` 之后！在 ROS 2 机械臂（MoveIt 2）工程里，也经常用 `gz_ros2_control` 插件替代原生 Gazebo 控制器。

---

## 第 52 页

> 原文：`<s_i_min>`：设置 PID 积分的下限，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的积分增益的最小值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0，表示不限制
> 原文：`<s_i_max>`：设置 PID 积分的上限，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的积分增益的最大值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 -1，表示不限制
> 原文：`<s_cmd_min>`：设置 PID 输出的最小值，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的 PID 输出的最小值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0，表示不限制
> 原文：`<s_cmd_max>`：设置 PID 输出的最小值，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的 PID 输出的最大值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 -1，表示不限制
> 原文：`<s_cmd_offset>`：设置 PID 输出的偏置值，其中 “s” 是一个占位符，需要替换为 `position` 或 `velocity` 来控制位置或速度的 PID 输出的偏置值。该参数可以设置多次，需要跟随在指定的 `<joint_name>` 元素后，默认值是 0
> 原文：机械臂实例：具有两个关节的机械臂来说明 `JointTractoryController` 在机器人上的使用方法

```xml
<?xml version="1.0"?>
<sdf version="1.11">
    <model name="RR_trajectory_control">
        <pose>0 0 0 0 -3.14159 0</pose>
        <!-- Fix To World -->
        <joint name="RR_trajectory_control_world" type="fixed">
            <parent>world</parent>
            <child>RR_trajectory_control_link0</child>
        </joint>
        <!-- Links -->
        <link name="RR_trajectory_control_link0">
            <inertial auto="true">
                <density>500</density>
            </inertial>
            <collision name="RR_trajectory_control_link0_collision_0">
                <geometry>
                    <sphere>
                        <radius>0.025</radius>
                    </sphere>
                </geometry>
            </collision>
            <visual name="RR_trajectory_control_link0_visual_0">
                <geometry>
                    <sphere>
                        <radius>0.025</radius>
                    </sphere>
                </geometry>
                <material>
                    <ambient>0 0.5 0.5 1</ambient>
                    <diffuse>0 0.8 0.8 1</diffuse>
                    <specular>0.8 0.8 0.8 1</specular>
                </material>
            </visual>
        </link>
```

- **精讲**：
  - 文档复制粘贴笔误：`<s_cmd_max>` 开头误写为“设置 PID 输出的**最小**值”，应为**最大**值。
  - 注意 `<pose>0 0 0 0 -3.14159 0</pose>` 将双连杆倒挂（类似双摆，方便演示重力与 PID 跟踪效果）。

---

## 第 53 页

```xml
        <link name="RR_trajectory_control_link1">
            <pose relative_to="RR_trajectory_control_joint1">0 0 0.1 0 0 0</pose>
            <inertial auto="true">
                <density>500</density>
            </inertial>
            <collision name="RR_trajectory_control_link1_collision_0">
                <geometry>
                    <cylinder>
                        <radius>0.01</radius>
                        <length>0.2</length>
                    </cylinder>
                </geometry>
            </collision>
            <collision name="RR_trajectory_control_link1_collision_1">
                <geometry>
                    <sphere>
                        <radius>0.0125</radius>
                    </sphere>
                </geometry>
            </collision>
            <visual name="RR_trajectory_control_link1_visual_0">
                <geometry>
                    <cylinder>
                        <radius>0.01</radius>
                        <length>0.2</length>
                    </cylinder>
                </geometry>
                <material>
                    <ambient>0.5 0 0 1</ambient>
                    <diffuse>0.8 0 0 1</diffuse>
                    <specular>0.8 0 0 1</specular>
                </material>
            </visual>
            <visual name="RR_trajectory_control_link1_visual_1">
                <pose relative_to="RR_trajectory_control_joint1">0 0 0.2 0 0 0</pose>
                <geometry>
                    <sphere>
                        <radius>0.0125</radius>
                    </sphere>
                </geometry>
                <material>
                    <ambient>0.5 0.5 0.5 1</ambient>
                    <diffuse>0.8 0.8 0.8 1</diffuse>
                    <specular>0.8 0.8 0.8 1</specular>
                </material>
            </visual>
        </link>
        <link name="RR_trajectory_control_link2">
            <pose relative_to="RR_trajectory_control_joint2">0 0 0.1 0 0 0</pose>
            <collision name="RR_trajectory_control_link2_collision">
                <geometry>
                    <cylinder>
                        <radius>0.01</radius>
                        <length>0.2</length>
                    </cylinder>
                </geometry>
            </collision>
            <visual name="RR_trajectory_control_link2_visual">
                <geometry>
                    <cylinder>
                        <radius>0.01</radius>
```

- **精讲**：
  - 注意一个小细节：`collision_1`（小球）没写 `<pose>`，而 `visual_1` 写了 `<pose relative_to="RR_trajectory_control_joint1">0 0 0.2 0 0 0</pose>`，这会使第二个小球的碰撞体与视觉球不在同一位置（不影响关节转动演示，但严谨建模应保持一致）。

---

## 第 54 页

```xml
                        <length>0.2</length>
                    </cylinder>
                </geometry>
                <material>
                    <ambient>0.5 0 0 1</ambient>
                    <diffuse>0.8 0 0 1</diffuse>
                    <specular>0.8 0 0 1</specular>
                </material>
            </visual>
            <inertial auto="true">
                <density>500</density>
            </inertial>
        </link>
        <!-- Joints -->
        <joint name="RR_trajectory_control_joint1" type="revolute">
            <pose relative_to="RR_trajectory_control_link0">0 0 0 0 0 0</pose>
            <parent>RR_trajectory_control_link0</parent>
            <child>RR_trajectory_control_link1</child>
            <axis>
                <xyz>1 0 0</xyz>
                <dynamics>
                    <damping>0.5</damping>
                </dynamics>
                <limit>
                    <upper>3</upper>
                    <lower>-3</lower>
                    <effort>100.0</effort>
                </limit>
            </axis>
        </joint>
        <joint name="RR_trajectory_control_joint2" type="revolute">
            <pose relative_to="RR_trajectory_control_link1">0 0 0.1 0 0 0</pose>
            <parent>RR_trajectory_control_link1</parent>
            <child>RR_trajectory_control_link2</child>
            <axis>
                <xyz>1 0 0</xyz>
                <dynamics>
                    <damping>0.5</damping>
                </dynamics>
                <limit>
                    <upper>3</upper>
                    <lower>-3</lower>
                    <effort>100.0</effort>
                </limit>
            </axis>
        </joint>
        <!-- Controller -->
        <plugin
                filename="gz-sim-joint-trajectory-controller-system"
                name="gz::sim::systems::JointTrajectoryController">
            <joint_name>RR_trajectory_control_joint1</joint_name>
            <initial_position>0.7854</initial_position>
            <position_p_gain>10</position_p_gain>
            <position_i_gain>0.4</position_i_gain>
            <position_d_gain>1.0</position_d_gain>
            <position_i_min>-1</position_i_min>
            <position_i_max>1</position_i_max>
            <position_cmd_min>-20</position_cmd_min>
            <position_cmd_max>20</position_cmd_max>
            <joint_name>RR_trajectory_control_joint2</joint_name>
            <initial_position>-1.5708</initial_position>
```

- **精讲**：
  - `<dynamics><damping>0.5</damping></dynamics>` 加入了关节阻尼，能大幅抑制双连杆在 PID 控制下的高频振荡。

---

## 第 55 页

| 控制器名称 | 功能 |
| --- | --- |
| 差速控制器（`DiffDrive`） | 差速驱动是指机器人通常配置有两个独立的驱动轮，位于机器人底盘的左右两侧，通过对两个轮子的速度进行控制，来实现机器人的移动和转向。差速控制器可以设置任意多个左驱动轮和右驱动轮 |
| 阿克曼控制器（`AckermannSteering`） | 日常生活中常见的轿车等采用该种控制方式，主要应用于四轮或多轮车辆，特别是汽车和部分机器人系统。该控制器的设计基于阿克曼转向几何原理，目的是在转弯时保持车辆的行驶稳定性和轮胎的有效接地 |

> 原文：由于在机械臂控制器中没有设置话题名称，控制器会使用默认的话题 `/model/RR_trajectory_control/joint_trajectory` 订阅关节的控制指令。在话题上传输的数据类型是 `gz.msgs.JointTrajectory`
> 原文：专用控制器：专用控制器是将关节的控制进行了集成和综合，只需要简单的设置就能够用于特定的机器人仿真，从而更方便的在 Gazebo 中进行机器人仿真的开发

```xml
            <position_p_gain>10</position_p_gain>
            <position_i_gain>0.4</position_i_gain>
            <position_d_gain>0.5</position_d_gain>
            <position_i_min>-1</position_i_min>
            <position_i_max>1</position_i_max>
            <position_cmd_min>-20</position_cmd_min>
            <position_cmd_max>20</position_cmd_max>
        </plugin>
    </model>
</sdf>
```

```bash
gz topic -t /model/RR_trajectory_control/joint_trajectory -m gz.msgs.JointTrajectory -p 'joint_names: "RR_trajectory_control_joint1" joint_names: "RR_trajectory_control_joint2"
points {
    positions: -0.7854
    positions: 1.57
    time_from_start {
        sec: 1
        nsec: 0
    }
}
points {
    positions: 0.0
    positions: 0.0
    time_from_start {
         sec: 2
         nsec: 20000
    }
}'
```

- **精讲**：
  - PDF 排版把 `-p` 断成了 `-` / `p`，复制执行时须合成为 `-p`。
  - 轨迹指令用 protobuf 文本格式书写：t=1s 到达 `(-45°, +90°)`，t=2.00002s 归零 `(0°, 0°)`。

---

## 第 56 页

| 控制器名称 | 功能 |
| --- | --- |
| 麦克纳姆轮控制器（`MecanumDrive`） | 一种用于移动机器人的驱动控制系统，它利用麦克纳姆轮（Mecanum Wheel）来实现全向移动。麦克纳姆轮是一种特制的轮子，通常由多个小滚轮（通常呈 45 度角排列）组成，使得机器人能够在任何方向 |
| 多旋翼速度控制器（`MulticopterVelocityControl`） | 一种用于多旋翼无人机的高级控制器，提供前进、后退、升、降，旋转等控制方法 |
| 推力控制器（`Thruster`） | 一种用于模拟船只和水下航行器推进的控制器 |
| 浮力控制器（`Buoyancy`） | 提供水或大汽等流体中的浮力，可以用于模拟潜艇或飞艇等类型机器人的模拟 |
| 升力阻力控制器（`LiftDrag`） | 向航空飞行器提供升力或阻力 |
| 传送带控制器（`TrackController`） | 提供一种实现传送带的控制器 |
| 履带控制器（`TrackedVehicle`） | 提供对于履带行驶车辆仿真的控制器 |

> 原文：传感器仿真 _ 激光雷达
> 原文：传感器是机器人所必不可少的部分，主要用于感知和获取环境和机器人的状态，从而为机器人的控制提供决策信息。Gazebo 提供了常见的许多传感器的仿真

- **精讲**：
  - 小车项目（包括 OriginBot 与本项目 `patrol_bot`）最核心的专用控制器就是 **`DiffDrive`**（差速两轮驱动，见第 89 页）。
  - 小笔误：“水或大汽”→“大气”。

---

## 第 57 页

| 传感器名称 | 功能 | 传感器名称 | 功能 |
| --- | --- | --- | --- |
| `AirPressureSensor` | 大气压强传感器 | `AirSpeedSensor` | 风速传感器 |
| `AltimeterSensor` | 高度传感器 | `BoundingBoxCameraSensor` | 目标检测相机 |
| `CameraSensor` | 相机 | `DepthCameraSensor` | 深度相机 |
| `DopplerVelocityLog` | 多普勒测速计 | `ForceTorqueSensor` | 力/力矩传感器 |
| `GpuLidarSensor` | 激光雷达 | `ImuSensor` | 惯性测量单元 |
| `LogicalCameraSensor` | 逻辑相机 | `MagnetometerSensor` | 磁力计 |
| `NavSatSensor` | GPS 传感器 | `RgbdCameraSensor` | RGBD 相机 |
| `SegmentationCameraSensor` | 分割相机 | `ThermalCameraSensor` | 热红外相机 |
| `WideAngleCameraSensor` | 广角相机 | `Contact` | 接触传感器 |

> 原文：在 Gazebo 仿真场景中大多数据的传感器的启用要先加载一个全局插件 `Sensors`，即在仿真场景的 `<world>` 元素内添加以下内容
> 原文：激光雷达：激光雷达是一种用于测量障碍物距离的传感器，在自主车辆导航、SLAM 等场景上具有重要应用

```xml
<plugin
 filename="gz-sim-sensors-system"
 name="gz::sim::systems::Sensors">
    <render_engine>ogre2</render_engine>
</plugin>
```

- **精讲**：
  - **渲染引擎踩坑提示**：`gpu_lidar` 和所有相机都依赖 `<render_engine>ogre2</render_engine>`（GPU 渲染）。在**没有显卡透传的虚拟机 / WSL2 / Docker** 中若启动崩溃或全黑，常见排查方案是检查显卡驱动、设置 `LIBGL_ALWAYS_SOFTWARE=1` 或切换 `<render_engine>ogre</render_engine>`。
  - **工程铁律**：`gz-sim-sensors-system` 应在 `<world>` 级别**只声明一次**（见 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L10-L16)），不要像第 90 页那样重复塞进机器人 `<model>` 里！

---

## 第 58 页

> 原文：通过 `<sensor>` 的 `type` 属性设置传感器类型为 `gpu_lidar`，表示激光雷达。在 `<sensor>` 元素内部设置了激光雷达的详细参数，以及工作方式等

```xml
<?xml version="1.0" ?>
<sdf version="1.11">
  <world name="gpu_lidar_sensor">
    <!-- 设置仿真世界的物理参数 -->
    <physics name="1ms" type="ignored">
      <!-- 仿真每步的最大时间步长，单位为秒，这里是 0.001 秒（即 1 毫秒），影响仿真的精度和速度 -->
      <max_step_size>0.001</max_step_size>
      <!-- 仿真与真实时间的比例，1.0 表示仿真速度与真实时间一致 -->
      <real_time_factor>1.0</real_time_factor>
    </physics>
    <!-- 插件 -->
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
      filename="gz-sim-sensors-system"
      name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
    <!-- 环境光源 -->
    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.8 0.8 0.8 1</diffuse>
      <specular>0.2 0.2 0.2 1</specular>
      <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
      </attenuation>
      <direction>-0.5 0.1 -0.9</direction>
    </light>
    <!-- 地面模型 -->
    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
```

- **精讲**：
  - `<physics>` 调参经验：`max_step_size=0.001`（1000 Hz 物理步长）精度高但 CPU 压力大；笔记本/虚拟机做室内小车仿真常用 `0.004`（250 Hz，如 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L4-L8)），实测帧率更流畅！

---

## 第 59 页

```xml
            </plane>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.8 0.8 0.8 1</specular>
          </material>
        </visual>
      </link>
    </model>
    <!-- 带激光雷达的模型 -->
    <model name="model_with_lidar">
      <pose>10 0 0.5 0 0.0 3.14</pose>
      <link name="link">
        <pose>0.05 0.05 0.05 0 0 0</pose>
        <inertial auto="true">
          <density>0.1</density>
        </inertial>
        <collision name="collision">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </visual>
        <!-- 传感器及参数 -->
        <sensor name='gpu_lidar' type='gpu_lidar'>
          <!-- 话题 -->
          <topic>lidar</topic>
          <!-- 传感器数据的更新频率，单位为 Hz（每秒 10 次） -->
          <update_rate>10</update_rate>
          <!-- 激光雷达的参数设置 -->
          <lidar>
            <!-- 扫描参数 -->
            <scan>
              <!-- 水平扫描设置 -->
              <horizontal>
                <!-- 水平方向采样点数 -->
                <samples>120</samples>
                <!-- 每个采样点的分辨率 -->
                <resolution>1</resolution>
                <!-- 起始角度（弧度） -->
                <min_angle>0</min_angle>
                <!-- 终止角度（弧度，约等于 2π） -->
                <max_angle>6.2831</max_angle>
              </horizontal>
              <!-- 垂直扫描设置 -->
              <vertical>
                <!-- 垂直方向采样点数 -->
                <samples>16</samples>
                <!-- 分辨率 -->
                <resolution>1</resolution>
                <!-- 起始角度（约 -15 度） -->
```

- **精讲**：
  - **2D vs 3D 雷达辨析**：本例配置了 `<vertical><samples>16</samples>`（类似 16 线 3D 雷达），因此 Gazebo 还会发布 `/lidar/points`（点云）！做 **2D SLAM (`slam_toolbox` / `Cartographer` / Nav2)** 的小车则应设 `<vertical><samples>1</samples>`（单线 2D 雷达），并配合 `ros_gz_bridge` 将 `/lidar` 桥接为 `/scan`（`sensor_msgs/msg/LaserScan`，见 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L39-L43)）。
  - **Classic Gazebo 差异**：Classic Gazebo 用 `<sensor type="ray">` / `gpu_ray` + `libgazebo_ros_ray_sensor.so`；Gazebo Harmonic 统一改用 `gpu_lidar` + `<lidar>` 标签。

---

## 第 60 页

> 原文：传感器仿真 _ 接触传感器

```xml
                <min_angle>-0.261799</min_angle>
                <!-- 终止角度（约 +15 度） -->
                <max_angle>0.261799</max_angle>
              </vertical>
            </scan>
            <!-- 距离参数 -->
            <range>
              <!-- 最小测量距离（米） -->
              <min>0.08</min>
              <!-- 最大测量距离（米） -->
              <max>10.0</max>
              <!-- 距离分辨率（米） -->
              <resolution>0.01</resolution>
            </range>
          </lidar>
          <!-- 传感器始终开启 -->
          <alwaysOn>1</alwaysOn>
          <!-- 在仿真界面中可视化激光雷达数据 -->
          <visualize>true</visualize>
        </sensor>
      </link>
      <static>true</static>
    </model>
    <include>
      <pose>0 0 0 0 0 1.57</pose>
      <uri>
       model://house
      </uri>
    </include>
  </world>
</sdf>
```

- **精讲**：
  - **SDF 标签小勘误**：`<alwaysOn>1</alwaysOn>` 是驼峰旧写法（Classic/URDF 插件残留），SDF 1.11 标准写法是 **`<always_on>1</always_on>`**（带下划线，如 p.65 / p.75 / p.89）。

---

## 第 61 页

> 原文：接触传感器用于判断两个模型之间是否存在接触（碰撞），以及双方在接触（碰撞）时的位置以及力等信息
> 原文：接触传感器的使用方法
> 原文：为检测接触的模型的连杆添加接触传感器，并设置参数
> 原文：完整代码

```xml
<plugin 
    filename="gz-sim-contact-system"
    name="gz::sim::systems::Contact">
</plugin>
<link>
    (... 省略<visual>，<collision>和<inertial>等元素）
    <sensor name='sensor_contact' type='contact'>
        <contact>
            <topic>contact_detail</topic>
            <collision>collision</collision>
        </contact>
    </sensor>
</link>
<?xml version="1.0"?>
<sdf version="1.11">
  <world name="contact_sensor">
    <!-- 设置仿真世界的物理参数 -->
    <physics name="1ms" type="ignored">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>
    <!-- 插件 -->
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
      filename="gz-sim-sensors-system"
      name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
```

- **精讲**：
  - `<contact><collision>collision</collision></contact>` 中的 `collision` 必须**精准匹配当前 `<link>` 里某个 `<collision name="...">` 的名字**！改了名却忘同步 `<sensor>`，就永远收不到碰撞消息。

---

## 第 62 页

```xml
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
    <plugin filename="gz-sim-contact-system"
      name="gz::sim::systems::Contact">
    </plugin>
    <!-- 环境光源 -->
    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.8 0.8 0.8 1</diffuse>
      <specular>0.2 0.2 0.2 1</specular>
      <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
      </attenuation>
      <direction>-0.5 0.1 -0.9</direction>
    </light>
    <!-- 地面模型 -->
    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.8 0.8 0.8 1</specular>
          </material>
        </visual>
      </link>
    </model>
    <!-- 带接触传感器的模型 -->
    <model name="model_box">
      <pose>5 0 10 0 0.0 3.14</pose>
      <link name="link">
        <pose>0.05 0.05 0.05 0 0 0</pose>
        <inertial auto="true">
          <density>1</density>
        </inertial>
        <collision name="collision">
          <geometry>
```

- **精讲**：
  - 记下第 62 页地面模型的名字是 **`ground_plane`**——马上第 63 页 `TouchPlugin` 就写错了这个名字！

---

## 第 63 页

> 原文：在终端里监听发出接触信息的话题 `/contact_detail`
> 原文：启动和运行仿真，当物体从空中落下时，碰触到房顶和地面时会在上述话题上发布接触的信息
> 原文：由于上述传感器的输出数据较为复杂，在许多情况下只需要判断是否接触即可。Gazebo 提供了 `TouchPlugin` 插件，该插件可用于检测模型和指定目标间的接触，当发生接触时会在话题 `/<namespace>/contact` 上发布一个值为 `True` 的布尔值

```xml
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </visual>
        <!-- 接触传感器 -->
        <sensor name='sensor_contact' type='contact'>
          <!-- 接触传感器的参数设置 -->
          <contact>
            <!-- 指定传感器检测到接触事件后，数据发布到 contact_detail 这个话题 -->
            <topic>contact_detail</topic>
            <!-- 指定用于检测接触的碰撞体，这里是当前 link 下名为 collision 的碰撞体 -->
            <collision>collision</collision>
          </contact>
        </sensor>
      </link>
      <!-- 添加 TouchPlugin 插件，用于检测模型和指定目标间的接触 -->
      <plugin filename="gz-sim-touchplugin-system"
        name="gz::sim::systems::TouchPlugin">
        <target>ground</target>
        <namespace>box</namespace>
        <time>0.001</time>
        <enabled>true</enabled>
      </plugin>
      <plugin filename="gz-sim-touchplugin-system"
        name="gz::sim::systems::TouchPlugin">
        <target>house</target>
        <namespace>box</namespace>
        <time>0.001</time>
        <enabled>true</enabled>
      </plugin>
    </model>
    <include>
      <pose>0 0 0 0 0 1.57</pose>
      <name>house</name>
      <uri>
        model://house
      </uri>
    </include>
  </world>
</sdf>
```

```bash
gz topic -e -t /contact_detail
```

- **精讲**：
  - **课程真实 Bug 2 连击**：
    1. `<target>ground</target>` 匹配不到地面！因为第 62 页地面模型叫 **`ground_plane`**（不是 `ground`）！
    2. 正文说发布在 `/<namespace>/contact`，但实际 `TouchPlugin` 发布的话题是 **`/<namespace>/touched`**（见第 64 页 `gz topic -e -t /box/touched`）！
  - `gz topic -e -t <topic>` 里的 `-e` 代表 echo（实时打印消息）。

---

## 第 64 页

> 原文：`TouchPlugin` 插件的添加方法
> 原文：在终端里监听以下话题
> 原文：重新运行仿真后，在方块与房子发生接触时，在终端里监听的话题会输出以下信息
> 原文：传感器仿真 _ IMU 传感器
> 原文：惯性测量单元（Inertial Measurement Unit，IMU）用于测量三个轴的角速度和三个轴的加速度，广泛应用于航空航天、船舶、无人机和汽车等导航系统中，帮助确定物体的位置、速度和方向

```xml
<plugin filename="gz-sim-touchplugin-system"
        name="gz::sim::systems::TouchPlugin">
    <target>house</target>
    <namespace>box</namespace>
    <time>0.001</time>
    <enabled>true</enabled>
</plugin>
```

```bash
gz topic -e -t /box/touched
data: true
```

- **精讲**：
  - `TouchPlugin` 在“扫地机撞板/防撞条”或自动化仿真测试（判断小车有没有撞墙）中非常实用！

---

## 第 65 页

> 原文：为仿真场景的 `<world>` 元素内添加 IMU 插件
> 原文：在模型的连杆内添加 IMU 传感器
> 原文：完整代码

```xml
<plugin 
    filename="gz-sim-imu-system"
    name="gz::sim::systems::Imu">
</plugin>
<link>
    (... 省略<visual>，<collision>和<inertial>等元素）
    <sensor name="imu_sensor" type="imu">
        <always_on>1</always_on>
        <update_rate>10</update_rate>
        <visualize>true</visualize>
        <topic>imu</topic>
    </sensor>
</link>
<?xml version="1.0"?>
<sdf version="1.11">
    <world name="camera_sensor">
        <physics name="1ms" type="ignored">
            <max_step_size>0.001</max_step_size>
            <real_time_factor>1.0</real_time_factor>
        </physics>
        <plugin
                filename="gz-sim-physics-system"
                name="gz::sim::systems::Physics">
        </plugin>
        <plugin
                filename="gz-sim-sensors-system"
                name="gz::sim::systems::Sensors">
            <render_engine>ogre2</render_engine>
        </plugin>
        <plugin
                filename="gz-sim-scene-broadcaster-system"
                name="gz::sim::systems::SceneBroadcaster">
        </plugin>
        <!--add imu plugin-->
        <plugin filename="gz-sim-imu-system"
                name="gz::sim::systems::Imu">
        </plugin>
        <light type="directional" name="sun">
            <cast_shadows>true</cast_shadows>
            <pose>0 0 10 0 0 0</pose>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.2 0.2 0.2 1</specular>
            <attenuation>
                <range>1000</range>
                <constant>0.9</constant>
                <linear>0.01</linear>
                <quadratic>0.001</quadratic>
            </attenuation>
            <direction>-0.5 0.1 -0.9</direction>
        </light>
        <model name="ground_plane">
```

- **精讲**：
  - **高频避坑**：IMU 必须同时在 `<world>` 加载 **`gz-sim-imu-system`**（见 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L17)）并在机器人 `<link>` 下定义 `<sensor type="imu">`！漏加世界级插件会导致 IMU 话题完全静音（常见新手坑）。
  - 小笔误：作者复制模板忘了改名，`<world name="camera_sensor">` 应改为 `imu_sensor`。

---

## 第 66 页

```xml
            <static>true</static>
            <link name="link">
                <collision name="collision">
                    <geometry>
                        <plane>
                            <normal>0 0 1</normal>
                            <size>100 100</size>
                        </plane>
                    </geometry>
                </collision>
                <visual name="visual">
                    <geometry>
                        <plane>
                            <normal>0 0 1</normal>
                            <size>100 100</size>
                        </plane>
                    </geometry>
                    <material>
                        <ambient>0.8 0.8 0.8 1</ambient>
                        <diffuse>0.8 0.8 0.8 1</diffuse>
                        <specular>0.8 0.8 0.8 1</specular>
                    </material>
                </visual>
            </link>
        </model>
        <model name="model_with_imu">
            <pose>10 0 10 0 0.0 3.14</pose>
            <link name="link">
                <pose>0.05 0.05 0.05 0 0 0</pose>
                <inertial auto="true">
                    <density>1</density>
                </inertial>
                <collision name="collision">
                    <geometry>
                        <box>
                            <size>1 1 1</size>
                        </box>
                    </geometry>
                </collision>
                <visual name="visual">
                    <geometry>
                        <box>
                            <size>1 1 1</size>
                        </box>
                    </geometry>
                </visual>
                <sensor name="imu_sensor" type="imu">
                    <always_on>1</always_on>
                    <update_rate>10</update_rate>
                    <visualize>true</visualize>
                    <topic>imu</topic>
                </sensor>
            </link>
            <static>false</static>
        </model>
        <include>
            <pose>0 0 0 0 0 1.57</pose>
            <uri>
                model://house
            </uri>
        </include>
```

- **精讲**：
  - 注意 `model_with_imu` 是 `<static>false</static>` 且放在高空 `z=10`，启动仿真后自由下落并撞击地面时，就能看到线性加速度与角速度剧烈变化！做 SLAM/Cartographer 融合时，IMU `update_rate` 一般设为 `50–100 Hz`（本项目 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L45-L49) 已补齐 `/imu` 桥接，修复了课程 Bug #4）。

---

## 第 67 页

> 原文：在启动仿真后，在终端里查看 IMU 传感器在话题上发布的数据
> 原文：传感器仿真 _ 相机
> 原文：相机是一种常见的视觉传感器，用于提供图像数据。Gazebo 提供了多种相机的仿真，包括普通相机，深度相机，红外相机，RGBD 相机，以及专门用于数据生成的 `BoundingBox` 相机和 `Segmentation` 相机
> 原文：普通相机

```xml
    </world>
</sdf>
```

```bash
gz topic -e -t /imu
```

```xml
<?xml version="1.0"?>
<sdf version="1.11">
  <world name="camera_sensor">
    <physics name="1ms" type="ignored">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>
```

- **精讲**：
  - 记住调试顺序：先用 `gz topic -e -t /imu` 确认 **Gazebo 内部**有数据，再去查 **`ros_gz_bridge`** 和 `ros2 topic echo /imu`，二分定位排障最快！

---

## 第 68 页

```xml
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
      filename="gz-sim-sensors-system"
      name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.8 0.8 0.8 1</diffuse>
      <specular>0.2 0.2 0.2 1</specular>
      <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
      </attenuation>
      <direction>-0.5 0.1 -0.9</direction>
    </light>
    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.8 0.8 0.8 1</specular>
          </material>
        </visual>
      </link>
    </model>
    <model name="model_with_camera">
      <pose>10 0 0.5 0 0.0 3.14</pose>
      <link name="link">
        <pose>0.05 0.05 0.05 0 0 0</pose>
        <inertial auto="true">
          <density>0.1</density>
```

- **精讲**：
  - 注意 `model_with_camera` 的 `yaw=3.14` 朝向 `-X`（刚好对着放在原点 `(0,0,0)` 的 `house` 模型）。

---

## 第 69 页

```xml
        </inertial>
        <collision name="collision">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </visual>
        <!-- 相机传感器 -->
        <sensor name='camera' type='camera'>
          <!-- 位姿 -->
          <pose>0 0 0 0 0 0</pose>
          <!-- 相机图像数据发布到 /camera 话题 -->
          <topic>/camera</topic>
          <!-- 相机每秒更新 25 次（帧率为 25Hz） -->
          <update_rate>25</update_rate>
          <!-- 不启用性能统计 -->
          <enable_metrics>false</enable_metrics>
          <!-- 相机的详细参数设置 -->
          <camera name='head'>
            <!-- 相机本体的相对位姿 -->
            <pose>0 0 0 0 0 0</pose>
            <!-- 水平视场角为 1.3 弧度 -->
            <horizontal_fov>1.3</horizontal_fov>
            <!-- 图像参数 -->
            <image>
              <!-- 图像宽度 640 像素 -->
              <width>640</width>
              <!-- 图像高度 480 像素 -->
              <height>480</height>
              <!-- 图像格式为 8 位 RGB -->
              <format>RGB_INT8</format>
              <!-- 抗锯齿等级为 4 -->
              <anti_aliasing>4</anti_aliasing>
            </image>
            <!-- 相机信息话题，使用默认值 -->
            <camera_info_topic>__default__</camera_info_topic>
            <!-- 触发话题，留空表示不使用外部触发 -->
            <trigger_topic></trigger_topic>
            <!-- 不启用触发模式（即自动连续采集） -->
            <triggered>false</triggered>
            <!-- 裁剪距离 -->
            <clip>
              <!-- 最近可见距离 0.02 米 -->
              <near>0.02</near>
              <!-- 最远可见距离 30 米 -->
              <far>30</far>
            </clip>
            <!-- 可见性掩码，全部可见 -->
            <visibility_mask>4294967295</visibility_mask>
            <!-- 噪声设置 -->
            <noise>
              <!-- 高斯噪声 -->
              <type>gaussian</type>
```

- **精讲**：
  - 重点参数：`RGB_INT8` 对应 ROS 2 的 `rgb8` 编码（第 7.3 章 `trackroad.py` 就是按 RGB 三通道直接解包的）；`<horizontal_fov>1.3</horizontal_fov>` ≈ 74.5°。
  - `<camera_info_topic>__default__</camera_info_topic>` 会自动派生出内参话题 `/camera_info`（本项目 [ros_gz_bridge_patrol.yaml](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/config/ros_gz_bridge_patrol.yaml#L51-L61) 分别把 `/camera` 和 `/camera_info` 桥接到 `/camera/image_raw` 与 `/camera/camera_info`，对齐 ROS 2 视觉生态规范）。

---

## 第 70 页

> 原文：启动和运行上述仿真后，在 Gazebo 内打开 `Image display` 插件，选择话题后即可看到图像传感器采集的图像数据
> 原文：传感器仿真 _ 深度相机

```xml
              <!-- 均值为 0 -->
              <mean>0</mean>
              <!-- 标准差为 0.007，模拟图像噪声 -->
              <stddev>0.0070000000000000001</stddev>
            </noise>
          </camera>
        </sensor>
      </link>
      <static>true</static>
    </model>
    <include>
      <pose>0 0 0 0 0 1.57</pose>
      <uri>
        model://house
      </uri>
    </include>
  </world>
</sdf>
```

- **精讲**：
  - 添加高斯噪声 `<noise>` 是 Sim2Real（仿真迁移真机）的常用技巧，让视觉算法不要过拟合“完美无噪的渲染图”。

---

## 第 71 页

> 原文：相较于采集视觉信息的相机，深度相机是一种能够捕捉场景深度信息的传感器，可以看作是面状的雷达，广泛应用于机器人导航、物品抓取、三维建模等应用

```xml
<?xml version="1.0"?>
<sdf version="1.11">
  <world name="depth_camera_sensor">
    <physics name="1ms" type="ignored">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
      filename="gz-sim-sensors-system"
      name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.8 0.8 0.8 1</diffuse>
      <specular>0.2 0.2 0.2 1</specular>
      <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
      </attenuation>
      <direction>-0.5 0.1 -0.9</direction>
    </light>
    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.8 0.8 0.8 1</specular>
          </material>
```

- **精讲**：
  - 深度相机相比单线 2D 激光雷达的优势是能看到**低矮物体和悬空桌面**；缺点是视角（FOV）窄、量程短（通常 0.1–10 m）且算力消耗大。

---

## 第 72 页

```xml
        </visual>
      </link>
    </model>
    <model name="model_with_depth_camera">
      <pose>10 0 0.5 0 0.0 3.14</pose>
      <link name="link">
        <pose>0.05 0.05 0.05 0 0 0</pose>
        <inertial auto="true">
          <density>0.1</density>
        </inertial>
        <collision name="collision">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </visual>
        <!-- 深度相机传感器 -->
        <sensor name="depth_camera1" type="depth_camera">
          <!-- 传感器数据的更新频率为 10Hz（每秒 10 次） -->
          <update_rate>10</update_rate>
          <!-- 深度图像数据发布到 depth_camera 话题 -->
          <topic>depth_camera</topic>
          <!-- 相机的详细参数设置 -->
          <camera>
            <!-- 水平视场角为 1.05 弧度 -->
            <horizontal_fov>1.05</horizontal_fov>
            <!-- 图像参数 -->
            <image>
              <!-- 图像宽度 256 像素 -->
              <width>400</width>
              <!-- 图像宽度 256 像素 -->
              <height>400</height>
              <!-- 图像格式为 32 位浮点型单通道（用于深度数据） -->
              <format>R_FLOAT32</format>
            </image>
            <!-- 裁剪距离 -->
            <clip>
              <!-- 裁剪距离 -->
              <near>0.1</near>
              <!-- 最远可见距离 10 米 -->
              <far>10.0</far>
            </clip>
          </camera>
        </sensor>
      </link>
      <static>true</static>
    </model>
    <include>
      <pose>0 0 0 0 0 1.57</pose>
      <uri>
        model://house
      </uri>
    </include>
```

- **精讲**：
  - 深度图像格式是 **`R_FLOAT32`**（每个像素 1 个 32 位浮点数，直接表示以**米**为单位的距离！）。
  - 小注释笔误：注释写了 `256 像素`，实际标签值是 `400×400`。

---

## 第 73 页

> 原文：启动和运行上述仿真后，在 Gazebo 内打开 `Image display` 插件，选择话题后即可看到深度相机采集的深度图
> 原文：传感器仿真 _ RGBD 相机
> 原文：RGBD 相机是一种将普通相机和深度相机合二为一的传感器，即在获得 RGB 彩色图像的同时也得到深度图像

```xml
  </world>
</sdf>
```

```xml
<?xml version="1.0"?>
<sdf version="1.11">
  <world name="rgbdcamera_sensor">
    <physics name="1ms" type="ignored">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
```

- **精讲**：
  - 真实硬件中常见的 RGBD 相机代表：Intel RealSense D435i、奥比中光 Astra / Gemini、微软 Kinect。

---

## 第 74 页

```xml
      filename="gz-sim-sensors-system"
      name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.8 0.8 0.8 1</diffuse>
      <specular>0.2 0.2 0.2 1</specular>
      <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
      </attenuation>
      <direction>-0.5 0.1 -0.9</direction>
    </light>
    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.8 0.8 0.8 1</specular>
          </material>
        </visual>
      </link>
    </model>
    <model name="model_with_rgbd_camera">
      <pose>10 0 0.5 0 0.0 3.14</pose>
      <link name="link">
        <pose>0.05 0.05 0.05 0 0 0</pose>
        <inertial auto="true">
          <density>0.1</density>
        </inertial>
        <collision name="collision">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </collision>
```

- **精讲**：
  - 本页为 `rgbdcamera_sensor` 世界框架，传感器核心标签接第 75 页。

---

## 第 75 页

> 原文：启动和运行上述仿真后，在 Gazebo 内添加两个 `Image display` 插件，分别选择 RGB 图像和深度图像的深度图，选择话题后即可看到深度相机采集的深度图

```xml
        <visual name="visual">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </visual>
        <!-- RGBD（彩色 + 深度）相机传感器 -->
        <sensor name="rgbd_camera" type="rgbd_camera">
          <!-- 相机参数设置 -->
          <camera>
            <!-- 水平视场角为 1.047 弧度 -->
            <horizontal_fov>1.047</horizontal_fov>
            <!-- 图像参数 -->
            <image>
              <!-- 图像宽度 320 像素 -->
              <width>320</width>
              <!-- 图像高度 320 像素 -->
              <height>320</height>
            </image>
            <!-- 裁剪距离 -->
            <clip>
              <!-- 最近可见距离 0.1 米 -->
              <near>0.1</near>
              <!-- 最远可见距离 100 米 -->
              <far>100</far>
            </clip>
          </camera>
          <!-- 传感器始终开启 -->
          <always_on>1</always_on>
          <!-- 数据更新频率为 30Hz（每秒 30 帧）。 -->
          <update_rate>30</update_rate>
          <!-- 在仿真界面中可视化相机数据 -->
          <visualize>true</visualize>
          <!-- 数据发布到 rgbd_camera 话题 -->
          <topic>rgbd_camera</topic>
          <!-- 启用性能统计 -->
          <enable_metrics>true</enable_metrics>
        </sensor>
      </link>
      <static>true</static>
    </model>
    <include>
      <pose>0 0 0 0 0 1.57</pose>
      <uri>
        model://house
      </uri>
    </include>
  </world>
</sdf>
```

- **精讲**：
  - `type="rgbd_camera"` 且 `<topic>rgbd_camera</topic>` 会一次性派生出 `/rgbd_camera/image`（彩色）、`/rgbd_camera/depth_image`（深度）、`/rgbd_camera/camera_info` 与 `/rgbd_camera/points`（彩色点云 `PointCloudPacked`）四个话题！

---

## 第 76 页

> 原文：传感器仿真 _ `BoundingBox` 相机
> 原文：由于 Gazebo 中的场景是由计算机仿真的，因此，在采集图像的同时，实际上也能够获得图像中对象的位置、范围等详细信息，从而可用于视觉模型的训练或者用于数字孪生技术。`BoundingBox` 相机是一种用于采集数据的相机，用于在仿真场景中快速生成大量的目标检测数据集，从而为训练目标检测模型提供数据源，在一定程度上能够解决数据生成与标注问题
> 原文：`BoundingBox` 相机分为 `visible_2d`、`boxes_full_2d` 和 `3d` 三种类型。`visible_2d` 类型只会生成物体在图像区域内可见的边框，而 `boxes_full_2d` 类型会将加入遮挡的部分，即图像中不可见的部分也加入到边框，`3d` 类型用于生成对象的三维边框
> 原文：启动和运行仿真后，在 Gazebo 内打开 `Image display` 插件，选择话题后即可看到标注后的效果。此外，由于在三个 `BoundingBox` 相机设置了图像的输出路径，在显示不同类型数据的同时，Gazebo 会将图像和标注存储到文件夹内从而作为训练目标检测模型的数据集

- **精讲**：
  - **标签小勘误**：正文写 `boxes_full_2d`，实际 SDF `<box_type>` 参数值是 **`full_2d`**（见第 78 页，话题名才叫 `boxes_full_2d`）。
  - 记住：想让某个物体被 BoundingBox / Segmentation 相机识别，**必须给该 `<model>` 挂载 `gz-sim-label-system` 插件并指定 `<label>` 类别编号**（见第 80 页）！

---

## 第 77 页

```xml
<?xml version="1.0"?>
<sdf version="1.11">
  <world name="camera_sensor">
    <physics name="1ms" type="ignored">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>
    <plugin
      filename="gz-sim-physics-system"
      name="gz::sim::systems::Physics">
    </plugin>
    <plugin
      filename="gz-sim-sensors-system"
      name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
    <plugin
      filename="gz-sim-scene-broadcaster-system"
      name="gz::sim::systems::SceneBroadcaster">
    </plugin>
    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.8 0.8 0.8 1</diffuse>
      <specular>0.2 0.2 0.2 1</specular>
      <attenuation>
        <range>1000</range>
        <constant>0.9</constant>
        <linear>0.01</linear>
        <quadratic>0.001</quadratic>
      </attenuation>
      <direction>-0.5 0.1 -0.9</direction>
    </light>
    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
```

- **精讲**：
  - 本页为 `BoundingBox` 示例的世界头部（与前面相机模板一致）。

---

## 第 78 页

```xml
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.8 0.8 0.8 1</specular>
          </material>
        </visual>
      </link>
    </model>
    <model name="model_with_camera">
      <pose>4 0 1.0 0 0.0 3.14</pose>
      <link name="link">
        <pose>0.05 0.05 0.05 0 0 0</pose>
        <inertial auto="true">
          <density>0.1</density>
        </inertial>
        <collision name="collision">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>0.1 0.1 0.1</size>
            </box>
          </geometry>
        </visual>
        <sensor name="visible_2d" type="boundingbox_camera">
          <topic>boxes_visible_2d</topic>
          <camera>
            <box_type>visible_2d</box_type>
            <horizontal_fov>1.047</horizontal_fov>
            <image>
              <width>640</width>
              <height>640</height>
            </image>
            <clip>
              <near>0.1</near>
              <far>10</far>
            </clip>
            <save enabled="true">
              <path>bounding_box_visible_2d_data</path>
            </save>
          </camera>
          <always_on>1</always_on>
          <update_rate>5</update_rate>
          <visualize>true</visualize>
        </sensor>
        <sensor name="full_2d" type="boundingbox_camera">
          <topic>boxes_full_2d</topic>
          <camera>
            <box_type>full_2d</box_type>
            <horizontal_fov>1.047</horizontal_fov>
            <image>
              <width>640</width>
              <height>640</height>
            </image>
            <clip>
```

- **精讲**：
  - `<save enabled="true"><path>...</path></save>` 会在启动 `gz sim` 的工作目录下自动保存图片与标注框数据！注意合成数据训练 YOLO 时别开太高 `update_rate`（此处设 `5 Hz` 很合理，否则硬盘几分钟就写爆）。

---

## 第 79 页

```xml
              <near>0.1</near>
              <far>10</far>
            </clip>
            <save enabled="true">
              <path>bounding_box_full_2d_data</path>
            </save>
          </camera>
          <always_on>1</always_on>
          <update_rate>5</update_rate>
          <visualize>true</visualize>
        </sensor>
        <sensor name="3d" type="boundingbox_camera">
          <topic>boxes_3d</topic>
          <camera>
            <box_type>3d</box_type>
            <horizontal_fov>1.047</horizontal_fov>
            <image>
              <width>640</width>
              <height>640</height>
            </image>
            <clip>
              <near>0.1</near>
              <far>10</far>
            </clip>
            <save enabled="true">
              <path>bounding_box_3d_data</path>
            </save>
          </camera>
          <always_on>1</always_on>
          <update_rate>5</update_rate>
          <visualize>true</visualize>
        </sensor>
      </link>
      <static>true</static>
    </model>
    <model name="box">
      <pose>0 -1 0.75 0 0 0</pose>
      <link name="box_link">
        <inertial auto="true">
          <density>1000</density>
        </inertial>
        <collision name="box_collision">
          <geometry>
            <cone>
              <radius>0.4</radius>
              <length>1.5</length>
            </cone>
          </geometry>
        </collision>
        <visual name="box_visual">
          <geometry>
            <cone>
              <radius>0.4</radius>
              <length>1.5</length>
            </cone>
          </geometry>
          <material>
            <ambient>0 0 0.5 1</ambient>
            <diffuse>0 0 1 1</diffuse>
            <specular>0 0 0.3 1</specular>
          </material>
```

- **精讲**：
  - 幽默命名提示：模型叫 `box`，里面放的其实是圆锥 `<cone>`（不影响运行和标注）。

---

## 第 80 页

```xml
        </visual>
      </link>
      <plugin filename="gz-sim-label-system" name="gz::sim::systems::Label">
        <label>100</label>
      </plugin>
    </model>
    <model name="box2">
      <pose>0 1 0.75 0 0 0</pose>
      <link name="box_link2">
        <inertial auto="true">
          <density>1000</density>
        </inertial>
        <collision name="box_collision2">
          <geometry>
            <cone>
              <radius>0.4</radius>
              <length>1.5</length>
            </cone>
          </geometry>
        </collision>
        <visual name="box_visual2">
          <geometry>
            <cone>
              <radius>0.4</radius>
              <length>1.5</length>
            </cone>
          </geometry>
          <material>
            <ambient>1 0 0 1</ambient>
            <diffuse>0.8 0.2 0 1</diffuse>
            <specular>0.8 0 0 1</specular>
          </material>
        </visual>
      </link>
      <plugin filename="gz-sim-label-system" name="gz::sim::systems::Label">
        <label>100</label>
      </plugin>
    </model>
    <model name="sphere">
      <static>true</static>
      <pose>-1 -1.6 0.5 0 0 0</pose>
      <link name="sphere_link">
        <collision name="sphere_collision">
          <geometry>
            <sphere>
              <radius>0.5</radius>
            </sphere>
          </geometry>
        </collision>
        <visual name="sphere_visual">
          <geometry>
            <sphere>
              <radius>0.5</radius>
            </sphere>
          </geometry>
          <material>
            <ambient>1 0 0 1</ambient>
            <diffuse>1 0 0 1</diffuse>
            <specular>1 0 0 1</specular>
          </material>
          <cast_shadows>false</cast_shadows>
```

- **精讲**：
  - 看 `Label` 机制：`box` 和 `box2` 同属类别 `100`（圆锥类），第 81 页 `sphere` 属于类别 `200`（球类）。这正是自动驾驶/机器人做合成数据批量标注的基础！

---

## 第 81 页

> 原文：传感器仿真 _ `Segmentation` 相机
> 原文：`Segmentation` 相机是另一种用于生成分割数据集的特殊相机，提供了语义分割和实例分割两种类型。`Segmentation` 相机的输出结果（a）为相机采集到的图像，（b）为语义分割的标签，即相同类别的对象在语义分割结果中具有相同的值，（c）为实例分割的标签，即每个对象具有不同的标签

```xml
        </visual>
      </link>
      <plugin filename="gz-sim-label-system" name="gz::sim::systems::Label">
        <label>200</label>
      </plugin>
    </model>
  </world>
</sdf>
```

- **精讲**：
  - 一句话分清语义分割 vs 实例分割：两个 `label=100` 的圆锥在**语义分割（`semantic`）**中颜色完全相同，在**实例分割（`instance`）**中各自拥有独立颜色/ID！

---

## 第 82 页

> 原文：运行上述仿真后，`Segmentation` 相机会将采集到的图像和图像分割标签存配对存储在指定目录。`Segmentation` 相机产生的分割数据可以直接用于分割模型的训练。`Segmentation` 相机与 `BoundingBox` 相机为深度学习提供了数据源，从而满足深度学习数据缺乏的难题，可以看作是未来数字孪生技术的一种重要的应用方式

```xml
<?xml version="1.0" ?>
<sdf version="1.11">
    <world name="segmentation_camera">
        <plugin
                filename="gz-sim-physics-system"
                name="gz::sim::systems::Physics">
        </plugin>
        <plugin
                filename="gz-sim-user-commands-system"
                name="gz::sim::systems::UserCommands">
        </plugin>
        <plugin
                filename="gz-sim-scene-broadcaster-system"
                name="gz::sim::systems::SceneBroadcaster">
        </plugin>
        <plugin
                filename="gz-sim-sensors-system"
                name="gz::sim::systems::Sensors">
            <render_engine>ogre2</render_engine>
        </plugin>
        <light type="directional" name="sun">
            <cast_shadows>true</cast_shadows>
            <pose>0 0 10 0 0 0</pose>
            <diffuse>0.8 0.8 0.8 1</diffuse>
            <specular>0.2 0.2 0.2 1</specular>
            <attenuation>
                <range>1000</range>
                <constant>0.9</constant>
                <linear>0.01</linear>
                <quadratic>0.001</quadratic>
            </attenuation>
            <direction>-0.5 0.1 -0.9</direction>
        </light>
        <model name="ground_plane">
            <static>true</static>
            <link name="link">
                <collision name="collision">
                    <geometry>
                        <plane>
                            <normal>0 0 1</normal>
                            <size>100 100</size>
```

- **精讲**：
  - 提示：ROS 2 桥接方面，若要把 `BoundingBox` 框传给 ROS 2，请查第 7.3 章 p.10 中的 `vision_msgs/msg/Detection2DArray` ↔ `gz.msgs.AnnotatedAxisAligned2DBox_V`（以及 `Detection3DArray`）。

---

## 第 83 页

```xml
                        </plane>
                    </geometry>
                </collision>
                <visual name="visual">
                    <geometry>
                        <plane>
                            <normal>0 0 1</normal>
                            <size>100 100</size>
                        </plane>
                    </geometry>
                    <material>
                        <ambient>0.8 0.8 0.8 1</ambient>
                        <diffuse>0.8 0.8 0.8 1</diffuse>
                        <specular>0.8 0.8 0.8 1</specular>
                    </material>
                </visual>
            </link>
        </model>
        <model name="box">
            <pose>0 -1 0.75 0 0 0</pose>
            <link name="box_link">
                <inertial auto="true">
                    <density>1000</density>
                </inertial>
                <collision name="box_collision">
                    <geometry>
                        <cone>
                            <radius>0.4</radius>
                            <length>1.5</length>
                        </cone>
                    </geometry>
                </collision>
                <visual name="box_visual">
                    <geometry>
                        <cone>
                            <radius>0.4</radius>
                            <length>1.5</length>
                        </cone>
                    </geometry>
                    <material>
                        <ambient>0 0 0.5 1</ambient>
                        <diffuse>0 0 1 1</diffuse>
                        <specular>0 0 0.3 1</specular>
                    </material>
                </visual>
            </link>
            <plugin filename="gz-sim-label-system" name="gz::sim::systems::Label">
                <label>100</label>
            </plugin>
        </model>
        <model name="box2">
            <pose>0 1 0.75 0 0 0</pose>
            <link name="box_link2">
                <inertial auto="true">
                    <density>1000</density>
                </inertial>
                <collision name="box_collision2">
                    <geometry>
```

- **精讲**：
  - 本页延续 `segmentation_camera` 场景中的目标物体（`box`/`box2`）。

---

## 第 84 页

```xml
                        <cone>
                            <radius>0.4</radius>
                            <length>1.5</length>
                        </cone>
                    </geometry>
                </collision>
                <visual name="box_visual2">
                    <geometry>
                        <cone>
                            <radius>0.4</radius>
                            <length>1.5</length>
                        </cone>
                    </geometry>
                    <material>
                        <ambient>1 0 0 1</ambient>
                        <diffuse>0.8 0.2 0 1</diffuse>
                        <specular>0.8 0 0 1</specular>
                    </material>
                </visual>
            </link>
            <plugin filename="gz-sim-label-system" name="gz::sim::systems::Label">
                <label>100</label>
            </plugin>
        </model>
        <model name="sphere">
            <static>true</static>
            <pose>-1 -1.6 0.5 0 0 0</pose>
            <link name="sphere_link">
                <collision name="sphere_collision">
                    <geometry>
                        <sphere>
                            <radius>0.5</radius>
                        </sphere>
                    </geometry>
                </collision>
                <visual name="sphere_visual">
                    <geometry>
                        <sphere>
                            <radius>0.5</radius>
                        </sphere>
                    </geometry>
                    <material>
                        <ambient>1 0 0 1</ambient>
                        <diffuse>1 0 0 1</diffuse>
                        <specular>1 0 0 1</specular>
                    </material>
                    <cast_shadows>false</cast_shadows>
                </visual>
            </link>
            <plugin filename="gz-sim-label-system" name="gz::sim::systems::Label">
                <label>200</label>
            </plugin>
        </model>
        <model name="model_with_instance_camera">
            <pose>4 0 1.0 0 0.0 3.14</pose>
            <static>true</static>
            <link name="link">
```

- **精讲**：
  - 同第 80 页，`box`/`box2` 同标签 `100`、`sphere` 标签 `200`，正好用来验证语义与实例分割输出差异。

---

## 第 85 页

```xml
                <pose>0.05 0.05 0.05 0 0 0</pose>
                <inertial auto="true">
                    <density>0.1</density>
                </inertial>
                <collision name="collision">
                    <geometry>
                        <box>
                            <size>0.1 0.1 0.1</size>
                        </box>
                    </geometry>
                </collision>
                <visual name="visual">
                    <geometry>
                        <box>
                            <size>0.1 0.1 0.1</size>
                        </box>
                    </geometry>
                </visual>
                <sensor name="semantic_segmentation_camera" type="segmentation">
                    <topic>semantic</topic>
                    <camera>
                        <segmentation_type>semantic</segmentation_type>
                        <horizontal_fov>1.57</horizontal_fov>
                        <image>
                            <width>800</width>
                            <height>600</height>
                        </image>
                        <clip>
                            <near>0.1</near>
                            <far>100</far>
                        </clip>
                        <!-- uncomment these lines to save segmentation data -->
                        <save enabled="true">
                            <path>segmentation_data/semantic_camera</path>
                        </save>
                    </camera>
                    <always_on>1</always_on>
                    <update_rate>5</update_rate>
                    <visualize>true</visualize>
                </sensor>
                <sensor name="instance_segmentation_camera" type="segmentation">
                    <topic>panoptic</topic>
                    <camera>
                        <segmentation_type>instance</segmentation_type>
                        <horizontal_fov>1.57</horizontal_fov>
                        <image>
                            <width>800</width>
                            <height>600</height>
                        </image>
                        <clip>
                            <near>0.1</near>
                            <far>100</far>
                        </clip>
                        <!-- uncomment these lines to save segmentation data -->
                        <save enabled="true">
                            <path>segmentation_data/instance_camera</path>
                        </save>
                    </camera>
```

- **精讲**：
  - 注意小注释提示：`<!-- uncomment these lines to save segmentation data -->` 下面两段 `<save enabled="true">` 实际上**已经取消注释了**（运行即会落盘存图）。

---

## 第 86 页

> 原文：视觉轮式移动机器人建模
> 原文：轮式移动机器人是最常见的一种机器人类型
> 原文：轮式移动机器人具有以下特性：
> - 车辆由三个轮子驱动，后边的两轮负责驱动车辆，前方有一个被动轮，只负责支撑
> - 后边的两轮驱动方式采用差速控制器，即通过左、右两个轮子的速度差实现车辆的转向，当左轮速度大于右轮速度时向右转，反之向左转
> - 车辆的头部具有一个斜向朝下的摄像头，用于采集车辆前方附近的视觉信息

```xml
                    <always_on>1</always_on>
                    <update_rate>5</update_rate>
                    <visualize>true</visualize>
                </sensor>
            </link>
        </model>
    </world>
</sdf>
```

```xml
<?xml version="1.0"?>
<sdf version="1.11">
    <model name='car'>
        <link name='body'>
            <inertial auto='true'>
                <density>1000</density>
            </inertial>
            <collision name='collision1'>
```

- **精讲**：
  - **承前启后大彩蛋**：本节（p.86–90）建出来的 `car` 模型，正是第 7.3 章（`add_model.launch.py`、`vis_bridge.yaml`、`trackroad.py`）直接使用的差速巡线小车！

---

## 第 87 页

```xml
                <geometry>
                    <box>
                        <size>1 0.5 0.2</size>
                    </box>
                </geometry>
            </collision>
            <visual name='visual1'>
                <geometry>
                    <box>
                        <size>1 0.5 0.2</size>
                    </box>
                </geometry>
                <material>
                    <ambient>0 0 1 1</ambient>
                    <diffuse>0 0 1 1</diffuse>
                    <specular>0 0 1 1</specular>
                </material>
            </visual>
        </link>
        <link name='rightwheel'>
            <pose degrees="true">-0.2 -0.3 0 90 0 0</pose>
            <inertial auto='true'>
                <density>1000</density>
            </inertial>
            <collision name='collision1'>
                <geometry>
                    <cylinder>
                        <length>0.1</length>
                        <radius>0.2</radius>
                    </cylinder>
                </geometry>
            </collision>
            <visual name='visual1'>
                <geometry>
                    <cylinder>
                        <length>0.1</length>
                        <radius>0.2</radius>
                    </cylinder>
                </geometry>
                <material>
                    <ambient>0 1 0 1</ambient>
                    <diffuse>0 1 0 1</diffuse>
                    <specular>0 1 0 1</specular>
                </material>
            </visual>
        </link>
        <link name='leftwheel'>
            <pose degrees="true">-0.2 0.3 0 90 0 0</pose>
            <inertial auto='true'>
                <density>1000</density>
            </inertial>
            <collision name='collision1'>
                <geometry>
                    <cylinder>
                        <length>0.1</length>
                        <radius>0.2</radius>
                    </cylinder>
                </geometry>
            </collision>
            <visual name='visual1'>
                <geometry>
```

- **精讲**：
  - 注意几何与坐标核对（**做小车建模必算！**）：车身宽 `0.5 m`（`y ∈ [-0.25, +0.25]`），轮宽 `0.1 m` 中心在 `y = ±0.3`（内侧 `±0.25` 刚好贴合车身不穿模！），轮间距 **`wheel_separation = 0.6 m`**，轮半径 **`wheel_radius = 0.2 m`**（接地点 `z = -0.20`）。

---

## 第 88 页

```xml
                    <cylinder>
                        <length>0.1</length>
                        <radius>0.2</radius>
                    </cylinder>
                </geometry>
                <material>
                    <ambient>1 1 0 1</ambient>
                    <diffuse>1 1 0 1</diffuse>
                    <specular>1 1 0 1</specular>
                </material>
            </visual>
        </link>
        <link name='ballwheel'>
            <pose>0.35 0 -0.15 0 0 0</pose>
            <inertial auto='true'>
                <density>1000</density>
            </inertial>
            <collision name='collision1'>
                <geometry>
                    <sphere>
                        <radius>0.05</radius>
                    </sphere>
                </geometry>
            </collision>
            <visual name='visual1'>
                <geometry>
                    <sphere>
                        <radius>0.05</radius>
                    </sphere>
                </geometry>
                <material>
                    <ambient>0 0 1 1</ambient>
                    <diffuse>0 0 1 1</diffuse>
                    <specular>0 0 1 1</specular>
                </material>
            </visual>
        </link>
        <joint name='leftjoint' type='revolute'>
            <parent>body</parent>
            <child>leftwheel</child>
            <axis>
                <xyz>0 0 -1</xyz>
                <limit>
                    <lower>-1.7976900000000001e+308</lower>
                    <upper>1.7976900000000001e+308</upper>
                    <effort>inf</effort>
                    <velocity>inf</velocity>
                </limit>
            </axis>
        </joint>
        <joint name='rightjoint' type='revolute'>
            <parent>body</parent>
            <child>rightwheel</child>
            <axis>
                <xyz>0 0 -1</xyz>
                <limit>
                    <lower>-1.79769e+308</lower>
                    <upper>1.79769e+308</upper>
                </limit>
            </axis>
        </joint>
```

- **精讲**：
  - 前万向球轮高度核对：球心 `z = -0.15`，半径 `0.05` → 最低点 `z = -0.20`，**与后轮最低点完全齐平！**（差 1 cm 车就会前后翘头导致雷达倾斜！）。
  - 为什么转轴写 **`<xyz>0 0 -1</xyz>`**？因为车轮连杆绕 X 轴转了 `+90°`，局部 `+Z` 指向车体右侧 **`-Y`**，所以局部 **`-Z`** 才指向车体左侧 **`+Y`**！按右手定则，绕 `+Y` 正转正好让车轮向 `+X` 前进！

---

## 第 89 页

```xml
        <joint name='ballwheeljoint' type='ball'>
            <parent>body</parent>
            <child>ballwheel</child>
        </joint>
        <plugin name='gz::sim::systems::DiffDrive' filename='gz-sim-diff-drive-system'>
            <left_joint>leftjoint</left_joint>
            <right_joint>rightjoint</right_joint>
            <wheel_separation>0.6</wheel_separation>
            <wheel_radius>0.2</wheel_radius>
            <odom_publish_frequency>1</odom_publish_frequency>
            <topic>cmd_vel</topic>
        </plugin>
        <link name='camera'>
            <pose degrees="true">0.5 0 0.15 0 30 0</pose>
            <inertial auto='true'>
                <density>1000</density>
            </inertial>
            <collision name='collision1'>
                <geometry>
                    <box>
                        <size>0.1 0.1 0.1</size>
                    </box>
                </geometry>
            </collision>
            <visual name='visual1'>
                <geometry>
                    <box>
                        <size>0.1 0.1 0.1</size>
                    </box>
                </geometry>
                <material>
                    <ambient>1 0 0 1</ambient>
                    <diffuse>1 0 0 1</diffuse>
                    <specular>1 0 0 1</specular>
                </material>
            </visual>
            <sensor name="camera" type="camera">
                <camera>
                    <horizontal_fov>1.047</horizontal_fov>
                    <image>
                        <width>320</width>
                        <height>240</height>
                    </image>
                    <clip>
                        <near>0.01</near>
                        <far>100</far>
                    </clip>
                </camera>
                <always_on>1</always_on>
                <update_rate>15</update_rate>
                <visualize>true</visualize>
                <topic>camera</topic>
            </sensor>
        </link>
        <joint name='camerajoint' type='fixed'>
            <parent>body</parent>
            <child>camera</child>
        </joint>
```

- **精讲**：
  - **找到源头了！** 相机分辨率在这里设为 **`<width>320</width> <height>240</height>`**——这正是第 7.3 章 `trackroad.py` 里硬编码 `dist = 160 - roadpos`（`320 / 2 = 160`）的真正来源！
  - **工程参数过低警告**：`<odom_publish_frequency>1</odom_publish_frequency>` **只有 1 Hz**！拿去做 Nav2 / SLAM 里程计会严重跳变滞后，工程实践必须调高到 **`30–50 Hz`**！
  - **PDF 排版断行提示**：`gz-sim-diff-drive-` / `system` 须合成为 `gz-sim-diff-drive-system`。
  - 提示：`camera` 的 `pitch=30°`（`degrees="true"`）使其斜向下看地面引导线。

---

## 第 90 页

```xml
        <plugin name='gz::sim::systems::Sensors' filename='gz-sim-sensors-system'>
            <render_engine>ogre2</render_engine>
        </plugin>
    </model>
</sdf>
```

- **精讲**：
  - **高危工程陷阱（重复加载 `Sensors` 系统插件！）**：本页把 `gz-sim-sensors-system` 塞进了 **`<model>` 内部**！一旦把这个 `car` 模型放进已经声明了世界级 `gz-sim-sensors-system` 的 `<world>`（如大多数带传感器的仿真世界和本项目 [patrol_office.sdf](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_gazebo/worlds/patrol_office.sdf#L10-L16)）中，会导致系统插件重复加载、警告甚至报错崩溃！
  - **正确姿势**：把 `Physics`、`UserCommands`、`SceneBroadcaster`、`Sensors`、`Imu` 统一写在 `<world>` 文件里**声明一次**；机器人模型（SDF/Xacro）内只挂 `DiffDrive`、`JointStatePublisher` 和具体的 `<sensor>` 标签（参见本项目 `patrol_gazebo` 工程实现）。

---

## 本篇速查表

| 主题 | 核心标签 / 插件 / 命令 | 高频避坑 & 原书勘误汇总 |
| --- | --- | --- |
| SDF 版本与结构 | `<sdf version="1.11">` → `<world>` / `<model>` / `<actor>` / `<light>` | Harmonic 支持 1.11（兼容 1.9）；Classic 11 为 1.6/1.7 |
| 世界级基础插件 | `gz-sim-physics-system`、`gz-sim-user-commands-system`、`gz-sim-scene-broadcaster-system` | Ignition 名为 `ignition-gazebo-*`；`Sensors`/`Imu` 只在 `<world>` 声明**一次**（避开 p.90 陷阱） |
| 模型库路径 | `export GZ_SIM_RESOURCE_PATH=$GZ_SIM_RESOURCE_PATH:~/gz_models:~/gz_robots` | Classic 用 `GAZEBO_MODEL_PATH`，Fortress 用 `IGN_GAZEBO_RESOURCE_PATH`；`model://` 匹配文件夹名且必须是单数（p.29 `models://` 错！） |
| 惯性与静/动态 | `<inertial auto="true"><density>...</density></inertial>` / `<static>true</static>` | 地面必加 `<static>true</static>`（p.32 漏写）；`simpletable` 可单 `<link>` 放多几何体 |
| 光源与材质 | `<light type="point|spot|directional">` / `<material><pbr><metal>` | `<direction>` 是 **3D 向量**非欧拉角（p.21 错）；勿将 Spec 贴图放进 `<emissive_map>`（p.27） |
| 几何体 | `box`/`plane`/`sphere`/`cylinder`/`cone`/`ellipsoid`/`capsule`/`polyline` | p.30 误写 `<polylines>`；`cylinder` 默认沿 Z 轴，轮子需 `roll=90°` |
| 关节与控制器 | `JointController` / `JointPositionController` / `JointTrajectoryController` / `DiffDrive` | p.42 `ball` 为 3 自由度非 2；p.44 `JointTractoryController` 拼错；p.48 `i_min` 应为 `-1`；p.52 `s_cmd_max` 应为最大值；p.89 里程计 1 Hz 过低 |
| 调试命令 | `gz topic -l` / `gz topic -e -t /imu` / `gz topic -t /speed -m gz.msgs.Double -p "data: 3"` | Fortress 用 `ign topic`；p.63 `TouchPlugin` 目标应为 `ground_plane`，话题是 `/box/touched` |
| 传感器全家桶 | `gpu_lidar`、`contact`、`imu`、`camera`、`depth_camera`、`rgbd_camera`、`boundingbox_camera`、`segmentation` | 需 `ogre2`（VM 异常可试 `LIBGL_ALWAYS_SOFTWARE=1`）；p.60 `<alwaysOn>` 应为 `<always_on>`；数据集标注须挂 `gz-sim-label-system` |

[返回总索引](../00_PDF逐句精读总索引.md)
