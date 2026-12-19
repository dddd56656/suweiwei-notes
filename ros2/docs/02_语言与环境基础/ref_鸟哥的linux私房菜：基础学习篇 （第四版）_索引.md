# 鸟哥的 Linux 私房菜：基础学习篇（第四版）— 参考工具书导读索引

> **定位声明**：本文件为 **参考工具书导读索引（非全书逐页抄录）**，全书章节结构与关键原文摘录均直接从 `_extracted_raw/` 正文及 PDF 书签核验（已修正原 PDF 书签中若干乱码标题，均以各章首页正文标题为准），零编造页码。
> **来源 PDF**：`2 ROS2语言基础/linux/资料/参考手册&资料/鸟哥的linux私房菜：基础学习篇 （第四版）.pdf`（共 **1,158 页**，提取 **1,542,233 字符**，含图页 480 页，低文本页 `p.1` 为 0 字符封面图）
> **对应提取文本**：[鸟哥的linux私房菜：基础学习篇 （第四版）.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2%20ROS2语言基础/linux/资料/参考手册&资料/鸟哥的linux私房菜：基础学习篇%20（第四版）.txt)
> **关于“27 章节”与内容范围的实测说明**：
> 1. 本 PDF 共有 **27 个顶层书签条目**：`p.9` 扉页 + `p.10` 目录及概述 + **第零章 至 第二十四章（共 25 章正文）** = 27 条。
> 2. 本书为 **基础学习篇（CentOS 7.x）**：
>    - **SSH** 服务端深度配置位于鸟哥另一本《服务器架设篇》，本册中 `sshd.service` 主要作为 `systemd` 单元示例（p.863、p.883），另有 `ssh` 禁 root 提示（p.674）；网络配置专章不在本册目录中。
>    - **apt/dpkg** 仅作为 Debian/Ubuntu 阵营与 RPM/YUM 的对比简介出现（p.101–p.102、p.1048–p.1049，`apt-get` 全书仅出现 1 次）。
>    - **`dialout`** 串口组全书 0 命中（实操见本系列 [linux_03_用户和权限_精读.md](./linux_03_用户和权限_精读.md)）。

---

## 1. 全书完整目录映射（27 个顶层书签 / 第零–二十四章，全部经各章首页核验）

