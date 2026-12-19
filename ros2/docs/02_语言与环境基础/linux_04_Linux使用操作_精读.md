# 04_Linux使用操作 — 逐页精读

> **来源 PDF**：`2 ROS2语言基础/linux/文档/04_Linux使用操作.pdf`（共 **59 页**，提取 **19,137 字符**，含图页 59 页）
> **对应提取文本**：[04_Linux使用操作.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2%20ROS2语言基础/linux/文档/04_Linux使用操作.txt)
> **低文本/截图页说明**：共 **2 页** 提取字符 `< 30`：`p.14`（2 字，含 3 图：VMware 网络模式图示）、`p.59`（2 字，含 1 图：末页截图）。
> **ROS2 / OriginBot 关键关联**：软链接 `ln -s`（ROS2 `install/` 与 `udev` 设备别名原理）、`systemctl`（管理 SSH、NetworkManager 或机器人开机自启服务）、IP/固定静态 IP（DDS 分布式通信 + SSH 稳定连 OriginBot）、`ps -aux | grep` 与 `kill`（排查僵尸 ROS2 节点进程）、`top`/`df -h`（监控机载板卡 CPU/内存/SD 卡剩余空间）、环境变量与 **`source ~/.bashrc`**（ROS2 环境激活核心！）、`tar`/`unzip`、`apt` vs `yum`、国内镜像源与源码编译 `configure -> make -> make install`。

---

## 第 1 页

> 原文：
> ln创建链接
> 在Linux中，可以给文件创建链接。链接的意思可以理解是快捷方式，它指向另一个文件或目录。
> 软链接
> 软连接（也叫符号链接）是一种特殊类型的文件，它指向另一个文件或目录
> ```bash
> ln -s 原文件路径 符号链接
> # 在当前目录下创建一个名为link_to_file的软链接，指向/home/user/file1
> ln -s /home/user/file1 link_to_file
> ```

- **精讲**：**软链接（`-s`）**就像 Windows 快捷方式：删了软链接不影响原文件，但删了原文件软链接就会“悬空失效”。
- **ROS2 关联**：`colcon build --symlink-install` 就是靠软链接把 Python 脚本/YAML/launch 链进 `install/`，改完代码无需重编译即可生效；`udev` 规则里 `SYMLINK+="lidar"` 也是把 `/dev/ttyUSB0` 映射成固定名字 `/dev/lidar`！

## 第 2 页

> 原文：
> 硬链接
> 硬链接也是一种链接方式，它允许一个文件有多个名称，但是它们都指向文件系统中同一个数据块
> 如果原始文件被删除了，硬链接仍然可以继续使用，因为它们仍然指向同一组数据块
> ```bash
> ln 原文件路径 符号链接
> # 当前目录下创建一个名为hard_link_to_file的硬链接，指向/home/user/file1
> ln /home/user/file1 hard_link_to_file
> ```
> 实时效果反馈
> 1. 在 Linux 中，以下哪项描述是正确的？
> A 软链接类似于 Windows 中的快捷方式，它只是一个指向另一个文件或目录的别名

- **精讲**：硬链接相当于“同一份数据块（inode）的另一个名字”，不能跨分区、不能链接目录，但删了原文件名数据依然在（直到所有硬链接都被删光）。日常开发 99% 场景用软链接 `ln -s`。

## 第 3 页

> 原文：
> B 硬链接是创建一个指向原始文件的完全相同的副本
> C 软链接一般比硬链接更占用磁盘空间
> D 创建软链接需要使用“ln -h”命令
> 答案：`1=>A`
> Systemctl命令
> Linux系统很多软件（内置或第三方）均支持使用systemctl命令控制：启动、停止、开机自启
> 能够被systemctl管理的软件，一般也称之为：服务
> ```bash
> systemctl [操作] 服务名
> ```
> 操作：start 开启服务、stop 停止服务、status 查看当前服务状态

- **精讲**：`systemctl` 是现代 Linux（CentOS 7+、Ubuntu 16.04+）的服务总管。
- **ROS2 / OriginBot 场景**：排查 SSH 连不上小车时，在小车端跑 `sudo systemctl status ssh`（Ubuntu 服务名多为 `ssh`；CentOS 为 `sshd`）；部署机器人产品时也会写 `.service` 文件让 ROS2 `launch` 开机自启。

## 第 4 页

> 原文：
> `enable` 开启开机自启动；`disable` 关闭开机自启动
> 系统内置的服务比较多，比如：`NetworkManager`（主网络服务）、`network`（副网络服务）、`firewalld`（防火墙服务）、`sshd`（ssh服务）
> 查看可以使用的服务
> ```bash
> ls /usr/lib/systemd/system/
> ```
> 实时效果反馈
> 1. 以下哪个命令可以启动一个被systemctl管理的服务？
> A `systemctl start service_name`  B `service start service_name`
> C `systemctl enable service_name`  D `service enable service_name`
> 答案：`1=>A`
> 日期与时区

- **精讲**：记住区别：`start`/`stop` 管**现在**，`enable`/`disable` 管**下次开机**；立即启动并设为开机自启可写成 `sudo systemctl enable --now ssh`。

## 第 5 页

> 原文：
> date命令
> 通过date命令可以在命令行中查看系统的时间
> ```bash
> date [选项] [+格式化字符串]
> ```
> 选项：`-d` 按照给定的字符串显示日期，一般用于日期计算
> 格式化字符串：`%Y` 年、`%y` 后两位、`%m` 月、`%d` 日、`%H` 时、`%M` 分、`%S` 秒、`%s` 自 1970-01-01 00:00:00 UTC 到现在的秒数

- **精讲**：`%s` 是 Unix 时间戳（ROS2 `Header.stamp` 时间戳也是基于 Epoch 秒/纳秒计数的）。写自动录制 `rosbag2` 脚本时常用 `date "+%Y%m%d_%H%M%S"` 当包名后缀！

## 第 6 页

