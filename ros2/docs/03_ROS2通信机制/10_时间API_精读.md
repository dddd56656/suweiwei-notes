# 10_时间API_精读

> **对应源 PDF**：`3 ROS2通信机制/10. 时间API/文档/时间API.pdf`（共 7 页，提取文本 5,422 字符；`p.7` 为空白尾页）
> **原始提取文本**：[时间API.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3%20ROS2通信机制/10.%20时间API/文档/时间API.txt)
> **对应课程源码**：`3 ROS2通信机制/10. 时间API/源码/learning_time.zip`（含 `cpp_time`、`py_time`）
> **版本基线**：ROS 2 **Humble / Jazzy** 兼容（注意 `use_sim_time:=true` 下 ROS 时钟与系统 `time.sleep` 的本质差异）。

---

## 第 1 页：时间 API_Rate（引入与工作空间搭建）

> 原文：
> 时间 API_Rate
>
> 通信案例中，要求话题发布方按照一定的频率发布消息，我们实现时是通过定时器来控制发布频率的，其实，除了定时器之外，ROS2 中还提供了 Rate 类，通过该类对象也可以控制程序的运行频率

- **精讲**：
  - **定时器（Timer）vs `Rate` 的直觉区别**：
    - **Timer（闹钟回调）**：你告诉 executor"每 0.5 秒叫醒我一次去执行函数"，主循环保持非阻塞，**最适合** ROS 2 单线程节点！
    - **`Rate`（节拍器/休眠）**：在 `while(ok())` 循环里干完活调用 `rate.sleep()`，它自动补足剩余时间，保证循环按恒定频率跑（比如 1 Hz 或 50 Hz），**最适合**独立控制线程、动作执行线程或 `rclcpp` 简单脚本。
  - **为什么重要**：在机器人控制（如 20 Hz 速度发布、50 Hz 里程计积分）里，用 `Rate` 而不是盲写 `sleep(1/f)`，可以抵消本轮业务计算耗时，让周期更稳定。

> 原文：
> 创建工作空间
>
> C++ 版本

```bash
mkdir -p learning_time/src # 创建工作空间以及子级目录 src，工作空间名称可以自定义
cd learning_time # 进入工作空间
colcon build # 编译
# C++ 功能包
ros2 pkg create cpp_time --build-type ament_cmake --node-name cpp_time_node --dependencies rclcpp
# Python 功能包
ros2 pkg create py_time --build-type ament_python --node-name py_time_node --dependencies rclpy
```

```cpp
#include "rclcpp/rclcpp.hpp"
using namespace std::chrono_literals;
class TimeNode : public rclcpp::Node{
  public:
  TimeNode() : Node("time_cpp_node"){
```

- **精讲**：
  - **PDF 易错提醒**：运行 `ros2 pkg create` 前须先 `cd src`，建完再 `cd .. && colcon build`。
  - `using namespace std::chrono_literals;` 是 C++14 引入的字面量命名空间，加上后就能直接写 `500ms`、`1s`、`2min`，不用写又长又难读的 `std::chrono::milliseconds(500)`。

---

## 第 2 页：`Rate` 的 C++ 实现与 Python 实现（含关键避坑！）

> 原文：
> Python 版本

```cpp
        rate_fn();
    }
  private:
    void rate_fn(){
      // 创建 Rate 对象
      rclcpp::Rate rate1(500ms);  // 间隔时间
      rclcpp::Rate rate2(1.0);   // 执行频率
      while(rclcpp::ok()){
        RCLCPP_INFO(this->get_logger(), "-----------");
        // 调用 slepp 函数
        // rate1.sleep();
        rate2.sleep();
      }
    }

};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<TimeNode>());
    rclcpp::shutdown();
    return 0;
}
```

- **精讲（C++ 重点与隐藏坑）**：
  - `rclcpp::Rate` 两种构造方式：`500ms`（按**周期**，等价 2 Hz）或 `1.0`（按**频率 Hz**，等价 1 s 周期）。
  - **PDF 注释小笔误**：`slepp` → `sleep`。
  - **重要工程坑（构造函数阻塞）**：这里在 `TimeNode()` 构造函数里直接跑了 `while (rclcpp::ok())` 死循环！意味着程序根本**永远走不到 `rclcpp::spin(...)`**。虽然只打印日志能跑起来，但如果这个节点以后再加订阅者、定时器或服务，它们的回调**一个都不会触发**！正确做法是在单独子线程里跑 `rate_fn()`，或者改用 `create_wall_timer` / `create_timer`。

