# 08 - OriginBot 实物机器人（从仿真到实物）逐句精读

> **来源 PDF**：`8 ROS2从仿真到实物机器人/文档/index.pdf`（共 29 页，原始提取文本 10,481 字符；其中 23 页含配图/截图，第 3 页为低文本图片页 `X19.jpg`）
> **配套迁移手册**：[04_实物硬件迁移指南_OriginBot.md](../../project_docs/04_实物硬件迁移指南_OriginBot.md)
> **阅读说明**：按 PDF 原页码 `## 第 1 页` 至 `## 第 29 页` 逐页对照，保留原文句子、表格、命令与原始拼写（如 PDF 内的 `MoboXterm`、`Rivz`、`官网卡` 等均原样标注），仅整理 pypdf 在中文字符间插入的排版空格以保证可读性；每段后紧跟 `- **精讲**：` 解释底层原理、常见坑点与 `patrol_bot` 工程对齐关系。原 PDF 除第 3 页已提取外，其余页截图未重复导出，均据实标注。

---

## 第 1 页

> 本页含 1 张配图（烧写软件/资料示意截图，未单独导出）。

> 原文：烧写 OriginBot SD 卡镜像
> 原文：OriginBot 小车出厂未安装系统，所以我们要烧写 OriginBot SD 卡镜像
> 原文：资料准备（需要的资料都在资料包的软件文件夹中）：
> 原文：OriginBot SD 卡镜像
> 原文：烧写软件 Rufus
> 原文：烧写流程
> 原文：1. 使用读卡器将 SD 卡插入计算机，SD 卡容量建议 ≥16GB
> 原文：2. 启动镜像烧写软件（Rufus）
> 原文：3. 确认 SD 卡设备号，选择要烧写的系统镜像