> 原文：
> ```bash
> # 查看当前时间
> date
> # 按照指定格式显示日期
> date "+%Y-%m-%d %H:%M:%S"
> # 日期的加减 year month day hour minute second
> date -d "+1 day"  "+%Y-%m-%d
> date -d "-1 day"  "+%Y-%m-%d
> date -d "+1 month"  "+%Y-%m-%d
> date -d "+1 year"  "+%Y-%m-%d
> ```
> 修改Linux时区
> 将系统自带的localtime文件删除，并将 `/usr/share/zoneinfo/Asia/Shanghai` 文件链接为localtime文件即可（注意：要有root管理员的权限）
> ```bash
> rm -f /etc/localtime
> sudo ln -s /usr/share/zoneinfo/Asia/Shanghai /etc/localtime
> ```
> 实时效果反馈
> 1. 以下哪个选项可以在Linux中显示当前日期和时间？

- **精讲**：注意原稿 4 条 `date -d` 命令末尾漏掉了闭合双引号 `"`，实操应补全为 `date -d "+1 day" "+%Y-%m-%d"`。在 Ubuntu 上改时区还有更规范的一句话命令：`sudo timedatectl set-timezone Asia/Shanghai`。
- **ROS2 关联**：多机（PC + OriginBot）分布式通信、TF2 坐标变换对**系统时钟同步**极度敏感，时间差几秒 TF 就会报 `extrapolation into the future`！

## 第 7 页

> 原文：
> A `date -r now`  B `date -s now`  C `date -u now`  D `date`
> 答案：`1=>D`
> IP地址与主机机名
> IP地址
> 每一台联网的电脑都会有一个地址，用于和其它计算机进行通讯
> IP地址主要有2个版本，V4版本和V6版本（V6很少用）
> IPv4版本的地址格式是：a.b.c.d，其中abcd表示0~255的数字，如 `192.168.66.101` 就是一个标准的IP地址
> 可以通过命令：`ip addr` 查看本机的ip地址

- **精讲**：`ip addr`（简写 `ip a`）是你连接 OriginBot 或调试 ROS2 DDS 分布式组网时敲得最多的网络命令之一，确认小车和 PC 在同一网段（例如 `192.168.x.x`）。注：原文标题“主机机名”为原稿叠字笔误。

## 第 8 页

> 原文：
> 特殊IP地址
> `127.0.0.1`，这个IP地址用于指代本机
> `0.0.0.0`，特殊IP地址：可以用于指代本机；可以在端口绑定中用来确定绑定关系；在一些IP地址限制中，表示所有IP的意思，如放行规则设置为0.0.0.0，表示允许任意IP访问
> 主机名
> 每一台电脑除了对外联络地址（IP地址）以外，也可以有一个名字，称之为主机名
> 无论是Windows、Mac、Linux系统，都可以给系统设置主机名

- **精讲**：记住 **`127.0.0.1`（localhost）只允许本机自己访问自己**，而 **`0.0.0.0`** 监听本机所有网卡。例如在 OriginBot 上启 `web_video_server` 或 FastAPI 控制台时，绑 `127.0.0.1` 手机/PC 根本连不上，必须绑 `0.0.0.0`！

## 第 9 页

> 原文：
> 修改主机名
> 通过命令：`hostnamectl set-hostname 新的主机名`
> 通过修改文件：`vim /etc/hostname`
> 注意：有时即使设置了，也不是自己设置的名字，原因有2种：设置好没有重启；或主机名是 localhost/localhost.localdomain 触发 DNS 逆向解析
> 解决方案：
> 修改 `/etc/hosts` 文件，追加内容
> ```text
> # ip 主机名
> 192.168.66.101 myname
> ```
> 修改 `/etc/sysconfig/network` 文件中HOSTNAME的值（注：CentOS/RHEL 系文件）
> ```text
> NETWORKING=yes
> HOSTNAME=myname
> ```
> 重启服务器

- **精讲**：`/etc/hosts` 就像本机的私人通讯录（优先于 DNS 解析）。多台机器人组网时把小车 IP 和主机名写进去，SSH 和访问 Web 端会省事很多。

## 第 10 页

> 原文：
> 实时效果反馈
> 1. 以下哪个文件可以设置Linux主机名？
> A `/etc/passwd`  B `/etc/resolv.conf`  C `/etc/network/interfaces`  D `/etc/hostname`
> 答案：`1=>D`
> 修改IP地址
> 目前我们虚拟机的Linux操作系统，其IP地址是通过DHCP服务获取的

- **精讲**：答案选 D。

## 第 11 页

> 原文：
> DHCP：动态获取IP地址，即每次重启设备后都会获取一次，可能导致IP地址频繁变更
> 问题：远程连接到Linux系统，如果IP地址经常变化，很麻烦！配置了虚拟机IP地址的服务，如果IP频繁更改，也需要更新！
> 解决方案：固定IP地址
> 找到可以使用的IP地址范围

- **精讲**：同样是 OriginBot 实战痛点：小车每次开机 IP 变了就得重新找 IP 连 SSH。可在路由器里给小车 MAC 地址做 **DHCP 静态绑定**，或者在小车上配置静态 IP。

## 第 12 页

> 原文：
> 设置IP
> 编辑 `/etc/sysconfig/network-scripts/ifcfg-ens33` 文件,修改关键内容为：
> ```ini
> BOOTPROTO="static"
> IPADDR="192.168.247.129"
> NETMASK="255.255.255.0"
> GATEWAY="192.168.247.2"
> DNS1="192.168.247.2"
> ```
> 重启网卡服务即可：`systemctl restart network`

- **精讲**：**发行版差异提醒**：这是 **CentOS 7** 的写法！如果你用的是 **Ubuntu 22.04（ROS2 推荐）**，静态 IP 在 `/etc/netplan/*.yaml`（改完执行 `sudo netplan apply`）或桌面版 NetworkManager/nmcli 中配置，而不是 `/etc/sysconfig/network-scripts/`。

## 第 13 页

> 原文：
> 实时效果反馈
> 1. 如何在Linux系统中配置静态IP地址？
> A 在 `/etc/sysconfig/network-scripts/ifcfg-ens33` 文件中进行设置
> B 在 `/etc/network/interfaces` 文件中进行设置
> C 在 `/etc/passwd` 文件中进行设置
> D 在 `/etc/group` 文件中进行设置
> 答案：`1=>A`
> Windows链接VMWare虚拟机网络原理