| # | 章 / 条目 | PDF 页码 | 核心小节与页码 | ROS2 / OriginBot 关联度 |
| ---: | --- | ---: | --- | --- |
| 1 | 鸟哥的 Linux 私房菜：基础学习篇 第四版（扉页） | p.9 | 封面 `p.1` 为纯图（0 字） | — |
| 2 | 目录及概述 | p.10–p.31 | 全书目录 | — |
| 3 | **第零章、计算机概论** | p.32–p.75 | 0.1 电脑 (p.33)、0.2 硬件架构 (p.42)、0.3 数据表示 (p.62)、0.4 软件运行 (p.64) | ⭐ |
| 4 | **第一章、Linux 是什么与如何学习** | p.76–p.121 | 1.1 Linux 是什么 (p.77)、1.2 发展 (p.92，含 RPM/dpkg 发行版对比 p.101–102)、1.3 应用角色 (p.104)、1.4 如何学习 (p.110) | ⭐⭐ 理解发行版阵营 |
| 5 | **第二章、主机规划与磁盘分区** | p.122–p.156 | 2.1 硬件搭配 (p.123)、2.2 磁盘分区 (p.130，含 GPT/udev 说明 p.139)、2.3 安装规划 (p.148) | ⭐⭐ 双系统分区规划 |
| 6 | **第三章、安装 CentOS 7.x** *(书签乱码已按 p.157 正文校正)* | p.157–p.205 | 3.1 练习机规划 (p.158)、3.2 开始安装 CentOS 7 (p.160)、3.3 多重开机 (p.196) | ⭐（ROS2 改用 Ubuntu 22.04） |
| 7 | **第四章、首次登陆与线上求助** | p.206–p.258 | 4.1 首次登陆 (p.207)、4.2 指令下达 (p.226)、4.3 `man`/`info` (p.236)、4.4 `nano` (p.248)、4.5 正确关机 (p.250) | ⭐⭐ 切勿直接断电拔电源！ |
| 8 | **第五章、Linux 的文件权限与目录配置** | p.259–p.293 | 5.1 使用者与群组 (p.260)、5.2 文件权限概念 (p.263)、5.3 目录配置 FHS (p.280) | ⭐⭐⭐ **核心** |
| 9 | **第六章、Linux 文件与目录管理** | p.294–p.341 | 6.1 目录与路径 (p.295)、6.2 文件目录管理 (p.302)、6.3 内容查阅 (p.309)、6.4 默认/隐藏权限 (p.319)、6.5 搜寻 (p.328)、6.6 权限与指令关系 (p.335) | ⭐⭐⭐ |
| 10 | **第七章、Linux 磁盘与文件系统管理** | p.342–p.416 | 7.1 认识文件系统 (p.343，inode/block/`resize2fs` p.346)、7.2 `df`/`du`/链接 (p.364)、7.3 分区格式化检验挂载 (p.374)、7.4 开机挂载 `/etc/fstab` (p.398)、7.5 Swap (p.405)、7.6 特殊操作 (p.409) | ⭐⭐⭐ **核心**：SD 卡/磁盘挂载与扩容、Swap |
| 11 | **第八章、文件与文件系统的压缩,打包与备份** | p.417–p.454 | 8.1 压缩用途 (p.418)、8.2 gzip/bzip2/xz (p.420)、8.3 `tar` (p.424)、8.4 XFS 备份 (p.432)、8.5 光盘 (p.439)、8.6 其他工具 (p.446) | ⭐⭐⭐ **核心**：`tar` 打包备份工作空间 |
| 12 | **第九章、vim 程序编辑器** | p.455–p.487 | 9.1 vi 与 vim (p.456)、9.2 vi 使用 (p.458)、9.3 vim 额外功能 (p.470)、9.4 注意事项 (p.480，含中文编码) | ⭐⭐⭐ **核心** |
| 13 | **第十章、认识与学习 BASH** | p.488–p.559 | 10.1 认识 BASH (p.489)、10.2 变量功能 (p.497)、10.3 别名与历史 (p.520)、10.4 操作环境 (p.525)、10.5 数据流重导向 (p.536)、10.6 管线命令 (p.544) | ⭐⭐⭐ **核心**：环境变量、`.bashrc`、重定向与管道 |
| 14 | **第十一章、正则表达式与文件格式化处理** | p.560–p.595 | 11.1 正则 (p.561)、11.2 基础正则 (p.564)、11.3 延伸正则 (p.580)、11.4 格式化 `sed`/`awk` (p.582) | ⭐⭐ |
| 15 | **第十二章、学习 Shell Scripts** | p.596–p.636 | 12.1 什么是脚本 (p.597)、12.2 练习 (p.603)、12.3 判断式 (p.608)、12.4 条件 (p.615)、12.5 循环 (p.625)、12.6 追踪与 debug (p.632) | ⭐⭐⭐ **核心** |
| 16 | **第十三章、Linux 帐号管理与 ACL 权限设置** *(书签乱码已校正)* | p.637–p.703 | 13.1 帐号与群组 (p.638，`newgrp` p.648)、13.2 帐号管理 (p.650)、13.3 ACL (p.668)、13.4 身份切换 `su`/`sudo` (p.674)、13.5 PAM (p.683)、13.6 讯息 (p.692)、13.7 批量建号 (p.696) | ⭐⭐⭐ |
| 17 | **第十四章、磁盘配额（Quota）与进阶文件系统管理** *(书签乱码已校正)* | p.704–p.752 | 14.1 Quota (p.705)、14.2 RAID (p.718)、14.3 LVM (p.731，`lvextend` p.737、快照 p.745、扩容对照表 p.747) | ⭐⭐⭐ 虚拟机/Ubuntu Server 根分区扩容必备 |
| 18 | **第十五章、例行性工作调度（crontab）** | p.753–p.775 | 15.1 概念 (p.754)、15.2 单次 `at` (p.757)、15.3 循环 `crontab` (p.763)、15.4 `anacron` (p.770) | ⭐⭐ 定时备份/日志清理 |
| 19 | **第十六章、程序管理与 SELinux 初探** | p.776–p.840 | 16.1 process (p.777)、16.2 job control (p.783)、16.3 程序管理 `ps`/`top`/`nice` (p.789, p.800)、16.4 特殊文件 (p.807)、16.5 SELinux (p.814) | ⭐⭐⭐ **核心**：排查残留节点进程 |
| 20 | **第十七章、认识系统服务（daemons）** | p.841–p.885 | 17.1 daemon (p.842)、17.2 `systemctl` (p.848)、17.3 service unit 配置 (p.862–863，以 `sshd.service` 为范本)、17.4 timer (p.873)、17.5 默认服务 (p.878)、习题 `sshd` 双端口 (p.883) | ⭐⭐⭐ **核心**：`systemd` 与机器人开机自启 |
| 21 | **第十八章、认识与分析登录文件** | p.886–p.920 | 18.1 概念 (p.887)、18.2 `rsyslog` (p.892)、18.3 `logrotate` (p.903)、18.4 `systemd-journald` 与 `journalctl` (p.910–911)、18.5 分析 (p.914) | ⭐⭐⭐ **核心**：查开机自启服务报错日志 |
| 22 | **第十九章、开机流程、模块管理与 Loader** | p.921–p.970 | 19.1 开机流程 (p.922)、19.2 内核模块 (p.937)、19.3 Grub2 (p.941)、19.4 开机排错 (p.963) | ⭐⭐ 排查 USB 驱动模块加载 |
| 23 | **第二十章、基础系统设置与备份策略** | p.971–p.1009 | 20.1 系统设置 (p.972)、20.2 硬件数据收集 (p.986)、20.3–20.6 备份与灾备 (p.992–1006) | ⭐⭐ |
| 24 | **第二十一章、软件安装：源代码与 Tarball** | p.1010–p.1046 | 21.1 开放源码简介 *(书签误印为 `20.1`)* (p.1011)、21.2 gcc 范例 (p.1018)、21.3 `make` (p.1023)、21.4 Tarball (p.1027)、21.5 函数库与 `ldconfig` (p.1037–1039)、21.6 检验 (p.1041) | ⭐⭐⭐ **核心**：理解 ROS2 C++ `.so` 动态库与编译 |
| 25 | **第二十二章、软件安装 RPM, SRPM 与 YUM** | p.1047–p.1094 | 22.1 简介（含 `RPM` vs `dpkg` 对比 p.1048–1049）(p.1048)、22.2 `rpm` (p.1055)、22.3 `yum` (p.1066)、22.4 SRPM (p.1080) | ⭐⭐ 对比理解 `apt`/`dpkg` |
| 26 | **第二十三章、X Window 设置介绍** *(书签乱码已校正)* | p.1095–p.1127 | 23.1 X Window (p.1096)、23.2 X Server (p.1110)、23.3 显卡驱动 (p.1119) | ⭐⭐ 理解 SSH X11 转发显示 RViz2 与 GPU 驱动 |
| 27 | **第二十四章、Linux 核心编译与管理** | p.1128–p.1158 | 24.1 核心与源码 (p.1129)、24.2 前处理 (p.1136)、24.3 编译安装 (p.1146)、24.4 单一模块 (p.1150)、24.5 CentOS 7 核心 (p.1154) | ⭐（进阶/嵌入式移植） |