- **精讲**：OriginBot 使用的 **D-Robotics RDK X5** 主控板没有内置硬盘，操作系统（Ubuntu 22.04 + **ROS 2 Humble** + `tros.b`）全部装在可插拔的 microSD 卡里。`project_docs/04_实物硬件迁移指南_OriginBot.md` 核实的课程软件归档为：
  - 镜像文件：`originbot_sd_image_x5_v3.0.1.rar`（位于 `8 ROS2从仿真到实物机器人\软件\`，**先解压得到 `.img` 再烧写**）
  - 烧写工具：`rufus-3.20p.exe`
  - 串口/SSH 工具：`MobaXterm_Portable_v25.3.zip`（或 VSCode `Remote - SSH`）
- **精讲（避坑）**：SD 卡建议 ≥ 16 GB，实战推荐 32/64 GB（后续编译工作空间、保存地图和 rosbag 很占空间）；在 Rufus 中选设备号时**务必核对磁盘容量**，千万别误选成自己的 U 盘或移动硬盘，否则数据会被全盘格式化。

---

## 第 2 页

> 本页含 2 张配图（Rufus 烧写确认与进度条截图，未单独导出）。

> 原文：4. 点击“开始”后，继续点击“确认”，开始烧写镜像
> 原文：5. 进度条会显示当前的烧写进度，烧写完成后，即可退出软件
> 原文：6. 将烧写好的 SD 卡插入到小车中

- **精讲**：镜像烧写是**扇区级写入**（会重建分区表和 Linux ext4 文件系统），Windows 在烧写完成后可能弹出“需要格式化驱动器”的提示——**绝对不要点格式化**，那是 Windows 不识别 Linux 分区导致的正常现象，直接安全弹出读卡器即可。插卡前务必确认小车总电源已关闭，卡槽轻推到位。

---

## 第 3 页

> 本页为低文本图片页（仅 18 字符 + `X19.jpg`），已从原 PDF 提取实拍图如下：

![OriginBot 侧面结构与 RDK X5 / 底盘夹层实拍](../_assets/ch08_p3_X19.jpg)

> 原文：连接 OriginBot 小车

- **精讲（图片解析）**：实拍图（原图竖向拍摄）展示了 OriginBot 多层铜柱支架的侧面内部结构：一侧印有 `OriginBot` 字样的绿色/黑色底板（底盘控制扩展板，含黑金 FPC 排线座与接线端子），中间层为带黑色散热片和多种接口（HDMI / 电源口 / USB / 底部金属接口区域）的 **RDK X5 主控板**，另一侧固定着银色圆柱形减速电机与顶部可见胎纹的橡胶驱动轮；黑红电源线与蓝绿串口/信号杜邦线穿行在层间。插 SD 卡与后续插网线时，需要看清中间层 RDK X5 的朝向，且整理线缆时避免压住散热片或遮挡上方雷达视野。
- **精讲**：标题“连接 OriginBot 小车”由此引出，具体上电与有线网络配置从第 4 页开始。

---

## 第 4 页

> 本页含 2 张配图（网线连接与 Windows IPv4 静态地址设置截图，未单独导出）。

> 原文：先启动小车开关，如果想连接小车还需要几点注意事项：
> 原文：1. 确认机器人套件已经正确安装，并成功安装对应版本系统，然后插入 SD 卡启动电源
> 原文：2. 使用套件中的网线连接机器人端 RDK X5 的网口
> 原文：RDK X5 有线网络默认采用静态 IP 配置，初始 IP 地址为 192.168.127.10
> 原文：3. 将网线的另一端连接到 PC 端的网口，首先配置自己的电脑属性

- **精讲**：首次开机还没配置 WiFi，所以必须用**网线直连** RDK X5 的 RJ45 网口。因为没有路由器分配 IP，镜像预先给小车有线口写死了静态 IP `192.168.127.10`；你的电脑有线网卡也必须手工设为**同网段不同主机号**，例如按迁移指南建议：
  - IPv4 地址：`192.168.127.20`
  - 子网掩码：`255.255.255.0`
  - 网关可留空。
- **精讲（排查提示）**：若之后连不上，先在电脑命令行 `ping 192.168.127.10`，能通说明网线与网段已就绪；不通则检查网口灯是否闪烁、PC 是否误配到 WiFi 网卡上或防火墙拦截。

---

## 第 5 页

> 本页含 3 张配图（MobaXterm 新建 SSH 会话与登录提示截图，未单独导出）。

> 原文：4. 启动 MoboXterm 软件，点击左上角 Session，然后点击 SSH 连接
> 原文：5. 在 MoboXterm 软件中可以看到出现登录提示 , 输入用户名及密码，用户名和密码均为 root

- **精讲**：注意原文把软件名拼写为 `MoboXterm`，实际工具名为 **`MobaXterm`**（课程归档文件为 `MobaXterm_Portable_v25.3.zip`）。在 SSH 设置中填入 `Remote host: 192.168.127.10`，端口保持默认 `22`，勾选或登录时输入用户名 `root`、密码 `root`（Linux 终端输密码时**屏幕不显示星号或光标移动**，盲输完直接回车即可）。

---

## 第 6 页

> 本页含 2 张配图（SSH 登录成功终端界面截图，未单独导出）。

> 原文：6. 至此成功进入机器人的系统
> 原文：扩展 SD 卡空间

- **精讲**：看到小车端的 Linux 命令提示符（如 `root@...`）即说明 SSH 链路完全打通。下一小节立即处理一个**几乎所有新手都会踩的磁盘爆满问题**——扩展 SD 卡分区。

---

## 第 7 页

> 本页含 1 张配图（命令执行与 `df -h` 结果截图，未单独导出）。

> 原文：为了减少系统镜像大小，便于下载和烧写，系统镜像中的空闲空间已经被压缩，如果需要使用 SD 卡的完整空间，还需要手动扩展
> 原文：启动 OriginBot 并连接登录后，使用如下指令即可扩展：
> 原文：运行成功后，重启系统即可生效，使用如下命令确认系统空间扩展成功，可以使用查看可用空间
> 原文：无线网络连接

```bash
sudo growpart /dev/mmcblk1 2
sudo resize2fs /dev/mmcblk1p2
df -h
```

- **精讲**：制作 `.img` 镜像时厂商只打包了实际占用的几 GB 分区，所以哪怕你买了 64 GB 卡，刚开机根目录 `/` 也可能只有很少的可用空间，一装包或编代码就报 `No space left on device`。
  - `growpart /dev/mmcblk1 2`：把 SD 卡（`/dev/mmcblk1`）的**第 2 个分区**拉大到占满卡尾剩余未分配空间（注意 `mmcblk1` 和 `2` 之间有空格）。
  - `resize2fs /dev/mmcblk1p2`：让第 2 分区上的 **ext4 文件系统**在线感知并吃进刚扩出来的容量。
  - 原文提醒“运行成功后，重启系统即可生效”——迁移指南中也显式补上了 `sudo reboot`，重启后再执行 `df -h` 确认 `/` 分区容量已释放到接近整卡大小。

---

## 第 8 页

> 本页含 1 张配图（WiFi 连接成功与 `ifconfig` 输出截图，未单独导出）。

> 原文：为了方便小车后续的运动，需要使用无线网连接
> 原文：完成无线网络的配置：
> 原文：等到终端返回信息“successfully activated"，就说明 WIFI 连接成功。我们可以 Ping 一个网站，来检查一下连接。如果能够 Ping 通，就说明网络已经连接成功，现在就可以成功连接到互联网，便于后续的软件下载和更新了
> 原文：查看无线网络 IP 地址
> 原文：SSH 远程登录
> 原文：网络配置完成后，就可以不受线缆的约束啦，大家可以通过无线网络远程登录机器人进行开发

```bash
sudo nmcli device wifi rescan        # 扫描 wifi 网络
sudo nmcli device wifi list          # 列出找到的 wifi 网络
sudo wifi_connect "SSID" "PASSWD"    # 连接某指定的 wifi 网络
ifconfig
```

- **精讲**：这一步把小车从“拖着网线”解放成“无线遥控”。
  - `nmcli device wifi rescan` / `list`：让 NetworkManager 重新扫描并列出周围 WiFi 名称（`SSID`）。
  - `sudo wifi_connect "SSID" "PASSWD"`：RDK X5 官方镜像自带的封装脚本，注意引号保留英文双引号；若 WiFi 名或密码含特殊字符，需注意转义。
  - `ifconfig`：查看无线网卡 **`wlan0`** 分到的局域网 IP（例如第 9 页示例的 `192.168.1.9`）。**记下这个 IP**，后面 PC 端 SSH 登录、浏览器访问 `http://IP:8000` 和跨机通信全靠它。
  - 提示：ROS 2 跨机通信要求 PC 与小车处于**同一局域网/同一路由器子网**（最好用 5 GHz WiFi 降低图像传输延迟与丢包）。

---

## 第 9 页

> 本页含 2 张配图（VMware 网络适配器桥接设置相关截图，未单独导出）。

> 原文：如果在 PC 端的 Ubuntu 环境中，也可以在终端中使用以下命 令实现 ssh 远程登录（注意将 IP 地址修改为实际地址）：`ssh root@192.168.1.9`
> 原文：温馨提示
> 原文：如果使用虚拟机，要将网络设置为桥接模式
> 原文：关于三种网络说明：
> 原文：vmnet0（桥接模式），无实体虚拟网卡，其实就是一个协议而已，会在对应网卡上加入 VMware bridge protocol 桥接协议，其作用相对于使用一个虚拟交换机连接虚拟机和物理机网卡。

- **精讲**：**真车联调第一大坑就在虚拟机网络模式！** ROS 2 底层依赖 DDS 组播（Multicast）做节点自动发现，只有 **桥接模式（Bridged / `vmnet0`）** 才能让虚拟机和 OriginBot 拿同一网段的局域网 IP、彼此直接发现对方的话题。
- **精讲**：如果宿主机同时有有线网卡和 WiFi，请在 VMware 的“虚拟网络编辑器”里把 `VMnet0` 明确桥接到正在连接小车所在路由器的那张物理网卡（不要盲选“自动”）。

---

## 第 10 页

> 本页为纯文字页（无配图）。