- **精讲**：CentOS 7 题目选 A（老版 Debian/Ubuntu 曾用 B 中的 `/etc/network/interfaces`，现代 Ubuntu 用 Netplan）。末尾引出 VMware 网络原理图示。

## 第 14 页

> 原文：（仅页码 `14`，含 3 张配图）

- **精讲**：⚠️ **低文本截图页（<30 字符，含 3 图）**。展示 Windows 宿主机与 VMware 虚拟网卡（NAT/桥接/仅主机）的网络连接原理图，无额外可提取文字，对照原 PDF 第 14 页观看。
- **ROS2 提示**：想让虚拟机 Ubuntu 和局域网里的 OriginBot 实体小车做 ROS2 分布式通信，VMware 网络通常需要设成**桥接模式（Bridged）**，否则 NAT 隔绝会导致 DDS 组播发现不到对方节点。

## 第 15 页

> 原文：
> 进程查看-ps命令
> 程序运行在计算机操作系统中，由操作系统进行管理。为了管理正在运行的程序，每个程序在运行时都被注册到操作系统中，形成进程

- **精讲**：磁盘上躺着的可执行文件叫**程序**；双击或命令跑起来占用 CPU/内存的活实例叫**进程**。

## 第 16 页

> 原文：
> 每个进程都有一个独特的进程ID（进程号），用来区别不同的进程。进程ID通常是唯一的，而且在同一时间内不会被其他进程使用。当操作系统需要对某个进程进行操作时，可以通过进程ID来定位到该进程，并进行相应的管理和控制
> 操作系统通过监控进程的运行状态，保证各个进程能够共享CPU、内存等资源，实现多任务的并发执行，提高计算机的效率和利用率。同时，操作系统还可以通过调度算法来控制进程的执行顺序，保证系统的稳定性和可靠性

- **精讲**：每个运行中的 ROS2 节点（如 `turtlesim_node`、`nav2_bt_navigator`、雷达驱动）都有唯一的 PID。一旦某节点卡死、后台残留霸占了串口 `/dev/ttyUSB0`，就靠 PID 把它精准清掉。

## 第 17 页

> 原文：
> 语法：`ps [options] [--help]`
> 参数：`-A` 列出所有的进程；`-w` 显示加宽；`-au` 显示较详细的资讯；`-aux` 显示所有包含其他使用者的进程
> 内容信息：
> | 列名 | 含义 |
> | --- | --- |
> | `USER` | 进程所属的用户 |
> | `PID` | 进程的进程号ID |
> | `%CPU` | 占用的 CPU 使用率 |
> | `%MEM` | 占用的内存使用率 |
> | `VSZ` | 占用的虚拟内存大小 |
> | `RSS` | 占用的内存大小 |
> | `TTY` | 终端的次要装置号码 (minor device number of tty) |
> | `STAT` | 进程状态: S 静止状态, < 高优先级, N 低优先级, T 暂停执行 |
> | `START` | 行程开始时间 |
> | `TIME` | 执行的时间 |

- **精讲**：`ps aux`（BSD 风格，也可以写成 `ps -aux`）看懂 4 列就够排查 80% 问题：`USER`、`PID`、`%CPU/%MEM`、`COMMAND`。

## 第 18 页

> 原文：
> （表格续）`COMMAND`：所执行的指令
> 查找指定进程（注：原文“制定”为笔误）
> ```bash
> ps -aux | grep python
> ```
> 提示：因为是字符串数据过滤，所以任何数据都可以用来过滤
> 关闭进程
> ```bash
> kill -9 进程ID
> ```
> 选项：`-9`，表示强制关闭进程
> 实时效果反馈
> 1. 在Linux系统中，以下命令可以查看当前正在运行的进程的详细信息的是？
> A `ps -aux`  B `kill -9 进程`

- **精讲**：**ROS2 必用排错招式**：`ps aux | grep ros`（或 `gazebo`、`gzserver`），找到残留进程 PID。先尝试温和关闭 `kill PID`（SIGTERM，让节点有机会优雅释放串口），实在卡死再用 **`kill -9 PID`**（SIGKILL，强杀）。

## 第 19 页

> 原文：
> C `process`  D `cat process`
> 答案：`1=>A`
> 查看端口-netstat
> 在计算机网络中，端口是一个用来区分不同应用程序或进程的数字标识符
> 在Linux系统中，端口号是一个16位的整数，取值范围是0~65535
> 公认端口：1~1023，通常用于一些系统内置或知名程序的预留使用（如 SSH 22、HTTPS 443）
> 注册端口：1024~49151，通常可以随意使用，用于松散的绑定一些程序\服务
> 动态端口：49152~65535，通常不会固定绑定程序，而是当程序对外进行网络链接时，用于临时使用

- **精讲**：记住两个常用端口：SSH **22**（MobaXterm 连小车），以及 ROS2 DDS 默认发现端口位于 `7400+`（由 `ROS_DOMAIN_ID` 决定，这就是第 3 章分布式通信里域 ID 计算规则的底层来源）。

## 第 20 页

> 原文：
> 语法：`netstat [选项]`
> 主要选项：`-a` 所有连线中的 Socket、`-l` 监听中 Socket、`-n` 直接显示 IP/数字端口、`-p` 显示占用程序 PID 与名称、`-t` TCP、`-u` UDP、`-r` 路由表、`-i` 网络界面等（其余 `-A/-c/-C/-e/-F/-g/-h/-M/-N/-o/-s/-v/-V/-w/-x/--ip` 详见原文）
> 注意：如果不能使用，可以先安装下命令

- **精讲**：现代 Ubuntu 上也可以直接用系统自带的更快替代命令 **`ss -tulpn`**（选项几乎和 `netstat -tulpn` 一模一样！）。

## 第 21 页

