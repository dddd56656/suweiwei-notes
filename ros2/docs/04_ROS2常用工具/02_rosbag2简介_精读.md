# 02_rosbag2简介_精读

> **对应源 PDF**：`4 ROS2常用工具/2. rosbag2简介/文档/index.pdf`（共 10 页，提取文本 8,443 字符；无低文本页）
> **原始提取文本**：[index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/4%20ROS2常用工具/2.%20rosbag2简介/文档/index.txt)
> **对应课程源码**：`4 ROS2常用工具/2. rosbag2简介/源码/learning_rosbag2.zip`（含 `bag_cpp`、`bag_py`）
> **版本基线**：本 PDF 基于 **ROS 2 Jazzy**（默认存储格式 **`mcap`**）；**ROS 2 Humble**（OriginBot 实物）默认存储格式为 **`sqlite3`**，且 Python `TopicMetadata` API 有**不兼容差异**，下方逐页标出！

---

## 第 1 页：rosbag2 简介与工作空间搭建

> 原文：
> rosbag2 简介
>
> 在 ROS2 中关于数据的留存以及读取实现，提供了专门的工具 : rosbag2
> rosbag2 是用于录制和回放话题的一个工具集

- **精讲**：
  - **行车记录仪类比**：`rosbag2` 就是机器人的"黑匣子 / 行车记录仪"。你在外场跑小车采集了 10 分钟的 `/scan`、`/odom`、`/camera/image_raw`、`/imu` 存成一个 bag 包；回到宿舍**不用真车**，回放这个 bag 就能反复调试 SLAM 建图、视觉识别或复现某次撞墙 Bug！
  - 在 `patrol_bot` 架构中（见 [00_项目总设计_架构与论文依据.md](file:///C:/Users/root/orca/projects/pdf_reader/project_docs/00_项目总设计_架构与论文依据.md)），顶层 Bringup 预留了 `record_bag` 与 `bag_storage`（`mcap` / `sqlite3`）双发行版兼容参数。

> 原文：
> 创建工作空间
>
> 创建功能包

```bash
mkdir -p learning_rosbag2/src # 创建工作空间以及子级目录 src，工作空间名称可以自定义
cd learning_rosbag2 # 进入工作空间
colcon build # 编译
# C++ 功能包
ros2 pkg create rosbag2_cpp --build-type ament_cmake --dependencies rclcpp rosbag2_cpp geometry_msgs --node-name rosbag2_cpp_node
# Python 功能包
ros2 pkg create rosbag2_py --build-type ament_python --dependencies rclpy rosbag2_py geometry_msgs --node-name rosbag2_py_node
```

- **精讲（重大命名冲突坑——呼应第 3.7 篇！）**：
  - **千万别照抄第 1 页的包名！** `rosbag2_cpp` 和 `rosbag2_py` **正是 ROS 2 系统自带核心包的名字**！如果你自己建同名包，就会直接触发工作空间覆盖（Ch3.7），把系统的 `rosbag2_cpp` / `rosbag2_py` 遮住导致自己依赖自己编译报错！
  - 所以讲师在**第 3 页**已经改成了安全的新名字 **`bag_cpp`** 和 **`bag_py`**——实操直接按第 3 页建包即可（且记住先 `cd src` 再 `ros2 pkg create`！）。

---

## 第 2 页：`ros2 bag` 命令工具 与 MCAP 格式说明

> 原文：
> ros2 bag 命令工具
> 在 ROS2 中提供了 ros2 bag 命令工具，可以方便的实现数据的录制回放等操作
> burst 从一个 bag 里传出数据
> convert 给定一个 bag 文件，写出一个新的具有不同配置的 bag 文件
> info 输出 bag 文件的相关信息
> list 输出可用的插件信息
> play 回放 bag 文件数据
> record 录制 bag 文件数据
> reindex 重建 bag 的元数据文件

- **精讲**：
  - **最常用的 4 个**：`record`（录制）、`info`（看录了哪些话题、条数、时长、格式）、`play`（回放）、`convert`（格式转换/压缩/裁剪，比如把 `mcap` 转成 `sqlite3` 或反之！）。
  - **`reindex` 什么时候用？** 如果录制途中突然断电/强杀，导致目录下少了或坏了 `metadata.yaml`，可以用 `ros2 bag reindex <bag目录>` 尝试修复元数据。
  - **常用进阶选项**（建议收藏）：`ros2 bag record -a`（录全部话题）、`--clock`（回放时发布 `/clock` 给 `use_sim_time:=true` 节点用！）、`-l` / `--loop`（循环回放）、`-r 0.5`（半速慢放）、`--topics /scan /odom`（指定多个话题）。

> 原文：
> 温馨提示
> MCAP（ Modular Container for Autonomous Platforms，自主平台模块化容器）是一种用于异构时间戳数据的模块化容器文件格式，由机器人技术公司 Foxglove 于 2021 年推出，专为自动驾驶和机器人系统设计的一种数据存储格式
> 它支持 ROS/ROS2 消息、点云、传感器数据的高效存储，内置时间同步索引和 CRC 校验，提供零拷贝读取优化，适配 Kafka 流式传输，是无人系统数据记录的开源标准。目前，MCAP 格式已经被 Apollo、ROS 2 等主流框架原生支持，是 rosbag 格式的进化替代方案。

- **精讲（Jazzy vs Humble 最核心差异！）**：

| 发行版 | 默认存储插件 (`-s`) | 生成的数据文件 | 跨版本使用建议 |
| --- | --- | --- | --- |
| **ROS 2 Jazzy**（本 PDF / 仿真） | **`mcap`** | `xxx_0.mcap` + `metadata.yaml` | 无需额外指定；若要给 Humble 读可加 `-s sqlite3` |
| **ROS 2 Humble**（OriginBot 实物） | **`sqlite3`** | `xxx_0.db3` + `metadata.yaml` | 若想用 MCAP，需 `sudo apt install ros-humble-rosbag2-storage-mcap` 并加 **`-s mcap`** |

  - 你可以用 `ros2 bag list` 查当前机器到底装了哪些存储插件（`storage`）和压缩插件（`zstd` 等）。
  - 在 `patrol_bot` 中，如果你把 OriginBot（Humble）上录制的 `.db3` 拷回 Jazzy 仿真机分析，直接 `ros2 bag play` 通常仍能读（只要装了 sqlite3 插件），也可用 `ros2 bag convert` 一键转成 `.mcap`！

> 原文：
> rosbag2 录制与回放 (C++)_ 框架搭建

```bash
# 查看 bag 命令
ros2 bag -h
# 启动小乌龟和键盘控制
ros2 run turtlesim turtlesim_node
ros2 run turtlesim turtle_teleop_key
# 创建存储录制文件的文件夹并启动录制
mkdir bag
cd bag
ros2 bag record /turtle1/cmd_vel -o bag_cmd
# 回放
ros2 bag play bag_cmd
```

- **精讲**：
  - `-o bag_cmd` 指定输出目录名（不加 `-o` 则默认生成带时间戳的 `rosbag2_2026_xx_xx...`）。注意按 `Ctrl+C` 正常结束录制，确保元数据写盘完整！
  - 回放 `ros2 bag play bag_cmd` 时，另开窗口运行 `turtlesim_node`，你会看到小乌龟按你刚才按键的**精确节奏和轨迹**重演一遍！
  - `rosbag2 录制与回放 (C++)_ 框架搭建` 是下一小节标题，代码见第 3–4 页。

---

## 第 3 页：C++/Python 包创建与 C++ 录制模板

> 原文：
> 创建功能包
>
> 录制对象模板

```bash
# C++ 功能包
ros2 pkg create bag_cpp --build-type ament_cmake --dependencies rclcpp rosbag2_cpp geometry_msgs --node-name bag_record_cpp_node
# Python 功能包
ros2 pkg create bag_py --build-type ament_python --dependencies rclpy rosbag2_py geometry_msgs --node-name bag_record_py_node
```

```cpp
#include "rclcpp/rclcpp.hpp"
class BagRecord : public rclcpp::Node{
    public:
        BagRecord() : Node("bag_record_node"){
            RCLCPP_INFO(this->get_logger(), " 录制对象创建 ");
        }
};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<BagRecord>());
    rclcpp::shutdown();
    return 0;
}
```

- **精讲**：这里改成了正确无冲突的包名 `bag_cpp` 与 `bag_py`！注意 `rosbag2_cpp` / `rosbag2_py` 写在 `--dependencies` 里即可自动配置 `package.xml` 和 `CMakeLists.txt` 的依赖项。

---

## 第 4 页：C++ 回放模板与 `CMakeLists.txt` 配置

> 原文：
> 回放对象模板
>
> 修改配置文件 CMakeList.txt

```cpp
#include "rclcpp/rclcpp.hpp"
class BagPlay : public rclcpp::Node{
    public:
        BagPlay() : Node("bag_play_node"){
            RCLCPP_INFO(this->get_logger(), " 回放对象创建 ");
        }
};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<BagPlay>());
    rclcpp::shutdown();
    return 0;
}
```

```cmake
add_executable(bag_record_node src/bag_record_node.cpp)
add_executable(bag_play_node src/bag_play_node.cpp)
ament_target_dependencies(
  bag_record_node
  "rclcpp"
  "rosbag2_cpp"
  "geometry_msgs"
)
ament_target_dependencies(
  bag_play_node
  "rclcpp"
  "rosbag2_cpp"
  "geometry_msgs"
)
install(TARGETS bag_record_node bag_play_node
  DESTINATION lib/${PROJECT_NAME})
```

- **精讲（重大前后不一致提醒！）**：
  - `CMakeList.txt` 漏了 `s` → **`CMakeLists.txt`**。
  - **可执行文件名不一致！** 第 3 页 `--node-name` 写的是 `bag_record_cpp_node`，但第 4 页 `CMakeLists.txt` 里写成了 **`bag_record_node`** 和 **`bag_play_node`**（第 6 页测试命令却又写了 `ros2 run bag_cpp bag_record_cpp_node`！）。实操时务必**统一**源文件名、`CMakeLists.txt` target 名和 `ros2 run` 命令名，否则会报 `No executable found`！

---

## 第 5 页：rosbag2 录制与回放 (C++)_ 录制数据

> 原文：
> rosbag2 录制与回放 (C++)_ 录制数据
>
> 代码实现

```cpp
#include "rclcpp/rclcpp.hpp"
#include "geometry_msgs/msg/twist.hpp"
#include "rosbag2_cpp/writer.hpp"
/**
 * 实现流程：
 *  1. 创建录制对象
 *  2. 设置磁盘文件
 *  3. 写入数据
 */
class BagRecordNode : public rclcpp::Node {
    public:
        BagRecordNode() : Node("bag_record_node") {
            RCLCPP_INFO(this->get_logger(), " 录制对象创建 ");
            // 1. 创建录制对象
            bag_writer_ = std::make_unique<rosbag2_cpp::Writer>();
            // 2. 设置磁盘文件
            // 相对路径，相对工作空间
            bag_writer_->open("bag_msg");
            // 3. 写入数据
            // bag_writer_->write()
            sub_ = this->create_subscription<geometry_msgs::msg::Twist>(
                "/turtle1/cmd_vel",
                10,
                std::bind(&BagRecordNode::recordCallback, this, std::placeholders::_1)
            );
        }
    private:
        // 设置为 unique_ptr，指针销毁对象释放，避免内存泄漏
        std::unique_ptr<rosbag2_cpp::Writer> bag_writer_;
        // 创建速度订阅方
```

- **精讲**：
  - `bag_writer_->open("bag_msg")`：严格说相对路径是相对**你敲 `ros2 run` 时的当前工作目录（CWD）**，只有你在工作空间根目录执行命令时才刚好在工作空间下。
  - **发行版行为差异**：无参数 `open("bag_msg")` 使用默认存储格式（Jazzy 为 `mcap`，Humble 为 `sqlite3`）。想显式指定格式可传入 `rosbag2_storage::StorageOptions`。
  - `std::unique_ptr<rosbag2_cpp::Writer>` 是非常规范的现代 C++ RAII 写法——节点销毁时自动关闭文件刷盘，不易丢失尾部数据！

---

## 第 6 页：C++ 录制回调与测试

> 原文：
> 测试
>
> 温馨提示
> 当录制文件存在的时候，不能再次录制，可以删除录制好的文件或者修改录制文件名称

```cpp
        rclcpp::Subscription<geometry_msgs::msg::Twist>::SharedPtr sub_;
        void recordCallback(std::shared_ptr<const rclcpp::SerializedMessage> message){
            RCLCPP_INFO(this->get_logger(), " 录制数据 ");
            /**
             * 参数 1：被写出的消息 message
             * 参数 2：话题名称 "/turtle1/cmd_vel"
             * 参数 3：消息类型 "geometry_msgs/msg/Twist"
             * 参数 4：时间戳 this->now()
             */
            bag_writer_->write(
                message,
                "/turtle1/cmd_vel",
                "geometry_msgs/msg/Twist",
                this->now()
            );
        }
};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<BagRecordNode>());
    rclcpp::shutdown();
    return 0;
}
```

```bash
# 启动小乌龟与键盘控制
ros2 run turtlesim turtlesim_node
ros2 run turtlesim turtle_teleop_key
# 启动录制
ros2 run bag_cpp bag_record_cpp_node
# 回放
ros2 bag play bag_msg
```

- **精讲**：
  - **高手级技巧点睛**：订阅方模板类型写的是 `geometry_msgs::msg::Twist`，但回调函数参数却接的是 **`std::shared_ptr<const rclcpp::SerializedMessage>`**！`rclcpp` 原生支持这种"零反序列化"订阅方式：直接把 DDS 传来的二进制字节流原样写进 bag 文件，不浪费 CPU 去解包再打包——在录激光雷达点云或高清图像时性能提升巨大！
  - 再次提醒：`ros2 run bag_cpp bag_record_cpp_node` 须与你第 4 页 `CMakeLists.txt` 的 target 名一致（若第 4 页写 `bag_record_node`，这里就要跑 `bag_record_node`）。
  - 温馨提示非常实用：同名目录 `bag_msg` 已存在时再次 `open` 会直接抛异常退出！

---

## 第 7 页：rosbag2 录制与回放 (C++)_ 读取数据

> 原文：
> rosbag2 录制与回放 (C++)_ 读取数据
>
> 代码实现

```cpp
#include "rclcpp/rclcpp.hpp"
#include "rosbag2_cpp/reader.hpp"
#include "geometry_msgs/msg/twist.hpp"
/**
 * 实现流程：
 *  1. 创建回放对象
 *  2. 设置需要回放的数据
 *  3. 读取数据
 *  4. 关闭文件
 */
class BagPlayNode : public rclcpp::Node {
    public:
        BagPlayNode() : Node("bag_play_node") {
            RCLCPP_INFO(this->get_logger(), " 回放对象创建 ");
            // 1. 创建回放对象
            bag_reader_ = std::make_unique<rosbag2_cpp::Reader>();
            // 2. 设置需要回放的数据
            bag_reader_->open("bag_msg");
            // 3. 读取数据
            while (bag_reader_->has_next()) {
                auto twist = bag_reader_->read_next<geometry_msgs::msg::Twist>();
                RCLCPP_INFO(this->get_logger(), " 读取到数据 : %.2f", twist.linear.x);
            }
            // 4. 关闭文件
```

- **精讲**：
  - `rosbag2_cpp::Reader::read_next<T>()` 是非常清爽的泛型快捷读取接口（直接帮你反序列化成 `Twist`）。
  - **工程坑提醒**：如果这个 bag 里**混录了多个话题/多种消息类型**（例如同时有 `/scan` 和 `/odom`），直接循环 `read_next<Twist>()` 遇到非 Twist 消息会出错或抛异常！多话题 bag 应先用 `read_next()` 拿到原始 `SerializedBagMessage`，判断 `msg->topic_name == "/turtle1/cmd_vel"` 后再用 `rclcpp::Serialization<T>` 按类型反序列化（或先设置 `reader.set_filter(storage_filter)`！）。

---

## 第 8 页：C++ 读取尾段 与 Python 录制引入

> 原文：
> rosbag2 录制与回放 (Python)
>
> 录制代码实现

```cpp
            bag_reader_->close();
            RCLCPP_INFO(this->get_logger(), " 回放完成，文件已关闭 ");
        }
    private:
        std::unique_ptr<rosbag2_cpp::Reader> bag_reader_;
};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<BagPlayNode>());
    rclcpp::shutdown();
    return 0;
}
```

```python
import rclpy
from rclpy.node import Node
from rclpy.serialization import serialize_message
from geometry_msgs.msg import Twist
import rosbag2_py
class BagRecordNode(Node):
```

- **精讲**：C++ 读取完文件后 `rclcpp::spin` 只是让节点挂着不退出（按 Ctrl+C 结束）。Python 版由于需要手工序列化 CDR 字节流，必须显式导入 `from rclpy.serialization import serialize_message`。

---

## 第 9 页：Python 录制完整代码与测试（含 Humble/Jazzy 破坏性 API 差异！）

> 原文：
> 测试

```python
    def __init__(self):
        super().__init__('bag_record_py_node')
        self.get_logger().info(" 录制节点已启动 ")
        # 3-1. 创建写出对象；
        self.writer = rosbag2_py.SequentialWriter()
        # 3-2. 设置写出的目标文件、话题等参数；
        storage_options = rosbag2_py._storage.StorageOptions(uri='bag_msg_py',storage_id='mcap')
        converter_options = rosbag2_py._storage.ConverterOptions('', '')
        self.writer.open(storage_options, converter_options)
        topic_info = rosbag2_py._storage.TopicMetadata(
            id=0,  # 假设 id 为 0
            name='/turtle1/cmd_vel',
            type='geometry_msgs/msg/Twist',
            serialization_format='cdr',
            offered_qos_profiles=[],
            type_description_hash=''
        )
        self.writer.create_topic(topic_info)
        self.subscription = self.create_subscription(Twist,'/turtle1/cmd_vel',self.topic_callback,10)
        self.subscription
    def topic_callback(self, msg):
        # 3-3. 写出消息。
        self.get_logger().info(f" 接收到消息 : {msg}")
        self.writer.write('/turtle1/cmd_vel',serialize_message(msg),self.get_clock().now().nanoseconds)
def main():
    rclpy.init()
    rclpy.spin(BagRecordNode())
    rclpy.shutdown()
if __name__ == '__main__':
    main()
```

```bash
# 启动小乌龟与键盘控制
ros2 run turtlesim turtlesim_node
ros2 run turtlesim turtle_teleop_key
# 启动录制
ros2 run bag_py bag_record_py_node
# 回放
ros2 bag play bag_msg_py
```

- **精讲（极其重要的 Humble vs Jazzy Python API 差异！）**：
  - `rosbag2_py.SequentialWriter`、`StorageOptions`、`ConverterOptions`、`TopicMetadata` 是 Python 编程录制四件套。
  - **Jazzy（本 PDF 代码）vs Humble 破坏性变更**：

| 字段 / 参数 | ROS 2 Jazzy（本 PDF） | ROS 2 Humble（OriginBot 实物） |
| --- | --- | --- |
| `storage_id` | `'mcap'`（默认自带） | 默认 `'sqlite3'`（用 `'mcap'` 需额外装插件） |
| `TopicMetadata.id` | 支持 `id=0`（首参） | **无 `id` 参数**，直接从 `name=` 开始 |
| `offered_qos_profiles` | `[]`（`QoS` 对象列表） | `''`（YAML 字符串！） |
| `type_description_hash` | 存在（`''`） | **无此参数**（传了会报 `TypeError`！） |

  - `self.subscription` 单独一行只是为了消除 linter "赋值未使用"警告，运行无副作用。
  - `serialize_message(msg)` 把 Python 消息对象序列化成 ROS 2 通用的 CDR 二进制格式再写入 bag，时间戳使用 `self.get_clock().now().nanoseconds`（纳秒整数）。

---

## 第 10 页：Python 回放代码实现

> 原文：
> 回放代码实现

```python
import rclpy
from rclpy.node import Node
import rosbag2_py
from rclpy.logging import get_logger
class BagPlayNode(Node):
    def __init__(self):
        super().__init__('bag_play_py_node')
        self.get_logger().info(' 回放节点启动 ')
        # 3-1. 创建读取对象；
        self.reader = rosbag2_py.SequentialReader()
        # 3-2. 设置读取的目标文件、话题等参数；
        storage_options = rosbag2_py._storage.StorageOptions(uri="bag_msg_py",storage_id='mcap')
        converter_options = rosbag2_py._storage.ConverterOptions('', '')
        self.reader.open(storage_options,converter_options)

    def read(self):
        # 3-3. 读消息；
        while self.reader.has_next():
            msg = self.reader.read_next()
            get_logger("rclpy").info("topic = %s, time = %d, value=%s" % (msg[0], msg[2], msg[1]))
def main():
    rclpy.init()
    reader = BagPlayNode()
    reader.read()
    rclpy.spin(reader)
    rclpy.shutdown()
if __name__ == '__main__':
    main()
```

- **精讲**：
  - `self.reader.read_next()` 返回一个三元组：`(topic_name, raw_cdr_bytes, timestamp_ns)`，即 `msg[0]` 是话题名、`msg[1]` 是 CDR 原始字节串、`msg[2]` 是纳秒时间戳。
  - **实用进阶**：直接打印 `msg[1]` 只会看到一串 `b'\x00\x01...'` 乱码！想还原出可读的 `Twist` 对象，可以配合：
    ```python
    from rclpy.serialization import deserialize_message
    from geometry_msgs.msg import Twist
    twist = deserialize_message(msg[1], Twist)
    ```
  - **收尾优化**：`reader.read()` 在 `spin` 之前已经把整个 bag 读完了，后面的 `rclpy.spin(reader)` 会一直空挂着直到 Ctrl+C；纯离线分析脚本直接删掉 `rclpy.spin(reader)` 改用 `reader.destroy_node()` 更干脆。
  - **与 `patrol_bot` 关联**：外场巡检时录制 `/scan`、`/odom`、`/imu`、`/camera/image_raw`、`/robot_status` 后，回到开发机可用 `ros2 bag play --clock` + `use_sim_time:=true` 完整复现 SLAM 建图与视觉检测调试（且记得区分 Humble `sqlite3` 与 Jazzy `mcap`！）。

---

## 本篇速查表

| 项目 | 命令 / 写法 |
| --- | --- |
| 录制指定话题 | `ros2 bag record /turtle1/cmd_vel -o bag_cmd`（Humble 加 `-s mcap` 才存 mcap） |
| 录制全部话题 | `ros2 bag record -a -o patrol_run` |
| 查看 bag 元信息 | `ros2 bag info bag_cmd` |
| 回放（带仿真时钟） | `ros2 bag play bag_cmd --clock` |
| 查可用存储插件 | `ros2 bag list` |
| 格式转换 / 修复元数据 | `ros2 bag convert ...` / `ros2 bag reindex bag_cmd` |
| Jazzy vs Humble | Jazzy 默认 `mcap`；Humble 默认 `sqlite3`；Python `TopicMetadata` 在 Humble 无 `id` / `type_description_hash`，且 `offered_qos_profiles` 是字符串 `''` |
| 避坑清单 | ① p.1 包名 `rosbag2_cpp`/`rosbag2_py` 与系统包撞名（改用 p.3 的 `bag_cpp`/`bag_py`）；② p.4 `CMakeLists.txt` target 名（`bag_record_node`）与 p.3/p.6（`bag_record_cpp_node`）不一致；③ 目标目录已存在时不能重复录制；④ p.10 `msg[1]` 为原始 CDR 字节，需 `deserialize_message` 还原 |

[返回总索引](../00_PDF逐句精读总索引.md)