> 原文：vmnet1（仅主机模式，hostonly），生成 vmnet1 虚拟网卡，并定义一个 ip 地址，虚拟机设置为仅主机模式，需要手动设置和 vmnet1 相同的子网网段，作用相同与 vmnet0 但由于 vmnet1 不接入其他网络，所以数据只在虚拟机和物理机间交换。
> 原文：vmnet8（NAT 模式，网络地址转换），生成 vmnet8 虚拟机网卡，并通过 VMware NAT service 提供网关和地址转换服务，VMware DHCP service 提供虚拟机 ip 地址自动分配服务，通过 vmnet8 与虚拟机通讯。
> 原文：控制器固件安装
> 原文：温馨提示
> 原文：OriginBot 的控制器出厂已经写好最新固件，你不需要再次烧写。
> 原文：连接烧写数据线
> 原文：1. 断开控制器与 RDK 之间的串口通信连接

- **精讲**：对照迁移指南：VMware 联调真车**严禁使用 `vmnet8`（NAT）或 `vmnet1`（Host-Only）**，因为 DDS 发现报文穿不过 NAT/隔离网段，症状就是 `ping` 得通外网甚至偶尔能 SSH 小车，但 `ros2 topic list` 永远看不到小车话题。
- **精讲（固件提醒）**：OriginBot 采用“**上位主控 RDK X5 + 下位 STM32 底盘控制器**”双板架构。STM32 负责实时电机 PID、编码器计数、蜂鸣器/LED 与电池电压采样，出厂已烧好最新固件（课程归档文件为 `originbot_controller_firmware_v1.0.6.hex`），**正常使用无需重刷**，只有官方升级固件或救砖时才执行第 10～12 页步骤。

---

## 第 11 页

> 本页含 2 张配图（Type-C `Burning` 口接线与 FlyMcu 配置截图，未单独导出）。

> 原文：2. 固件烧录时由稍后连接的 TypeC 线供电，为确保烧写正常，请勿打开机器人的总电源开关
> 原文：3. 使用 typeC 线连接扩展板的“Burning”口和电脑（可使用雷达自带的 TypeC 线）
> 原文：烧写控制器固件
> 原文：1. 电脑端启动 flymcu 软件
> 原文：2. 点击 Port，选择烧写固件的串口（选择带“CH340”编号的串口）
> 原文：3. 在 flymcu 软件中，选择准备烧写的固件文件，按照下图进行配置后，点击“开始编程”

- **精讲**：三条安全铁律（与 `04_实物硬件迁移指南_OriginBot.md` 2.2 节完全一致）：
  1. **先断开** STM32 底盘控制器与 RDK X5 之间的串口排线，防止两头同时占用/倒灌 UART；
  2. **保持机器人总电源开关关闭**，仅由电脑 Type-C 线接入扩展板 `Burning` 口供电；
  3. 用课程 `软件/` 目录下的 `FlyMcu.exe`，串口选带 **`CH340`** 的 COM 口，固件文件选 `originbot_controller_firmware_v1.0.6.hex`。

---

## 第 12 页

> 本页含 1 张配图（FlyMcu 编程完成日志截图，未单独导出）。

> 原文：4. 等待右侧日志提示编程完成，固件下载 / 更新结束
> 原文：5. 下载结束之后，恢复控制器与 RDK 之间的串口通信连接
> 原文：控制小车运动

- **精讲**：救砖完成后**先拔 Type-C 线，再把 RDK 与底盘控制器之间的串口排线插回原位**（不要反插），然后才允许打开总电源开关测试。

---

## 第 13 页

> 本页含 1 张配图（OriginBot 上电指示灯示意图，未单独导出）。

> 原文：完成套件组装和系统烧写后，接下来就可以准备启动 OriginBot 了
> 原文：上电启动
> 原文：打开电源总开关，扩展板电源灯点亮、RDK X5 电源指示灯点亮
> 原文：将电源适配器接入开发板后，绿色电源指示灯亮起，说明开发板供电正常。橙色状态指示灯闪烁，说明系统运行正常
> 原文：远程连接
> 原文：启动 SSH 软件，远程登录 OriginBot
> 原文：示例运行
> 原文：我们先来运行机器人遥控的示例，熟悉机器人的基本操作
> 原文：启动机器人底盘驱动：
> 原文：温馨提示

```bash
ros2 launch originbot_bringup originbot.launch.py
```

- **精讲**：看灯判断硬件健康：扩展板电源灯亮 + RDK X5 **绿灯常亮**（供电正常）+ **橙灯闪烁**（Linux 内核与系统心跳正常）。如果橙灯不闪，大概率是 SD 卡没插好、镜像烧写失败或供电不足。
- **精讲（安全提示）**：第一次启动底盘驱动并测试遥控前，务必按迁移指南第五章**检查 1**：**把小车底盘垫高架空，让双驱动轮完全离地空转**，防止线缆接反或极性异常导致小车冲下桌面。

---

## 第 14 页

> 本页为纯文字页（无配图）。

> 原文：启动成功后，可以听到机器人控制器的蜂鸣器短鸣 0.5 秒
> 原文：再启动一个 SSH 远程连接的终端，运行如下指令，启动键盘控制节点：
> 原文：断电关机
> 原文：如果需要关闭机器人，可以在终端中输入如下指令，关闭软件系统：
> 原文：稍等 5 秒左右，就可以关闭机器人控制器上的电源开关，机器人关机完成
> 原文：温馨提示
> 原文：直接关闭电源开关也可以断电关机，但有可能损坏软件系统正在读写的文件，导致系统出现意外问题。
> 原文：搭建开发环境

```bash
ros2 run teleop_twist_keyboard teleop_twist_keyboard
halt
```

- **精讲**：蜂鸣器短鸣 **0.5 秒**是 STM32 控制器与 `originbot_base` 串口握手成功的听觉标志。`teleop_twist_keyboard` 发布标准的 `geometry_msgs/msg/Twist` 消息到 `/cmd_vel`，这与 `patrol_bot` 统一契约（`mock` / `sim` / `real`）完全一致！注意在运行 `teleop_twist_keyboard` 时要保持该终端处于聚焦状态，先按 `z`/`x` 把线速度和角速度调低再按 `i`/`j`/`l`/`k` 测试。
- **精讲（关机铁律）**：**严禁直接掰总电源开关断电！** Linux 在内存中缓存磁盘写入，硬断电极易把 SD 卡 ext4 文件系统或刚改的代码/地图写坏。每次实验结束先执行 `halt`（或 `sudo halt`），等至少 **5 秒**（观察指示灯状态停止闪烁/熄灭）再关物理开关。