> 原文：
> ```bash
> yum -y install net-tools
> netstat -nptl | grep 端口号
> ```
> 提示：如果想要快速找到数据，可以结合管道与grep筛选
> 实时效果反馈
> 1. 在Linux中使用netstat命令可以查看以下信息：
> A 已经打开的端口及其所对应的进程  B 系统的内核版本号  C CPU使用率  D 用户登录信息
> 答案：`1=>A`
> 主机状态-系统资源占用情况

- **精讲**：Ubuntu 安装 `netstat` 用 `sudo apt install net-tools`。排错 `Address already in use`（端口被占用）就靠 `sudo netstat -nptl | grep 8080`。

## 第 22 页

> 原文：
> 在Linux中，为了更好的管理系统，这时就需要可以了解服务器运行状态
> 可以通过top命令查看CPU、内存使用情况，类似Windows的任务管理器
> 默认每5秒刷新一次，语法：直接输入top即可，按q或ctrl + c退出
> 参数说明：`d` 改变更新速度（交互按 `s`）、`q` 无延迟、`c` 切换完整路径与名称、`S` 累积模式、`s` 安全模式

- **精讲**：`top` 是 Linux 命令行版任务管理器（在 Ubuntu 装一个 `htop` 更好看、支持鼠标和彩色条！）。跑 SLAM / Nav2 / YOLO 视觉识别时开着它盯 OriginBot CPU 与内存是否吃满或 OOM。

## 第 23 页

> 原文：
> 系统状态：
> | 内容 | 含义 |
> | --- | --- |
> | `top - 10:14:15` | 系统当前时间 |
> | `up 9:44` | 系统到目前为止已运行的时间 |
> | `1 user` | 当前登录系统的用户数量 |
> | `load average: 0.00, 0.01, 0.03` | 系统负载（1分钟、5分钟、15分钟平均值） |
>
> 补充参数：`i` 忽略 idle/zombie；`n` 更新次数后退出；`b` 批处理模式输出到文件
> Task 进程状态：Linux 一般有 5 种状态：`D` 不可中断睡眠（通常 IO 阻塞）、`R` 运行态、`S` 睡眠态、`T` 已停止、`z` 僵尸态（标准输出为大写 `Z`）

- **精讲**：看 `load average` 要对照 CPU 核心数：如果 4 核机载板负载长期 `> 4.0`，说明计算队列已经开始排队卡顿了！

## 第 24 页

> 原文：
> CPU 状态：
> | 字段 | 含义 | 关注度 |
> | --- | --- | --- |
> | `us` | 用户空间占用CPU百分比 | 重要 |
> | `sy` | 内核空间占用CPU百分比 | 重要 |
> | `ni` | 改变过优先级的进程占用CPU百分比 | |
> | `id` | 空闲CPU百分比 | 重要 |
> | `wa` | 等待输入的CPU百分比（IO 等待） | 重要 |
> | `hi` / `si` | 硬中断 / 软中断CPU百分比 | 重要 |
> | `st` | 虚拟CPU等待实际CPU的时间百分比 | 重要 |
>
> Mem内存信息（物理内存）：总量、空闲、已使用、内核缓存（buffer/cache）
> 说明：buffer 和 cache 用于减少磁盘 I/O、提升频繁访问文件命中率

- **精讲**：跑机器人视觉/SLAM 时重点盯 `us`（算法算力）和 `wa`（SD 卡读写瓶颈，如狂录 rosbag2 写爆卡速）；看可用内存别只看 `free`，要看包含可回收缓存的 `avail Mem`（或用 `free -h`）。

## 第 25 页

> 原文：
> 进程信息列：`PID`、`USER`、`PR` 优先级、`NI` nice 值、`VIRT` 虚拟内存、`RES` 常驻物理内存（未换出）、`SHR` 共享内存、`S` 状态、`%CPU`、`%MEM`、`TIME+`、`COMMAND`
> 提示：cache 命中率低时考虑 drop cache（注：实际生产中很少手动清 cache）
> Swap 交换内存（虚拟内存）：总量、空闲、已使用、缓冲

- **精讲**：排查内存泄漏时盯紧 **`RES`**（真实吃掉的物理内存）是不是一路只涨不跌；在嵌入式小车（如 2GB/4GB 内存）上编译大 C++ ROS2 包时，若 `colcon build` 被编译器杀掉（Killed），常见解法是加 Swap 或限制并发 `--parallel-workers 1`。

## 第 26 页

> 原文：
> 实时效果反馈
> 1. 在Linux中使用top命令不可以查看信息是哪个：
> A CPU的使用率  B 内存的使用率  C 进程的运行状态  D 硬盘的使用状态
> 答案：`1=>D`
> 主机状态-磁盘信息监控
> df命令
> Linux df（英文全拼：disk free） 命令用于显示目前在 Linux 系统上的文件系统磁盘使用情况统计

- **精讲**：`top` 看 CPU/内存/进程，看**硬盘空间**要用 `df -h`（或查某目录大小用 `du -sh *`）。答案选 D。

## 第 27 页

> 原文：
> 常用选项：`-a/--all`、`-h/--human-readable`（人类可读单位）、`-H/--si`（1000 进制）、`-i/--inodes`（inode 数）、`-T/--print-type`（文件系统类型）、`-t/-x`、`-l`、`-P`、`--block-size`、`--total`
> ```bash
> df [选项]...
> df
> df --total
> df -h
> ```
> 实时效果反馈
> 1. 在Linux中, 以下哪个选项正确描述了 df 命令的功能：
> A 显示当前目录下的文件和目录  B 显示指定文件的内容

- **精讲**：背熟 **`df -h`**（查分区剩余空间，防录 `rosbag2` 或下载模型塞满 SD 卡导致系统起不来）和 `df -i`（查小文件 inode 是否耗尽）。

## 第 28 页

> 原文：
> C 显示文件系统的空间占用情况  D 显示文件系统的权限设置
> 答案：`1=>C`
> 环境变量
> 环境变量是一种在操作系统（Windows、Mac、Linux）中存储的特殊字符串值，它们可以用于配置操作系统和应用程序的行为。
> Linux系统中有许多环境变量，包括PATH、HOME、LANG等。
> 环境变量是一种KeyValue型结构
> 在Linux中，可以通过 env 命令查看当前系统中记录的环境变量