---

## 2. ROS2 / OriginBot 关键章节精读摘录（原文 + 精确页码 + 精讲）

### 2.1 文件权限与目录“抽屉钥匙”模型（Ch 5: p.263, p.270, p.273, p.280）

> 原文（p.263）：
> 尤其是当你在你的屏幕前面出现了“Permission deny”的时候，不要担心，“肯定是权限设置错误”啦！

> 原文（p.270）：
> `r:4`、`w:2`、`x:1`……`chmod [-R] xyz 文件或目录`

> 原文（p.273）：
> 对一般文件来说，`rwx` 主要是针对“文件的内容”来设计权限，对目录来说，`rwx` 则是针对“目录内的文件名列表”来设计权限。其中最有趣的大概就属目录的 `x` 权限了！……就相当于“该目录，也就是该抽屉的 ‘钥匙’”啦！没有钥匙你怎么能够打开抽屉呢？

- **精讲与 ROS2 关联**：鸟哥“文件=文件夹、目录=抽屉、`x`=抽屉钥匙”的比喻堪称经典！若某目录给了 `r` 却没给 `x`（如 `drw-r--r--`），你依然 `cd` 不进去、也读不到里面的文件。FHS 标准（p.280）则解释了为什么无论 CentOS 还是 Ubuntu，`/etc`、`/opt`、`/dev`、`/var/log` 放的东西都高度一致。