---

## 第 15 页

> 本页含 1 张配图（VSCode 安装 Remote - SSH 扩展截图，未单独导出）。

> 原文：OriginBot 支持 ssh 远程登录后进行开发，如果大家不习惯远程命令行开发的话，也可以在 PC 端搭建一个可视化的开发环境，这里我们介绍如何使用 VSCode 进行远程开发
> 原文：安装 SSH 插件
> 原文：打开安装好的 VSCode，选择右侧的“Extensions”扩展插件，在搜索栏中输入“ssh”进行搜索，找到“Remote - SSH”插件，然后点击安装
> 原文：Ubuntu 环境配置

- **精讲**：VSCode 的 `Remote - SSH` 非常适合在 Windows/PC 上直接编辑小车 `/userdata/dev_ws/src` 里的代码、查看 YAML 和开多个集成终端（不用在 MobaXterm 和本地编辑器间来回拷贝文件）。注：默认界面里 `Extensions` 图标通常位于最左侧活动栏，按截图定位即可。

---

## 第 16 页

> 本页含 2 张配图（Ubuntu 版本/工作空间目录结构截图，未单独导出）。

> 原文：特别说明：我们之前使用的 Ubuntu 版本为 24.04，ROS2 版本为 jazzy，而我们的小车中的系统 Ubuntu 版本为 22.04 + ROS2 版本为 humble。所以我们需要重新构建一套虚拟机环境
> 原文：工作空间
> 原文：在 ROS 机器人开发中，我们针对机器人某些功能进行代码开发时，各种编写的代码、参数、脚本等文件，都需要放置在某一个文件夹里进行管理，这个文件夹在 ROS 系统中就叫做工作空间
> 原文：OriginBot 的官方镜像中，已经创建好了工作空间，位于 /userdata 文件夹下，名为 dev_ws，叫做工作空间的根目录，其中包含五个子文件夹：
> 原文：src，代码空间，未来编写的代码、脚本，都需要人为的放置到这里；
> 原文：build，编译空间，保存编译过程中产生的中间文件；
> 原文：install，安装空间，放置编译得到的可执行文件和脚本；
> 原文：log，日志空间，编译和运行过程中，保存各种警告、错误、信息等日志。
> 原文：config，配置文件，保存人体跟踪、手势识别应用的模型配置文件（非 ROS2 工作空间所需文件夹）。
> 原文：功能包

- **精讲（最关键的版本差异）**：**千万不要拿第 1～7 章的 Ubuntu 24.04 + ROS 2 Jazzy 虚拟机直接去连 Ubuntu 22.04 + ROS 2 Humble 真车！** 对照 `04_实物硬件迁移指南_OriginBot.md` 第三章，两代发行版的关键差异如下：

| 差异项 | ROS 2 Jazzy（Ch1～Ch7 仿真） | ROS 2 Humble（OriginBot RDK X5） | `patrol_bot` 适配策略 |
| :--- | :--- | :--- | :--- |
| 操作系统 | Ubuntu 24.04 | Ubuntu 22.04 | PC 真车调试机与小车统一用 22.04 + Humble |
| Nav2 配置 | `nav2_jazzy.yaml`（含 `collision_monitor` / `docking_server` 等） | `nav2_humble.yaml` | `bringup.launch.py` 按 Profile 自动选 YAML |
| 速度消息 | 可配 `TwistStamped`（`enable_stamped_cmd_vel`） | 统一 unstamped **`Twist`** | `nav2_jazzy.yaml` 显式锁定 `enable_stamped_cmd_vel: false` |
| `rosbag2` 格式 | 默认 `mcap` | 默认 `sqlite3` | 通过 `bag_storage` 参数自适应 |
| C++ `cv_bridge` | `cv_bridge/cv_bridge.hpp` | `cv_bridge/cv_bridge.h` | 业务节点全为 Python `rclpy`，规避 ABI 差异 |
| AI 视觉加速 | OpenCV 开源替代（无 BPU） | 可选 `tros.b`（`mono2d_body_detection`） | 主线 100% 开源 OpenCV，跨平台通用 |

- **精讲**：标准 ROS 2 工作空间只需要 `src/`，`build/install/log` 都是 `colcon build` 自动生成的；小车端多出的 `config/` 是给第 11 章 `tros.b` 人体检测等模型放配置用的。

---

## 第 17 页

> 本页含 1 张配图（`/userdata/dev_ws/src` 包结构示意图，未单独导出）。

> 原文：OriginBot 机器人端的功能包都放置在 /userdata/dev_ws 工作空间下的 src 文件夹中，功能包结构如下：
> 原文：originbot_base：机器人底盘驱动
> 原文：originbot_bringup：机器人启动相关的脚本和文件
> 原文：originbot_deeplearning：机器人深度学习功能
> 原文：body_tracking：机器人人体跟随功能包
> 原文：gesture_control：机器人手势控制功能包
> 原文：line_follower_perception：机器人 AI 视觉巡线功能包
> 原文：play_football：机器人 AI 视觉踢球射门功能包
> 原文：parking_search：机器人 AI 视觉车位寻找功能包
> 原文：originbot_driver：机器人设备驱动
> 原文：serial_ros2：串口驱动包
> 原文：ydlidar_ros2_driver：EAI 雷达驱动包
> 原文：kruisee_lidar：氪见 KRJ10 雷达驱动包
> 原文：originbot_example：机器人实现 ROS 官方经典案例功能包
> 原文：originbot_linefollower：机器人视觉巡线功能包
> 原文：originbot_msgs：OriginBot 自定义通信接口
> 原文：编译代码
> 原文：修改功能包中的代码或者配置文件后，需要使用如下命令编译工作空间，如果有缺少的依赖，或者代码有错误，编译过程中会有报错，否则编译过程应该不会出现任何错误：

```bash
cd /userdata/dev_ws/
colcon build
```