- **精讲**：**ROS2 排障第一铁律**：一旦报 `Package not found`、`ros2: command not found` 或两个终端收不到彼此话题，立刻敲 **`env | grep -E "ROS|AMENT"`**！你会看到 `ROS_DISTRO`、`ROS_DOMAIN_ID`、`ROS_LOCALHOST_ONLY`、`AMENT_PREFIX_PATH` 等键值对。

## 第 29 页

> 原文：
> 环境变量：PATH
> 在Linux系统中，环境变量PATH是一个非常重要的变量。它是由一组用冒号(:)隔开的路径组成的字符串，这些路径告诉操作系统去哪里查找可执行文件
> 当我们在终端输入一个命令时，Linux会按照PATH变量中指定的路径顺序依次查找，直到找到对应的可执行文件为止。如果最终没有找到对应的可执行文件，就会提示“command not found”的错误信息

- **精讲**：`PATH` 是用 **冒号 `:`** 分隔的目录清单（Windows 用分号 `;`），且**按顺序匹配第一个**——这就是为什么一旦 Conda 把自己的路径插到 `/usr/bin` 前面，敲 `python3` 就会先命中 Conda！

## 第 30 页

> 原文：
> 修改环境变量方式
> 1. 直接使用 `export` 命令设置环境变量：
> ```bash
> export MY_VAR=my_value
> ```
> 注意：此方法设置的环境变量只会在当前终端窗口中生效，关闭后失效
> 2. 在 `~/.bashrc` 或 `~/.bash_profile` 文件中添加环境变量，例如在 `~/.bashrc` 文件末尾添加：
> ```bash
> MY_VAR=my_value
> ```
> （勘误提示：要让子进程如 Python/C++ 节点也看到它，应写成 `export MY_VAR=my_value`！）
> 提示：`.bashrc` 每次打开新终端窗口读取执行；`.bash_profile` 在用户首次登录系统时读取执行一次
> 说明：配置环境变量，通过 `source 配置文件` ，进行立刻生效,或者重新开启shell窗口

- **精讲**：**全篇与 ROS2 绑定最深的一页！**
  - `export ROS_DOMAIN_ID=42` → 只在当前终端生效；
  - `echo "export ROS_DOMAIN_ID=42" >> ~/.bashrc` + **`source ~/.bashrc`** → 立刻生效且以后每个新终端自动生效！
  - 同理 **`source /opt/ros/humble/setup.bash`** 和 **`source ~/ros2_ws/install/setup.bash`** 的本质，就是把 ROS2 的路径追加进 `PATH`、`AMENT_PREFIX_PATH`、`PYTHONPATH`、`LD_LIBRARY_PATH`！

## 第 31 页

> 原文：
> 实时效果反馈
> 1. 若要设置环境变量MYVAR,使之在当前shell中生效,应使用哪个命令?
> A `export MYVAR=somevalue`  B `set MYVAR=somevalue`  C `MYVAR=somevalue`  D `ENV MYVAR=somevalue`
> 答案：`1=>A`
> 网络请求-ping测试链接状态
> ping
> ping命令用于测试主机之间的网络连接，可以用于检测网络连接是否正常,路由是否被正确配置,主机是否正在运行等

- **精讲**：`export MYVAR=somevalue` 不仅在当前 shell 生效，还会**传递给子进程**（区别于普通 shell 变量 `MYVAR=somevalue`）。答案选 A。

## 第 32 页

> 原文：
> ```bash
> ping <选项> <主机名或IP地址>
> ```
> 常用选项：`-c <次数>`、`-i <间隔秒数>`、`-t`（注：Linux 中 `-t` 其实是设置 TTL，持续 ping 本就是 Linux 默认行为，`-t` 持续发送是 Windows 习惯！）、`-w <超时秒数>`、`-q` 静音统计、`-v` 详细、`-n` 数字 IP、`-4/-6`
> 案例：
> ```bash
> ping -c 5 www.baidu.com
> ping -i 3 -n 192.168.0.1
> ping -t www.bing.com
> ping -w 5 192.168.0.1
> ```
> 注意：有部分服务器，已经停止了ping服务。所以ping不通，不一定服务器不通，可以使用其它命令再测试

- **精讲**：连不上 OriginBot 时第一步：`ping -c 4 <小车IP>` 测局域网通不通！**勘误**：Linux 的 `ping` 默认就会一直发包直到 `Ctrl+C`，不需要也不应该用 `-t`（Linux 下 `ping -t` 需要接 TTL 数字，否则会报错）。

## 第 33 页

> 原文：
> 实时效果反馈
> 1. 在Linux中，ping命令选项 `-c 100` 表示要发送多少个请求数据包?
> A 100个  B 200个  C 1个  D 持续发送
> 答案：`1=>A`
> 网络请求-wget与curl下载数据
> wget
> wget是一个强大的命令行下载工具,可以非交互式地从web服务器上下载文件。它支持HTTP、HTTPS和FTP协议,可以使用代理,支持断点续传等功能。

- **精讲**：写自动测速或探测脚本时务必加 `-c`，防止脚本无限卡死在 `ping` 上。

## 第 34 页

> 原文：
> ```bash
> wget [选项]... [URL]...
> ```
> 常用选项：`-b` 后台下载、`-c` 断点续传、`-q` 安静模式、`-O <文件>` 指定保存文件名、`-t` 重试次数、`-w` 重试间隔、`-nv`、`-np`、`-r` 递归、`-l` 级数、`-A/-R` 后缀包含/排除、`-nd` 不创建父目录（注：原稿 `-x` 也误写成“不创建父目录”，实际 `-x` 是强制创建目录）
> 注意：无论下载是否完成，都会生成文件，若未完成请及时清理。
> 案例与安装：
> ```bash
> wget -O test.txt https://www.baidu.com
> wget -b https://linux.org/ftp/linux/kernel/v1.0/linux-1.0.tar.gz
> yum -y install wget
> ```

- **精讲**：大文件（如 YOLO 权重、Gazebo 模型包）网络中断后，用 **`wget -c <URL>`** 即可断点续传。

## 第 35 页