```python
import rclpy
from rclpy.node import Node
import time
import threading
class TimeNode(Node):
    def __init__(self):
        super().__init__('time_py_node')
        self.rate_fn()

    def rate_fn(self):
        self.rate = self.create_rate(1.0)  # 1 Hz
        # 不能在主线中直接操作，否则会被挂起
        # while rclpy.ok():
        #     self.get_logger().info('+++++++++++++' )
        #     self.rate.sleep()

        # 解决方案 1：使用 Python 的 time
        while rclpy.ok():
            self.get_logger().info('+++++++++++++' )
            time.sleep(1.0)
        # 解决方案 2：创建子线程
        thread = threading.Thread(target=self.thread_fn)
        thread.start()
    def thread_fn(self):
```

- **精讲（Python 两大真实 Bug / 必考坑！）**：
  1. **PDF 注释错字**：`主线` → **`主线程`**。为什么 `self.rate.sleep()` 在主线程里会被挂起死锁？因为 `rclpy` 的 `Rate.sleep()` 内部依赖 ROS 时钟与 executor 唤醒机制；当 `__init__` 还没返回、`rclpy.spin()` 还没启动时，没有任何线程去推进回调/更新 `/clock`，主线程就永久睡死在那里！
  2. **代码不可达 Bug**：原文把**解决方案 1** 的 `while rclpy.ok():` 死循环没有注释掉，导致下面的**解决方案 2**（`thread = threading.Thread(...)`）**永远不会被执行**！实操测试方案 2 时必须先注释掉方案 1。
  3. **仿真时钟关键区别（`use_sim_time:=true`）**：
     - 方案 1 的 `time.sleep(1.0)` 睡的是**真实挂钟时间（wall clock）**，不管 Gazebo 暂停或加速（比如 2x 速），它永远按现实 1 秒走。
     - 方案 2 的 `self.create_rate(1.0)`（搭配后台 `rclpy.spin` 推进 `/clock`）遵循**节点时钟**，在 Gazebo 或 `ros2 bag play --clock` 下能跟随仿真时间自动暂停/变速！另外 `rclpy` 节点若要正常退出子线程，建议设置 `daemon=True` 并在 `shutdown` 时停止循环。

---

## 第 3 页：Python 子线程续尾 与 时间 API_Time 引入

> 原文：

```python
        while rclpy.ok():
            self.get_logger().info('+++++++++++++' )
            self.rate.sleep()
def main():
    rclpy.init()
    rclpy.spin(TimeNode())
    rclpy.shutdown()
if __name__ == '__main__':
    main()
```

- **精讲**：接第 2 页末尾，只有把方案 2 的线程跑起来，主线程才能顺利进入 `rclpy.spin(TimeNode())`，一边推进时钟回调，一边让子线程里的 `self.rate.sleep()` 正常工作。

> 原文：
> 时间 API_Time
>
> C++ 版本

```cpp
#include "rclcpp/rclcpp.hpp"
using namespace std::chrono_literals;
class TimeNode : public rclcpp::Node{
  public:
  TimeNode() : Node("time_cpp_node"){
        time_fn();
    }
  private:
```

- **精讲**：`Time` 表示时间轴上的一个**具体时刻（时间戳）**，比如"消息是在哪一秒哪一纳秒拍到的"（所有传感器消息的 `header.stamp` 都是 `Time`）。C++ 实现正文见第 4 页。

---

## 第 4 页：`Time` 的 C++ 与 Python 实现

> 原文：
> Python 版本

```cpp
    void time_fn(){
      rclcpp::Time time1(500000000L);
      rclcpp::Time time2(2,400000000L);
      rclcpp::Time right_time = this->now();
      RCLCPP_INFO(this->get_logger(),"time1 秒 :%.2f, time1 纳秒 : %ld", time1.seconds(),time1.nanoseconds());
      RCLCPP_INFO(this->get_logger(),"time2 秒 :%.2f, time2 纳秒 : %ld", time2.seconds(),time2.nanoseconds());
      RCLCPP_INFO(this->get_logger(),"right_time 秒 :%.2f , right_time: %ld", right_time.seconds(),right_time.nanoseconds());
    }

};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<TimeNode>());
    rclcpp::shutdown();
    return 0;
}
```