- **精讲（与 `patrol_bot` 契约对齐）**：看清这几个包和 `patrol_bot` 的分工：
  - `originbot_base` 直接发布 `/odom` 和订阅 `/cmd_vel`（0 重映射），并发布原生状态话题 **`originbot_status`**，提供 **`originbot_buzzer`** 与 **`originbot_led`** 服务。
  - `originbot_msgs` 定义了上述原生接口：`OriginbotStatus`（`battery_voltage`, `buzzer_on`, `led_on`）、`OriginbotBuzzer`（`on -> result`）、`OriginbotLed`（`on -> result`）。`patrol_bot` 的 `hardware_adapter_node` 正是通过**订阅 `originbot_status` 并转为 `patrol_interfaces/msg/RobotTelemetry`（`/robot_status`）**、**代理调用 `originbot_buzzer`/`originbot_led`**，实现上层业务 0 行改动！
  - `ydlidar_ros2_driver` / `kruisee_lidar` 对应不同批次的雷达型号，均输出统一 `/scan`（`sensor_msgs/msg/LaserScan`）。
  - 平时只改一个包时建议加 `--packages-select 包名`，避免把整套深度学习包重新编译很久。

---

## 第 18 页

> 本页含 1 张配图（环境变量生效示意截图，未单独导出）。

> 原文：设置环境变量
> 原文：编译成功后，为了让系统能够找到我们的功能包和可执行文件，还需要设置环境变量：
> 原文：温馨提示
> 原文：OriginBot 的官方镜像中，已经在 .bashrc 配置文件中设置好了如上环境变量，无须再次配置
> 原文：下载 / 编译 PC 端功能包
> 原文：OriginBot 使用与开发过程主要在 PC 端完成，完成之前 Ubuntu 和 ROS2 的环境配置后，还需要将 OriginBot 的 PC 端功能包下载到电脑上，并且完成编译，便于后续操作使用

```bash
source /userdata/dev_ws/install/local_setup.bash # 仅在当前终端生效
echo " source /userdata/dev_ws/install/local_setup.bash" >> ~/.bashrc # 所有终端均生效，只用运行一次
```

- **精讲**：`setup.bash` 会加载底层 ROS 2 环境加当前工作空间，而 `local_setup.bash` 只追加当前工作空间覆盖层（假设底层 `/opt/ros/humble/setup.bash` 已经 source 过）。注意原文第二条命令双引号内开头多了一个空格，复制时删掉开头空格更整洁（且官方镜像已配好，不用重复 `>>` 否则 `.bashrc` 会越追加越长）。

---

## 第 19 页

> 本页为纯文字页（无配图）。

> 原文：创建 PC 端工作空间
> 原文：使用如下命令，在电脑端创建工作空间：
> 原文：下载 originbot_desktop 和依赖包
> 原文：OriginBot 电脑端的功能包都放置在 originbot_desktop 代码仓库中 :
> 原文：安装功能包和依赖
> 原文：为满足后续机器人开发的使用，还需要安装一系列功能包与依赖库：
> 原文：编译工作空间
> 原文：回到工作空间的根目录下，编译整个工作空间：

```bash
mkdir -p ~/dev_ws/src
cd ~/dev_ws/src
git clone https://gitee.com/guyuehome/originbot_desktop.git
sudo apt install python3-colcon-ros
sudo apt install python3-colcon-common-extensions              # ROS2 编译器            
                        # 安装 git 工具
sudo apt install ros-${ROS_DISTRO}-nav2*                       # 安装导航功能包
sudo apt install ros-${ROS_DISTRO}-xacro                       # 安装模型解析功能包
sudo apt install ros-${ROS_DISTRO}-teleop-twist-keyboard       # 安装键盘控制节点
sudo apt install ros-${ROS_DISTRO}-rmw-cyclonedds-cpp          # 安装 Cyclone DDS
sudo apt install ros-${ROS_DISTRO}-cv-bridge                   # 安装图像处理包
sudo apt install ros-${ROS_DISTRO}-robot-state-publisher       # 安装机器人状态发布者包
sudo apt install ros-${ROS_DISTRO}-joint-state-publisher       # 安装关节状态发布者包
sudo apt install ros-${ROS_DISTRO}-joint-state-publisher-gui   # 安装关节状态发布者包
sudo apt install ros-${ROS_DISTRO}-image-transport             # 安装图像压缩包
sudo apt install ros-${ROS_DISTRO}-image-transport-plugins     # 安装图像压缩包
cd ~/dev_ws
colcon build
```

- **精讲（原 PDF 排版缺漏补齐）**：注意原文第 308 行只剩注释 `# 安装 git 工具`，漏掉了命令本身（`sudo apt install git`），在克隆仓库之前应该先安装 `git`；另外 `04_实物硬件迁移指南_OriginBot.md` 2.3 节把这些装包命令整合成了一行 `sudo apt install -y`，并额外补齐了 **`ros-${ROS_DISTRO}-slam-toolbox`** 与 **`ros-${ROS_DISTRO}-rviz-imu-plugin`**（第 29 页也会用到），建议一并安装。
- **精讲**：`ros-${ROS_DISTRO}-...` 里的 `${ROS_DISTRO}` 会自动展开为当前终端已 source 的发行版（PC 真车联调机应为 `humble`）。如果执行前没 `sudo apt update`，有时会因索引过期提示找不到包。

---

## 第 20 页

> 本页含 1 张配图（编辑 `~/.bashrc` 截图，未单独导出）。

> 原文：设置环境变量
> 原文：为方便后续使用，我们需要配置环境变量，让系统知道工作空间的位置：
> 原文：在脚本最后边加上：
> 原文：机器人启动与参数配置

```bash
gedit ~/.bashrc
source ~/dev_ws/install/setup.sh
```

- **精讲**：在 bash 终端里推荐写成 `source ~/dev_ws/install/setup.bash`（`setup.sh` 也能用，但 `setup.bash` 包含 bash 补全体验更好）。改完 `.bashrc` 后要**新开终端**或执行 `source ~/.bashrc` 才会生效。

---

## 第 21 页

> 本页为纯文字页（无配图）。