> 原文：
> curl
> 在Linux中，curl是一个功能强大的命令行工具,可以下载/上传数据,支持多种协议(HTTP、FTP、POP3等)。它常被用来测试网站接口、下载文件等
> ```bash
> curl [选项] [URL]
> ```
> 常用选项：`-d/--data` POST 数据、`-o/--output` 输出到文件
> 案例：
> ```bash
> curl -A 'Mozilla/5.0' https://www.example.com
> curl -c cookies.txt https://www.example.com
> curl -T file.txt https://www.example.com
> curl -x http://user:password@proxyserver:8080 https://www.example.com
> ```

- **精讲**：**ROS2 安装高频命令**：官方安装 ROS2 GPG 密钥正是用 `sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg`。调试机器人 REST API 也会常用 `curl -X POST -d ...`。

## 第 36 页

> 原文：
> 实时效果反馈
> 1. wget命令默认会保存下载文件的文件名为?
> A 服务器上的文件名  B 数字序号.文件扩展名  C index.html  D 随机字符串
> 答案：`1=>A`
> 压缩与解压-tar命令
> 常见压缩格式：zip（Linux/Windows/MacOS）、rar（Windows）、7zip（Windows）

- **精讲**：`wget` 若 URL 带具体文件名默认按原名保存（无文件名如仅域名根目录则存为 `index.html`）。

## 第 37 页

> 原文：
> tar（Linux/MacOS）、gzip（Linux/MacOS）
> tar命令介绍
> `.tar`：tarball 归档文件，仅封装未压缩体积
> `.gz` / `.tar.gz`：使用 gzip 算法压缩，大幅减小体积
> ```bash
> tar [选项] [压缩文件] [被压缩的文件1,被压缩的文件2,被压缩的文件3...]
> ```
> 选项：`-c` 创建、`-v` 显示过程、`-x` 解压、`-f` 指定文件名、`-z` gzip 模式、`-C` 指定解压目的地
> 注意：`-f` 必须在选项组合体的最后一位；`-z` 建议在开头位置；`-C` 单独使用

- **精讲**：记死两个口诀：**压缩 `-zcvf`（c=create），解压 `-zxvf`（x=extract）**，且 **`-f` 必须紧贴着压缩包文件名**！

## 第 38 页

> 原文：
> tar 命令压缩：
> ```bash
> tar -cvf test.tar 1.txt 2.txt 3.txt
> tar -zcvf test.tar.gz 1.txt 2.txt 3.txt
> ```
> tar 命令解压缩：
> ```bash
> tar -xvf test.tar
> tar -xvf test.tar -C /home/bz
> tar -zxvf test.tar -C /home/bz
> ```
> （勘误：最后一行使用 `-z` 对应 gzip 文件名通常为 `test.tar.gz`）
> 实时效果反馈
> 1. 在Linux中使用tar命令时，以下哪个参数用于创建一个新的存档文件？
> A `-c`  B `-r`  C `-x`  D `-z`
> 答案：`1=>A`

- **精讲**：往 OriginBot 打包备份 `ros2_ws/src` 或 Gazebo 模型时用 `tar -zcvf src_bak.tar.gz ~/ros2_ws/src`；解压到指定目录记得用大写 `-C`。

## 第 39 页

> 原文：
> 压缩与解压-zip与uzip命令
> zip命令
> ```bash
> zip [选项] [压缩的文件名] [被压缩的文件1,被压缩的文件2,被压缩的文件3...]
> ```
> 选项：`-r` 递归压缩
> ```bash
> zip test.zip a.txt b.txt c.txt
> zip -r test.zip test a.txt
> yum -y install zip
> ```

- **精讲**：本课程全部 22 份配套源码都是 `.zip` 包（如 `learning_topic.zip`、`originbot_desktop.zip`）。注：原文标题 `uzip` 为笔误，正确命令为 `unzip`。

## 第 40 页

> 原文：
> unzip命令（注：原稿正文误复制为“压缩文件为zip压缩包”，实际为**解压** zip 包）
> ```bash
> unzip [选项] [压缩的文件名]
> ```
> 选项：`-d` 指定要解压到哪个位置
> ```bash
> unzip test.zip
> unzip test.zip -d /opt
> yum -y install unzip
> ```
> 实时效果反馈
> 1. 以下哪个命令可以将文件夹dir1压缩成zip格式并保存为file.zip？
> A `zip dir1 file.zip`  B `unzip dir1 file.zip`  C `zip -r file.zip dir1`  D `unzip -r file.zip dir1`

- **精讲**：注意 `tar` 指定解压目录用 **`-C`**，而 `unzip` 指定解压目录用 **`-d`**（如 `unzip learning_topic.zip -d ~/ros2_ws/src/`）！

## 第 41 页

> 原文：
> 答案：`1=>C`
> Linux中软件安装介绍
> 下载安装包：Windows（exe/msi）、Mac（dmg/pkg）

- **精讲**：`zip -r 产物.zip 源目录`，顺序和 `tar` 一样都是“包名在前、源内容在后”。

## 第 42 页

> 原文：
> Linux：`rpm`（Red Hat/Centos）、`deb`（Debian/Ubuntu）、源码编译安装
> 应用商店：Windows（Microsoft Store）

- **精讲**：牢记两大阵营：RedHat/CentOS 系是 `.rpm` + `yum/dnf`；**Debian/Ubuntu（ROS2 主战场）是 `.deb` + `apt/dpkg`**（本地装 `.deb` 包用 `sudo dpkg -i xxx.deb` 或 `sudo apt install ./xxx.deb`）。

## 第 43 页

> 原文：
> Mac：AppStore商店
> Linux：Ubuntu软件中心(有界面)、Deepin 应用商店(有界面)、`yum`命令（Centos、Fedora、RedHat）、`apt-get`命令（Ubuntu、Debian）
> 实时效果反馈
> 1. 在Linux中，Centos发行版默认可用哪个软件包管理器？
> A `yum`  B `apt-get`  C `exe`  D `rpm`
> 答案：`1=>A`