- **精讲（C++）**：
  - `rclcpp::Time time1(500000000L)`：单参数构造，单位是**纳秒**（`5e8 ns = 0.50 s`），后加 `L` 防止整型溢出。
  - `rclcpp::Time time2(2, 400000000L)`：双参数构造，`(秒, 纳秒)`，即 `2.40 s = 2,400,000,000 ns`。
  - `this->now()`：获取节点当前 ROS 时钟时刻（若 `use_sim_time:=true` 且 `/clock` 已发布，返回仿真时间；若未启用仿真时间，返回 Unix 纪元至今的系统秒数，例如 `1744614015.xx`）。
  - 注意 `time1.seconds()` 返回 `double` 浮点数，`time1.nanoseconds()` 返回 `int64_t` 总纳秒数（所以用 `%ld` 打印）。

```python
import rclpy
from rclpy.node import Node
import time
import threading
from rclpy.time import Time
class TimeNode(Node):
    def __init__(self):
        super().__init__('time_py_node')
        self.time_fn()

    def time_fn(self):
        t1 = Time(seconds=5,nanoseconds=600000000)
        right_now = self.get_clock().now()
        self.get_logger().info("s = %.2f, ns = %d" % (t1.seconds_nanoseconds()[0],t1.seconds_nanoseconds()[1]))
        self.get_logger().info("s = %.2f, ns = %d" % (right_now.seconds_nanoseconds()[0],right_now.seconds_nanoseconds()[1]))
        self.get_logger().info("ns = %d" % right_now.nanoseconds)
        self.get_logger().info("ns = %d" % t1.nanoseconds)
def main():
    rclpy.init()
    rclpy.spin(TimeNode())
    rclpy.shutdown()
if __name__ == '__main__':
    main()
```

- **精讲（Python 关键打印细节！）**：
  - `t1.seconds_nanoseconds()` 返回的是**整数元组** `(整数秒, 剩余纳秒)`，例如 `(5, 600000000)`！所以原文用 `"s = %.2f, ns = %d"` 打印 `seconds_nanoseconds()[0]` 时，输出是 `s = 5.00, ns = 600000000`，**不是 `5.60`**！想打印带小数的总秒数，应写成 `t1.nanoseconds / 1e9`（即 `5.60`）。
  - 注意 `import time` 和 `import threading` 是复制第 2 页代码留下的未用导入。
  - **Jazzy/Humble 跨时钟提示**：`Time(seconds=5, ...)` 默认 `clock_type=ClockType.SYSTEM_TIME`，而 `self.get_clock().now()` 在 `use_sim_time:=true` 时是 `ROS_TIME`——不同 `clock_type` 的 `Time` 不能直接相减，会抛出异常！

---

## 第 5 页：时间 API_Duration（C++ 实现）

> 原文：
> 时间 API_Duration
>
> C++ 实现

```cpp
#include "rclcpp/rclcpp.hpp"
using namespace std::chrono_literals;
class TimeNode : public rclcpp::Node{
  public:
  TimeNode() : Node("time_cpp_node"){
        duration_fn();
    }
  private:
    void duration_fn(){
      rclcpp::Duration duration1(1s);
      rclcpp::Duration duration2(2,400000000L); // 2s 400ms
      rclcpp::Duration right_duration = this->now() - this->now();
      RCLCPP_INFO(this->get_logger(),"duration1 秒 :%.2f, duration1 纳秒 : %ld", duration1.seconds(),duration1.nanoseconds());
```