### 2.2 文件系统、挂载 `/etc/fstab`、Swap 与磁盘扩容（Ch 7: p.346, p.364, p.374, p.398, p.405；Ch 14: p.731, p.747）

> 原文（p.364）：
> `df`：列出文件系统的整体磁盘使用量；
> `du`：评估文件系统的磁盘使用量（常用在推估目录所占容量）

> 原文（p.398）：
> 根目录 `/` 是必须挂载的，而且一定要先于其它 mount point 被挂载进来……如若进行卸载，您必须先将工作目录移到 mount point（及其子目录）之外。

> 原文（p.405）：
> 当内存不足的时候，为了让后续的程序可以顺利的运行，因此在内存中暂不使用的程序与数据就会被挪到 `swap` 中了。

> 原文（p.747 LVM 容量操作对照表摘录）：
> 增加（extend）：`vgextend` → `lvextend`（`lvresize`）→ 文件系统层 `xfs_growfs`（XFS）/ **`resize2fs`（ext4）**。

- **精讲与 ROS2 / OriginBot 关联**：
  1. **虚拟机磁盘塞满 / OriginBot SD 卡满**：先用 `df -h` 查分区，再用 `du -sh ~/*` 定位大头（常见元凶：`log/`、`rosbag2` 包、`.cache`、Docker 镜像）。
  2. **VMware 扩容 Ubuntu 根分区**或 **Ubuntu Server LVM 扩容**：典型链路正是 **`lvextend -l +100%FREE ...`** + **`resize2fs /dev/mapper/...`**（Ubuntu 默认 ext4 用 `resize2fs`；CentOS 7 默认 xfs 用 `xfs_growfs`）。
  3. **小车编译 C++ 包被 OOM 杀掉**：参照 7.5 节（p.405）创建 swapfile 缓冲内存！

### 2.3 `tar` 打包与 `-f` 位置陷阱（Ch 8: p.424–p.425）

> 原文（p.425）：
> 由于“`-f filename`”是紧接在一起的，过去很多文章常会写成“`-jcvf filename`”，这样是对的，但……很多读者会误认为“`-jvfc filename`”也可以～事实上这样会导致产生的文件名变成 `c`！
> ```bash
> [root@study ~]# time tar -zpcv -f /root/etc.tar.gz /etc
> ```

- **精讲与 ROS2 关联**：备份整个 ROS2 源码或保留原权限（`-p`）迁移配置时，`tar -zpcv -f backup.tar.gz ...` 把 `-f 文件名` 单独拎出来最不容易翻车！

### 2.4 Vim 三模式与中文编码坑（Ch 9: p.458, p.480）

> 原文（p.458）：
> 基本上 `vi` 共分为三种模式，分别是“一般指令模式”、“编辑模式”与“命令行命令模式”……一般指令模式可与编辑模式及命令行界面切换，但编辑模式与命令行界面之间不可（直接切换）。

> 原文（p.480）：
> 你的文件原本的编码 + 打开终端机的软件（的编码）——只要这两点的编码一致，你就能够正确的看到与编辑你的中文文件。

- **精讲与 ROS2 关联**：Windows 写的带中文注释 YAML/Python/launch 文件传到 OriginBot 后变乱码？多半是 GBK/UTF-8 不一致——全部统一保存为 **UTF-8（无 BOM）+ LF 换行**！