> 原文：基于 `originbot.launch.py` 启动文件，我们不仅可以实现 OriginBot 机器人底盘的启动，还可以利用不同参数的配置与搭配实现不同传感器的组合启动。
> 原文：机器人启动方法
> 原文：在 PC 端通过 SSH 连接 OriginBot
> 原文：连接成功后，OriginBot 机器人启动的命令为：
> 原文：底盘启动成功后，会听到控制器上蜂鸣器响 0.5 秒左右
> 原文：传感器启动参数
> 原文：根据实际连接的传感器，我们可以通过参数配置是否进行驱动：

| 参数名 | 描述 | 参数值 | 默认值 |
| :--- | :--- | :--- | :--- |
| `use_camera` | 是否连接并使用摄像头 | `true`：使用 `false`：不使用 | `false` |
| `use_lidar` | 是否连接并使用激光雷达 | `true`：使用 `false`：不使用 | `false` |
| `use_imu` | 是否连接并使用 IMU | `true`：使用 `false`：不使用 | `false` |

> 原文：底盘配置参数
> 原文：`originbot.launch.py` 会根据以上参数启动对应的传感器，还会调用 `robot.launch.py` 启动机器人底盘，在 `robot.launch.py` 中，我们也可以配置一些底盘的相关参数：

```bash
ros2 launch originbot_bringup originbot.launch.py use_camera:=true use_lidar:=true use_imu:=true
```
（注：PDF 中该命令在第 361–362 行跨两行折行显示。）

- **精讲**：ROS 2 launch 传参语法固定是 `参数名:=参数值`（注意冒号加等号 `:=`，中间**不能**有空格）。三个传感器默认都是 `false`，避免没插摄像头或雷达时驱动报错刷屏；做 SLAM/Nav2 时至少要 `use_lidar:=true use_imu:=true`，做 `patrol_bot` 完整巡检时三个全部置为 `true`。

---

## 第 22 页

> 本页含 1 张配图（底盘与传感器组合示意截图，未单独导出）。

> 原文（表格）：

| 参数名 | 描述 | 参数值 | 默认值 |
| :--- | :--- | :--- | :--- |
| `port_name` | RDK 与控制器连接的串口号 | `string` | `ttyS1` |
| `corr ect_factor_vx` | 线速度的线性校正参数 | `float` | `0.898` |
| `corr ect_factor_vth` | 角速度的线性校正参数 | `float` | `0.874` |
| `auto_stop_on` | 自动停车功能开关，启动后若 0.5 秒没收到 Twist 速度指令，机器人自动停车 | `true`：使用，`false`：不使用 | `false` |
| `use_imu` | 是否连接并使用 IMU（会被 `originbot.launch.py` 中的配置覆盖） | `true`：使用，`false`：不使用 | `false` |
| `pub_odom` | 是否发布基于里程计的 `odom` 到 `base_footprint` 的 tf 变换 | `true`：发布，`false`：不发布 | `true` |

（注：原 PDF 提取文本中参数名存在排版空格 `corr ect_factor_vx` / `corr ect_factor_vth`，实际参数名无空格，为 `correct_factor_vx` 与 `correct_factor_vth`。）

> 原文：机器人与传感器启动
> 原文：启动底盘
> 原文：启动底盘 + 相机
> 原文：启动底盘 + 相机 + 雷达
> 原文：启动底盘 + 相机 + 雷达 + IMU

```bash
ros2 launch originbot_bringup originbot.launch.py
ros2 launch originbot_bringup originbot.launch.py use_camera:=true
ros2 launch originbot_bringup originbot.launch.py use_camera:=true use_lidar:=true
ros2 launch originbot_bringup originbot.launch.py use_camera:=true use_lidar:=true use_imu:=true
```
（注：最后一条命令在原 PDF 第 395–396 行跨两行折行。）

- **精讲（迁移与标定核心）**：这张表是**真车上电前最需要记住的 6 个参数**：
  1. `correct_factor_vx:=0.898`、`correct_factor_vth:=0.874` 是课程默认校准系数，但每台车轮胎磨损、载荷和地面摩擦不同。按迁移指南**检查 3** 复测：`new_correct_factor_vx = old_factor_vx × (D_actual / 1.00)`、`new_correct_factor_vth = old_factor_vth × (θ_actual / θ_odom)`，误差压到 **±3% 以内**再建图。写入 `ros2_ws/src/patrol_bringup/config/profiles/real_originbot_x5.yaml`（注：迁移指南正文简写作 `config/hardware_profiles/real_originbot_x5.yaml`，仓库实际路径多为 `config/profiles/`）。
  2. `auto_stop_on` 默认竟然是 `false`！如果 WiFi 断线或控制节点崩溃，小车可能会保持上一帧速度一直撞墙。迁移指南强烈建议设为 `true`（与 `patrol_bot` 的 `safety_watchdog_node` 0.5 s 超时 + 0.20 m 防撞急停构成双保险）。
  3. `pub_odom:=true` 会让 `originbot_base` 发布 `odom -> base_footprint`，与 `patrol_bot` 完整 TF 链 `map -> odom -> base_footprint -> base_link -> laser_link / camera_link / imu_link` 完全一致。若以后接 `robot_localization` EKF 融合 IMU 与轮式里程计，才需要将这里改为 `false` 避免两个节点争抢发布 `odom -> base_footprint`。
  4. **关联原版 Bug #5（轮距错误）**：课程 Gazebo 文件曾把 `<wheel_separation>` 误写成 `0.38 m`，而 SolidWorks `originbot.urdf` 实测轮距仅 **`0.1078 m`**（`y=±0.0539 m`），相差 3.5 倍！`patrol_bot` 已统一单一常量源，保证 `sim` 与 `real` 角速度响应一致。

---

## 第 23 页

> 本页含 1 张配图（SSH 双终端遥控操作示意截图，未单独导出）。

> 原文：机器人遥控与可视化
> 原文：基于 ROS2 的分布式特性，OriginBot 很容易实现远程遥控运动
> 原文：在 PC 端通过 SSH 连接 OriginBot
> 原文：连接成功后，在第一个终端里，启动机器人底盘驱动：
> 原文：然后连接第二个终端，启动键盘控制节点：

```bash
ros2 launch originbot_bringup originbot.launch.py
ros2 run teleop_twist_keyboard teleop_twist_keyboard
```