- **精讲**：
  - `rclcpp::Duration` 表示**持续时间（时间段）**，比如"超时 0.5 秒"、"巡检驻留 3 秒"。
  - `duration1(1s)` 使用 `std::chrono_literals`；`duration2(2, 400000000L)` 为 2 秒 + 400 毫秒。
  - `this->now() - this->now()` 演示了核心运算：**时刻 - 时刻 = 时间段**（两次连续调用极快，结果通常是几百到几千纳秒，显示成 `0.00 秒`）。
  - **与 `patrol_bot` 关联**：安全看门狗超时检测（`0.5s` 内没收到新 `/cmd_vel` 就自动停车，参见 [safety_watchdog.py](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_core/patrol_core/core/safety_watchdog.py)）以及 `PatrolInspect.action` 中的驻留时间 `inspect_dwell_sec`（[PatrolInspect.action](file:///C:/Users/root/orca/projects/pdf_reader/ros2_ws/src/patrol_interfaces/action/PatrolInspect.action#L4)）都是典型的 `Duration` 语义！

---

## 第 6 页：Duration（续）、Python 实现与 Time/Duration 区别

> 原文：
> Python 实现
>
> Time 和 Duration 的区别
> Time：指具体的一个时刻， t1 = Time(seconds=5,nanoseconds=600000000) 是距离时间戳过去 5.6 秒
> Duration：指一个时间区间， duration = Duration(seconds=5, nanoseconds=600000000) 持续 5.6 秒

```cpp
      RCLCPP_INFO(this->get_logger(),"duration2 秒 :%.2f, duration2 纳秒 : %ld", duration2.seconds(),duration2.nanoseconds());
      RCLCPP_INFO(this->get_logger(),"right_duration 秒 :%.2f , right_duration: %ld", right_duration.seconds(),right_duration.nanoseconds());
    }
};
int main(int argc, char const *argv[]){
    rclcpp::init(argc,argv);
    rclcpp::spin(std::make_shared<TimeNode>());
    rclcpp::shutdown();
    return 0;
}
```

```python
import rclpy
from rclpy.node import Node
import time
import threading
from rclpy.time import Time
from rclpy.duration import Duration
class TimeNode(Node):
    def __init__(self):
        super().__init__('time_py_node')
        self.duration_fn()
    def duration_fn(self):
        # 1. Duration
        duration = Duration(seconds=5, nanoseconds=600000000)
        self.get_logger().info(" 纳秒 = %d" % duration.nanoseconds)
def main():
    rclpy.init()
    rclpy.spin(TimeNode())
    rclpy.shutdown()
if __name__ == '__main__':
    main()
```

- **精讲**：
  - **用生活类比秒懂区别**：
    - `Time` = **"今天下午 3 点 05 分"**（钟表指针指向的某个瞬间）。
    - `Duration` = **"午睡睡了 20 分钟"**（一段长度，没有具体起点）。
    - 合法运算：`Time - Time = Duration`、`Time ± Duration = Time`、`Duration ± Duration = Duration`；**`Time + Time` 没有物理意义！**
  - **表述勘误**：原文 `"是距离时间戳过去 5.6 秒"` 更准确应为"距离**时间纪元起点（Epoch）**过去 5.6 秒"——系统时钟纪元是 `1970-01-01 00:00:00 UTC`，仿真时钟纪元是仿真启动时刻 `t = 0`。

---

## 第 7 页：空白尾页

> 原文：（本页 0 字符，无图片）

- **精讲**：第 7 页为 PDF 导出时产生的**空白尾页**，无任何文字或图示内容。

---

## 本篇速查表

| 类型 | C++ (`rclcpp`) | Python (`rclpy`) | 典型用途 |
| --- | --- | --- | --- |
| `Rate` | `rclcpp::Rate r(500ms);` 或 `r(2.0);` | `r = self.create_rate(2.0)`（需子线程+`spin`） | 固定频率循环控制（尽量优先用 Timer） |
| `Time` | `this->now()` / `rclcpp::Time(s, ns)` | `self.get_clock().now()` / `Time(seconds=s, nanoseconds=ns)` | 消息时间戳 `header.stamp`、TF2 时刻查询 |
| `Duration` | `rclcpp::Duration(1s)` / `t2 - t1` | `Duration(seconds=5, nanoseconds=600000000)` | 超时判断、驻留时长、时间偏移 |

- **避坑清单**：① p.2 C++ `slepp` → `sleep`，且构造函数死循环会饿死 `spin`；② p.2 Python `主线` → `主线程`，且方案 1 未注释导致方案 2 成为死代码；③ `time.sleep` 不跟随 `/clock`（`use_sim_time:=true` 慎用！）；④ p.4 Python `seconds_nanoseconds()[0]` 是整数秒，打印小数秒用 `.nanoseconds / 1e9`；⑤ 不同 `clock_type` 的 `Time` 不可直接相减；⑥ p.7 为空白尾页。

[返回总索引](../00_PDF逐句精读总索引.md)