### 2.5 Bash 变量、指令搜寻顺序、`.bash_profile` → `.bashrc`、重定向与管道（Ch 10: p.503, p.525, p.529, p.536, p.544）

> 原文（p.525）：
> 指令运行的顺序：1. 以相对/绝对路径执行（`/bin/ls`、`./ls`）；2. 由 `alias`；3. 由 bash 内置 `builtin`；4. 通过 **`$PATH`** 顺序搜寻到的第一个指令。

> 原文（p.529）：
> login shell 读取个人配置文件顺序：`~/.bash_profile` → `~/.bash_login` → `~/.profile`（只读第一个存在的，且 `.bash_profile` 里通常用 `. ~/.bashrc` 引入 `.bashrc`）。

> 原文（p.544）：
> 管线命令“`|`”仅能处理经由前面一个指令传来的正确信息，也就是 `standard output` 的信息，对于 `standard error` 并没有直接处理的能力。

- **精讲与 ROS2 关联**：
  - 理解 p.525 的搜寻顺序，就立刻明白为什么 `alias` 或 Conda 改动 `$PATH` 能“劫持” `python3` / `ros2`！
  - Ubuntu 默认没有 `.bash_profile`，所以 ROS2 教程一律让你把 `source /opt/ros/humble/setup.bash` 写进 **`~/.bashrc`**。
  - 想把 ROS2 节点的报错（stderr）也送进 `grep` 过滤？先 `2>&1` 再接管道：`ros2 run ... 2>&1 | grep -i error`！

### 2.6 Shell 脚本调试与账号/组切换（Ch 12: p.632；Ch 13: p.648, p.674）

> 原文（p.632）：
> ```bash
> [dmtsai@study ~]$ sh [-nvx] scripts.sh
> # -n 仅查语法不执行；-v 执行前输出脚本；-x 将使用到的脚本内容展开显示（极有用！）
> ```

> 原文（p.648）：
> 那么如何变更有效群组呢？就使用 `newgrp` 啊！……切换的群组必须是你已经有支持的群组……（注意以另一个子 shell 提供，用完记得 `exit`）。

- **精讲与 ROS2 关联**：执行完 `sudo usermod -aG dialout $USER` 后不想注销重启桌面，临时在当前终端执行 `newgrp dialout` 即可立刻获得串口权限测试！写完自启脚本先 `bash -n start.sh` 验语法、再 `bash -x start.sh` 逐步排错。

### 2.7 进程管理、`systemctl` Unit 文件、`sshd.service` 与 `journalctl`（Ch 16: p.783, p.789；Ch 17: p.848, p.862–863, p.883；Ch 18: p.910–911）

> 原文（p.862）：
> `/usr/lib/systemd/system/` 目录的文件主要是原本软件所提供的设置，建议不要修改！而要修改的位置应该放置于 `/etc/systemd/system/` 目录内。

> 原文（p.863，`sshd.service` 原文范本）：
> ```ini
> [Unit]
> Description=OpenSSH server daemon
> After=network.target sshd-keygen.service
> Wants=sshd-keygen.service
> [Service]
> EnvironmentFile=/etc/sysconfig/sshd
> ExecStart=/usr/sbin/sshd -D $OPTIONS
> ExecReload=/bin/kill -HUP $MAINPID
> KillMode=process
> Restart=on-failure
> RestartSec=42s
> [Install]
> WantedBy=multi-user.target
> ```

> 原文（p.911）：
> ```bash
> journalctl [-nrpf] [--since TIME] [--until TIME] _SYSTEMD_UNIT=unit.service
> # -n 最近几行；-r 反向最新在前；-f 实时追踪（类似 tail -f）
> ```