- **精讲**：这里演示了最基础的分布式体验：终端 1 启动底盘驱动节点，终端 2 启动键盘节点；两进程之间无需知道对方在哪个终端甚至哪台机器上，只要 `ROS_DOMAIN_ID` 相同（默认 `0`）、网络通畅（虚拟机桥接模式），就能通过 `/cmd_vel` 自动对接。
- **精讲（检查 1 核对）**：架空测试极性：发 `linear.x = 0.1` 时双轮均向前转；发 `angular.z = 0.5` 时俯视逆时针左转（右轮快/正转，左轮慢/反转）。

---

## 第 24 页

> 本页含 1 张配图（RViz2 显示机器人 TF 模型截图，未单独导出）。

> 原文：机器人可视化显示
> 原文：启动 OriginBot 后，在 PC 端打开 Rviz 即可查看机器人的实时位姿：
> 原文：温馨提示
> 原文：确保在 PC 端已经安装好 Ubuntu+ROS2 系统，并且完成 `originbot_desktop` 代码仓库的下载和编译。
> 原文：另外，还可以使用“ros2 run rviz2 rviz2”单独启动 Rivz2，手动配置 Fixed Frame 选择 odom（里程计坐标系），并且通过“Add”按键添加 TF 显示，也可以达到类似的效果。
> 原文：相机驱动与图像可视化
> 原文：在 OriginBot 的系统镜像中，已经内置了相机的驱动程序，为了确定相机连接正确并且被系统识别，我们先来运行系统自带的相机例程

```bash
ros2 launch originbot_viz display_robot_tf.launch.py
```

- **精讲**：原文把 `RViz2` 拼写为 `Rivz2`。这个 RViz2 校验非常有用：在地上推动或遥控小车时，观察 TF 树里 `base_footprint` 相对 `odom` 的位姿变化方向和距离是否与真实运动一致——如果走直线 RViz 里却在倒退或原地歪斜，就说明 `correct_factor` 或电机接线/极性有误。
- **精讲（关联原版 Bug #1）**：课程第 6 章 `base_urdf/launch/robot.launch.py` 曾把 `jonit_state_pub` 误启动成第二个 `robot_state_publisher` 导致轮子 TF 缺失，`patrol_bot` 已修复为标准的 `joint_state_publisher`。

---

## 第 25 页

> 本页为纯文字页（无配图）。

> 原文：启动相机例程
> 原文：SSH 连接 OriginBot 成功后，在终端中输入如下指令：
> 原文：上位机查看例程效果
> 原文：运行成功后，在同一网络的 PC 端，打开浏览器，输入 `http://IP:8000`，选择“web 展示端”，即可查看图像和算法效果，IP 为 OriginBot 的 IP 地址
> 原文：如相机被顺利驱动，我们不仅可以看到实时图像，还可以看到一个人体骨骼点识别的示例，说明相机运行正常
> 原文：关闭例程
> 原文：该例程运行完毕后，请使用 Ctrl+C 关闭终端中运行的 launch 文件，释放摄像头硬件资源，便于后续例程使用，否则可能会出现相机设备无法找到的问题
> 原文：ROS 图像传输
> 原文：确认之前的相机例程已经关闭，接下来可以测试 ROS2 环境下的图像订阅与发布
> 原文：启动 ROS 相机驱动
> 原文：SSH 连接 OriginBot 成功后，在终端中输入如下指令：

```bash
cd /userdata/dev_ws
ros2 launch originbot_bringup camera_websoket_display.launch.py
export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp
export CYCLONEDDS_URI='<CycloneDDS><Domain><General>
<NetworkInterfaceAddress>wlan0</NetworkInterfaceAddress></General></Domain>
</CycloneDDS>'
ros2 launch originbot_bringup camera.launch.py
```

- **精讲（命令拼写注意）**：官方包里文件名**确实**拼成了 `camera_websoket_display.launch.py`（少了一个 `c`，不是 `websocket`），切勿自作聪明改名！
- **精讲（硬件独占坑）**：Linux 的 V4L2 摄像头设备（`/dev/video*`）是**独占资源**。跑完 `camera_websoket_display.launch.py`（或者第 11 章的 `body_tracking`）如果不 `Ctrl+C` 彻底关掉，再启动 `camera.launch.py` 或 `patrol_vision` 就会报 **`Device or resource busy`**。可以用 `ps aux | grep cam` 查残留进程。
- **精讲（CycloneDDS 绑定网卡）**：默认 FastDDS 在 WiFi 上分片传输高清 `sensor_msgs/msg/Image` 时极易丢包卡顿。切换为 **`rmw_cyclonedds_cpp`** 并用 `CYCLONEDDS_URI` 绑定小车端无线网卡 **`wlan0`**，能大幅提升无线图传稳定性。提示：原 PDF 里 `CYCLONEDDS_URI` 跨了三行，实际上在 Bash 单引号内换行也是合法 XML，也可压成一行（见迁移指南模板）。

---

## 第 26 页

> 本页为纯文字页（无配图）。

> 原文：查看相机话题
> 原文：运行成功后，可在机器人端或同网络下的 PC 端使用如下命令，确认图像话题已经正常发布
> 原文：查看可视化图像
> 原文：在同一网络中的 PC 端，同样配置好使用的 DDS，再使用 rqt_image_view 工具，就可以看到机器人的实时相机图像了
> 原文：雷达驱动与可视化

```bash
ros2 topic list
export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp
export CYCLONEDDS_URI='<CycloneDDS><Domain><General>
<NetworkInterfaceAddress>ens33</NetworkInterfaceAddress></General></Domain>
</CycloneDDS>'
ros2 run rqt_image_view rqt_image_view
```

- **精讲（必避大坑）**：**两端必须同时切到 CycloneDDS，且 `<NetworkInterfaceAddress>` 必须填各自机器的真实网卡名！** 小车端是 `wlan0`，示例 PC 端写的是 VMware 常见的 `ens33`——如果你的 PC 实际是 `enp0s3`、`eth0` 或物理机 `wlan0`，直接照抄 `ens33` 会导致**完全收不到任何话题**！请先执行 `ifconfig`（或 `ip a`）查询实际网卡名。
- **精讲**：`patrol_bot` 仓库已备好可复用的配置文件 `ros2_ws/src/patrol_bringup/config/cyclonedds_profile.xml`。另注：在 `rqt_image_view` 下拉框中通常选择 `/camera/image_raw`（若看 `patrol_vision` 识别结果则选 `/camera/process_image`）。