- **精讲**：自动解决依赖的软件包管理器 CentOS 是 `yum`（选 A），Ubuntu 是 `apt` / `apt-get`（装 ROS2 功能包如 `sudo apt install ros-humble-navigation2`）。

## 第 44 页

> 原文：
> 安装软件-yum软件包管理器
> Yum（Yellowdog Updater, Modified）管理 RPM 软件包并自动处理依赖关系
> 注意：yum命令需要root权限（`su` 或 `sudo`）；yum命令需要联网
> ```bash
> yum [选项] [操作] [软件名]
> ```
> 选项：`-y` 自动确认，无需手动确认安装或卸载过程

- **精讲**：Ubuntu 下对照写法完全一样：`sudo apt install -y <包名>`、`sudo apt remove <包名>`。

## 第 45 页

> 原文：
> 操作：`search`、`install`、`remove`、`update`、`check-update`、`list`
> ```bash
> yum list
> yum search wget
> yum -y install wget
> yum -y remove wget
> ```
> 提示：`apt` 或者 `apt-get` 在 Ubuntu系统用于安装软件，使用方式与yum命令只差一个单词的区别，别的都一样
> 实时效果反馈
> 1. 在Linux中，yum命令用于
> A 安装或卸载软件包  B 查看当前系统中运行的进程

- **精讲**：ROS2 装包前先 **`sudo apt update`**（仅刷新索引，不同于 `yum update` 直接升级软件！），再 `sudo apt install ros-humble-xxx`。

## 第 46 页

> 原文：
> C 修改系统配置文件  D 创建和管理用户账户
> 答案：`1=>A`
> Yum切换数据源
> 数据源：软件包管理器用于查找可安装软件包的服务器仓库
> 为什么要切换数据源：默认官方源因网络/负载原因下载慢，需切换至国内镜像

- **精讲**：装 Ubuntu + ROS2 的第一件事就是换**国内镜像源**（清华 Tuna / 中科大 USTC / 阿里云），否则拉取 `apt` 和 ROS2 包慢到怀疑人生。

## 第 47 页

> 原文：
> 可选的数据源：
> - 清华大学开源软件镜像站：`https://mirror.tuna.tsinghua.edu.cn/help/centos/`
> - CentOS镜像使用帮助 (163.com)：`https://mirrors.163.com/.help/centos.html`
> - 阿里云镜像：`https://developer.aliyun.com/mirror/centos?spm=...`
> 如何切换：根据官网教程安排
> 涉及的命令：`yum [操作]` — `repolist` 查看源、`clean all` 清除缓存、`makecache` 生成新缓存
> 实时效果反馈
> 1. 下面哪个命令可以查看已有的 yum 数据源列表？
> A `yum search`  B `yum list`  C `yum repolist`  D `yum install`
> 答案：`1=>C`

- **精讲**：Ubuntu 换源对应去清华镜像站查 `ubuntu` 和 **`ros2`** 帮助页面（`/etc/apt/sources.list` 与 `/etc/apt/sources.list.d/ros2.list`），改完后执行 `sudo apt update`。

## 第 48 页

> 原文：
> 安装软件-编译方式介绍
> 6 个步骤：
> 1 下载源代码包（官网 / github）
> 2 解压源代码包
> 3 进入软件包源代码目录（查看 README / INSTALL / SETUP）
> 4 执行 `./configure` 脚本生成 `Makefile`
> 5 执行 `make` 命令编译
> 6 执行 `make install` 命令

- **精讲**：经典的 C/C++ 源码编译“三板斧”：**`./configure` → `make` → `sudo make install`**。在现代 ROS2 C++ 开发中，对应演变成了 **`colcon build`**（底层调用 **CMake** 生成 Makefile/Ninja 并自动编译安装到 `install/`）。

## 第 49 页

> 原文：
> `make install` 将编译好的二进制、库文件、文档安装到系统中
> 注意：一些软件会要求安装依赖库或开发工具（往往需要 `gcc`、`zlib`）
> ```bash
> yum -y install gcc
> ```
> 实时效果反馈
> 1. 以下哪一个步骤不是Linux中编译安装软件的必要步骤？
> A 下载源代码包  B 解压源代码包  C 安装依赖库和开发工具  D 执行make install命令
> 答案：`1=>C`
> 安装软件-openssl软件

- **精讲**：依赖库若系统已自带则不必重复装，所以题目选 C；但实际 ROS2 编译 C++ 包前，通常必须 `sudo apt install build-essential cmake` 或 `rosdep install`。

## 第 50 页

> 原文：
> OpenSSL 是一个用 C 语言编写的开源软件库，实现 SSL/TLS 协议，提供 6 大功能：
> 1. SSL/TLS 安全协议支持
> 2. 密码学支持（对称/非对称/哈希）
> 3. 证书管理
> 4. X.509 证书认证机构 (CA) 功能
> 5. 远程命令执行（注：SSH 本身基于加密，OpenSSL 主要提供 TLS/加密库）
> 6. API 和工具
> 下载地址：`https://www.openssl.org/source/openssl-1.1.1t.tar.gz`

- **精讲**：接下来 p.50–58 是 3 个经典 CentOS 源码/软件安装实战案例（OpenSSL、Python 3.9、MySQL 5.7），重点学习“装依赖 → 编译 → 建软链/配环境变量 → 验证版本”的通用套路。

## 第 51 页

> 原文：
> ```bash
> tar -xzvf openssl-1.1.1t.tar.gz
> cd openssl-1.1.1t
> ./config
> make && make install
> ln -s /usr/local/lib64/libssl.so.1.1 /usr/lib64/libssl.so.1.1
> ln -s /usr/local/lib64/libcrypto.so.1.1 /usr/lib64/libcrypto.so.1.1
> yum -y install gcc
> openssl version
> ```

- **精讲**：注意看第 5–6 行的 `ln -s`：当编译出的 `.so` 动态库不在系统默认搜索路径时，建立软链接（或配置 `LD_LIBRARY_PATH` + `ldconfig`）就能解决 `error while loading shared libraries`。注意 `&&` 表示前一条成功才执行下一条。

## 第 52 页