- **精讲与 ROS2 / OriginBot 关联**：**把机器人节点做成开机自启服务的满分参考**！
  - 自定义 `originbot.service` 必须放 `/etc/systemd/system/`，写好 `[Unit]`（`After=network-online.target`）、`[Service]`（`Restart=on-failure`、`ExecStart=/bin/bash /home/ubuntu/start_robot.sh`）、`[Install]`（`WantedBy=multi-user.target`）。
  - 启用后若没启动起来，**第一时间查 `journalctl -u originbot.service -n 50 -f`**，比盲猜快十倍！
  - 注意：`systemd` 里的 `sshd.service` 在 Ubuntu 中常为 `ssh.service`。

### 2.8 源码编译、动态库 `ldconfig` 与 RPM/dpkg 阵营对比（Ch 21: p.1018, p.1023, p.1037, p.1039；Ch 22: p.1048–1049）

> 原文（p.1037）：
> 静态函数库（`.a`）编译时直接整合到执行程序……动态函数库（`.so`）……

> 原文（p.1039）：
> ```bash
> vim /etc/ld.so.conf.d/vbird.conf   # 写入自定义库路径
> ldconfig                           # 读入 /etc/ld.so.cache 高速缓存
> ldconfig -p                        # 列出缓存中的所有函数库
> ```

> 原文（p.1049）：
> 只要是衍生于 Debian 的其他 Linux distributions 大多使用 `dpkg` 这个机制来管理软件的，包括 B2D, Ubuntu 等等……通过相依属性列表，管理机制自动去取得依赖包……

- **精讲与 ROS2 关联**：C++ 节点编译链接时报 `cannot find -lxxx` 或运行时报 `error while loading shared libraries: libxxx.so: cannot open shared object file`？除了检查 `LD_LIBRARY_PATH`，系统级装了第三方 `.so`（如相机 SDK、OpenCV）后就靠 `/etc/ld.so.conf.d/*.conf` + **`sudo ldconfig`** 解决！（注：p.1049 提及 `dpkg` 线上升级机制处原书后续接着介绍 `apt-get`。）

---

## 3. 本篇速查表

| 主题 | 所在章 & PDF 页码 | 核心命令 / 结论 |
| --- | --- | --- |
| 权限与 FHS 目录 | 第 5 章 (p.263, 270, 273, 280) | `chmod`/`chown`；目录 `x` = 进入的“钥匙” |
| 磁盘、挂载与扩容 | 第 7 章 (p.364, 398, 405)、第 14 章 (p.747) | `df -h`、`du -sh`、`/etc/fstab`、Swap、`lvextend` + `resize2fs`/`xfs_growfs` |
| 打包备份 `tar` | 第 8 章 (p.424–425) | `tar -zpcv -f out.tar.gz /dir`（`-f` 紧贴包名） |
| Vim 与编码 | 第 9 章 (p.458, 480) | 三模式三角；跨平台统一 UTF-8 + LF |
| Bash 环境与管道 | 第 10 章 (p.525, 529, 536, 544) | 指令顺序 `路径 > alias > builtin > $PATH`；`|` 默认仅传 stdout |
| 脚本调试 | 第 12 章 (p.632) | `bash -n` 验语法、`bash -x` 追踪执行 |
| 账号切换与组 | 第 13 章 (p.648, 674) | `su -`、`sudo`、`newgrp`（立即生效附加组） |
| 进程与任务控制 | 第 16 章 (p.783, 789, 800) | `ps aux`、`top`、`jobs`/`fg`/`bg`、`PRI`/`NI` |
| `systemd` 与 SSH 示例 | 第 17 章 (p.848, 862–863, 883) | 自定义 `.service` 放 `/etc/systemd/system/`（参考 `sshd.service`） |
| 日志 `journalctl` | 第 18 章 (p.910–911) | `journalctl -u xxx.service -n 50 -f` |
| 编译与 `.so` 函数库 | 第 21 章 (p.1018, 1023, 1037, 1039) | `gcc`、`make`、`/etc/ld.so.conf.d/` + `sudo ldconfig` |
| 包管理阵营对比 | 第 1 章 (p.101–102)、第 22 章 (p.1048–1049) | CentOS=`RPM/YUM`，Ubuntu=`dpkg/apt`（本书深度讲前者） |

[返回总索引](../00_PDF逐句精读总索引.md)