---

## 第 27 页

> 本页含 2 张配图（雷达驱动与 RViz2 点云显示截图，未单独导出）。

> 原文：雷达驱动
> 原文：SSH 连接 OriginBot 成功后，在终端中输入如下指令，即可启动机器人底盘及雷达驱动：
> 原文：数据可视化
> 原文：在同一网络中的 PC 端，启动上位机可视化显示软件：
> 原文：很快就可以看到雷达的实时数据了

```bash
ros2 launch originbot_bringup originbot.launch.py use_lidar:=true
ros2 launch originbot_viz display_lidar.launch.py
```

- **精讲（检查 2：雷达极性校验）**：千万别看到有彩点就开建图！按迁移指南检查 2 做 30 秒验证：
  1. 拿块纸板站在**车头正前方 0.5 m**，确认 RViz2 中对应点出现在 **X 轴正方向（红色箭头前方）**；
  2. 移到**车身左侧**，确认对应点出现在 **Y 轴正方向（绿色箭头一侧）**；
  3. 跑 `ros2 topic hz /scan` 确认频率稳定（通常 5～15 Hz），且周围没有被线缆或支架挡出大面积死角/盲区。
- **精讲**：实测 URDF 中 `laser_link` 相对 `base_link` 的外参为 `(-0.00940, -0.00079, 0.09900)` m，`patrol_bot` 已与 SolidWorks 实车模型严格对齐。

---

## 第 28 页

> 本页含 1 张配图（IMU 启动示意截图，未单独导出）。

> 原文：IMU 驱动与可视化
> 原文：IMU 驱动
> 原文：SSH 连接 OriginBot 成功后，在终端中输入如下指令，即可启动机器人底盘及 IMU：
> 原文：数据可视化
> 原文：在同一网络中的 PC 端，安装 Rivz 中的 IMU 插件：

```bash
ros2 launch originbot_bringup originbot.launch.py use_imu:=true
```

- **精讲**：注意原文再次将 `RViz` 拼写为 `Rivz`；安装 `ros-${ROS_DISTRO}-rviz-imu-plugin` 的命令落在了第 29 页代码块开头。IMU 提供角速度与线加速度，是防止差速小车原地转弯轮子打滑、SLAM 建图重影的重要传感器。

---

## 第 29 页

> 本页含 1 张配图（RViz2 中 IMU 坐标系随机器人晃动截图，未单独导出）。

> 原文：然后启动上位机可视化软件：
> 原文：即可看到可视化的 IMU 信息，此时摇动机器人，Rviz 中的坐标系也会跟随运动。

```bash
sudo apt install ros-${ROS_DISTRO}-rviz-imu-plugin
ros2 launch originbot_viz display_imu.launch.py
```

- **精讲**：摇动/抬起车身时观察 RViz2 里的姿态箭头与坐标系旋转方向是否符合右手定则；若之后建图重影，优先回头检查两件事：① `use_imu:=true` 有没有忘加；② `originbot_imu` 话题 `/imu` 是否有数据（`ros2 topic hz /imu`）。
- **精讲（原版 Bug #4 提醒）**：课程 `originbot_gazebo_harmonic` 仿真桥接配置 `ros_gz_bridge_originbot.yaml` 曾漏掉 `/imu` 且重复了大小写不一致的 `/clock`/`clock`，`patrol_bot` 在 `sim` 模式中已修复并补齐 `/imu` 桥接。

---

## 本篇速查表

| 阶段 | 核心命令 / 参数 / 规格 | 必看坑点 |
| :--- | :--- | :--- |
| SD 卡烧写 | `originbot_sd_image_x5_v3.0.1.rar`（解压 `.img`）+ `rufus-3.20p.exe`，卡 ≥ 16 GB | 核对设备号；忽略 Windows 格式化弹窗 |
| 首次连车 | 网线直连 `192.168.127.10`，PC 设 `192.168.127.20/24`，SSH `root`/`root` | 扩展分区：`growpart /dev/mmcblk1 2 && resize2fs /dev/mmcblk1p2` 并 `reboot` |
| WiFi / 虚拟机 | `nmcli device wifi rescan/list` + `sudo wifi_connect "SSID" "PASSWD"` | VMware **必用桥接模式 `vmnet0`**，禁 NAT/Host-Only |
| 发行版对齐 | RDK X5 为 **Ubuntu 22.04 + ROS 2 Humble** | PC 真车联调机也用 Humble，勿直连 Jazzy |
| STM32 固件 | 仅救砖时用：`FlyMcu.exe` + `originbot_controller_firmware_v1.0.6.hex` | 断开 RDK 串口、关总电源、插 `Burning` 口、选 `CH340` |
| 底盘启动 | `ros2 launch originbot_bringup originbot.launch.py use_camera:=true use_lidar:=true use_imu:=true` | 默认 `auto_stop_on:=false`，建议改 `true`；校准 `correct_factor_vx/vth` |
| 无线图传 | `RMW_IMPLEMENTATION=rmw_cyclonedds_cpp` + `CYCLONEDDS_URI` | 两端同时开启，`<NetworkInterfaceAddress>` 用 `ifconfig` 查各自真实网卡名 |
| 相机独占 | `camera_websoket_display.launch.py`（包内原拼写）用完必须 `Ctrl+C` | 否则后续报 `Device or resource busy` |
| 安全关机 | `halt`（或 `sudo halt`）→ 等待 **5 秒**再关物理开关 | 严禁直接断电防 SD 卡文件系统损坏 |
| `patrol_bot` 映射 | `originbot_status` → `/robot_status`；`originbot_buzzer`/`led` → `/hardware/set_actuator` | `wheel_separation = 0.1078 m`（非课程 Gazebo 误写的 `0.38 m`） |

[返回总索引](../00_PDF逐句精读总索引.md)