> 原文：
> 安装软件-python安装
> 下载地址：`https://www.python.org/downloads/`
> ```bash
> # 安装下载文件工具
> yum install wget -y
> # 下载文件
> wget https://www.python.org/ftp/python/3.9.4/Python-3.9.4.tgz
> tar -xvf Python-3.9.4.tgz
> cd Python-3.9.4
> ```

- **精讲**：**ROS2 严重警告**：在 Ubuntu 22.04 上 **千万不要随意源码编译覆盖系统 `/usr/bin/python3`（3.10）**！ROS2 Humble 二进制包严格绑定 Ubuntu 系统 Python 版本（22.04 → Python 3.10），换版本会导致 `rclpy` 直接导入报错。本页仅作了解编译流程用。

## 第 53 页

> 原文：
> ```bash
> yum -y install zlib* libffi-devel bzip2-devel xz-devel
> ./configure prefix=/usr/local/python3 --enable-optimizations #编译
> make install
> # 修改环境变量文件
> vim ~/.bash_profile
> # 将python的路径，增加PATH中
> PATH=$PATH:/usr/local/python3/bin/
> # 执行文件
> . ~/.bash_profile
> python3 -V
> ```
> 安装软件-MySQL安装

- **精讲**：看到两处经典细节：1）`./configure --prefix=...` 原稿漏了 `--`；2）**`. ~/.bash_profile`** 中的点号 `.` 就是 **`source`** 的简写等价写法！

## 第 54 页

> 原文：
> 更新yum源（`https://mirror.tuna.tsinghua.edu.cn/help/mysql/`）
> 新建 `/etc/yum.repos.d/mysql-community.repo`，写入 `[mysql-connectors-community]`、`[mysql-tools-community]`（指向清华 mirrors.tuna.tsinghua.edu.cn）

- **精讲**：展示自定义第三方软件源 `.repo` 文件的写法（对应 Ubuntu 是在 `/etc/apt/sources.list.d/` 下放 `.list` 文件，比如 `ros2.list`）。

## 第 55 页

> 原文：
> 续 `[mysql-5.7-community]` repo 段
> 安装数据库：`yum -y install mysql-community-server`
> 若报错 GPG Keys 验证失败，临时方案：`yum -y install mysql-community-server --nogpgcheck`

- **精讲**：GPG 公钥校验是 Linux 防止安装包被篡改的安全机制；遇到过期 key 时优先**更新正确的官方 GPG key**，万不得已测试环境才用 `--nogpgcheck`。

## 第 56 页

> 原文：
> 安装软件-配置MySQL
> 启动 MySQL 服务：`systemctl start mysqld`
> 找到登录的临时密码：
> ```bash
> cat /var/log/mysqld.log | grep password
> [root@nodel1 ~]# cat /var/log/mysqld.log | grep password
> 2050-10-13T08:33:27.994868Z 1 [Note] A temporary password is generated for root@localhost: yj0v.0w*ywPk
> ```

- **精讲**：非常标准的排错范式：启动服务（`systemctl start`）→ 去 `/var/log/` 下用 `cat ... | grep` 翻日志找关键信息！

## 第 57 页

> 原文：
> 复制粘贴临时密码进入数据库：`mysql -uroot -p`
> 注意：默认必须修改密码后才能操作
> 修改密码：`ALTER USER 'root'@'localhost' IDENTIFIED BY '123456';`
> 报错 `ERROR 1819 (HY000)`：密码太简单不满足策略 → 修改密码策略

- **精讲**：演示 MySQL 首次登录强制改密与密码强度策略报错排查（注：该部分属通用 Linux 后端课内容，ROS2 基础实验通常不依赖 MySQL）。

## 第 58 页

> 原文：
> 修改密码策略：
> ```sql
> mysql> set global validate_password_policy=0;
> mysql> set global validate_password_policy=LOW;
> mysql> SET GLOBAL validate_password_length=6;
> ```
> （策略分 4 种：OFF、LOW、MEDIUM、STRONG）
> 修改密码并开启远程连接：
> ```sql
> ALTER USER 'root'@'localhost' IDENTIFIED BY '123456';
> use mysql;
> update user set host ="%" where user = "root";
> flush privileges;
> ```

- **精讲**：注意仅限本机隔离实验环境使用弱密码和 `host="%"` 全网开放 root，生产或联网机器人数据库必须设强密码并限制 IP。

## 第 59 页

> 原文：（仅页码 `59`，含 1 张配图）

- **精讲**：⚠️ **低文本截图页（<30 字符，含 1 图）**。末页操作验证/结果截图，无额外可提取文字。

---

## 本篇速查表

| 主题 | 高频命令 | ROS2 / OriginBot 关联 |
| --- | --- | --- |
| 软链接 | `ln -s 源 目标` | `--symlink-install` 与 `udev` 固定 `/dev/lidar` 别名 |
| 服务管理 | `sudo systemctl start/stop/status/enable ssh` | 确认小车 SSH 服务与机器人开机自启 |
| IP 与主机 | `ip addr`、`/etc/hosts`、`ping -c 4 IP` | 查小车 IP、测局域网、避免 DDS 通信用 `127.0.0.1` |
| 进程与端口 | `ps aux \| grep ros`、`kill -9 PID`、`ss -tulpn` / `netstat -nptl` | 清理卡死霸占串口的残留节点 |
| 资源监控 | `top`（或 `htop`）、`df -h`、`free -h` | 盯机载板卡 CPU、内存 OOM 与 SD 卡剩余空间 |
| 环境变量 | `env \| grep ROS`、`export K=V`、`source ~/.bashrc` | **核心**：激活 `/opt/ros/humble/setup.bash` 与 `install/setup.bash` |
| 下载与解压 | `wget -c`、`curl -sSL -o`、`tar -zxvf ... -C`、`unzip ... -d` | 拉 ROS2 key、解压课程 `.zip` 源码包 |
| 软件包管理 | CentOS `yum` ↔ Ubuntu `sudo apt update && sudo apt install -y` | 换国内镜像源（清华/中科大），切勿覆盖 Ubuntu 系统 Python3 |

[返回总索引](../00_PDF逐句精读总索引.md)
