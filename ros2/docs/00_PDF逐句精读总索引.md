# 00_PDF逐句精读总索引

> 本索引由 `scripts/extract_pdf_text.py` 自动提取生成，原始课程目录 `D:\百战程序员-2026年ROS2机器人开发【系统课】\资料` 全程只读未修改。

> [!NOTE]
> **精读文档独立验证结果（`scripts/verify_docs.py`，exit `0`）**：
> - 目标精读 Markdown：**47/47 全部通过**（0 缺失、0 多余、0 硬错误、0 待返工）
> - 课程 PDF 逐页覆盖：**1,493/1,493 页**（44 份课程 PDF：`## 第 1..N 页` 顺序完整；核心 26 份 = 558 页，第 2 章 18 份 = 935 页）
> - 工具书导读索引：**3/3 份**（覆盖清单 1,806 页：`ref_ABS_Guide_cn_索引.md`、`ref_Linux_Mint11官方中文手册_索引.md`、`ref_鸟哥的linux私房菜：基础学习篇 （第四版）_索引.md`）
> - 精读产物总量：**1,920,870 字节 / 42,779 行 / 1,256,729 字符**（不含本总索引）；严格 UTF-8、0 代码块未闭合、0 断链
> - 核心 ROS2 纯图/低文本页抽图：**6/6 张**已提取并校验于 `docs/_assets/`（无孤立图）
> - 原文保真度：核心 ROS2 非低文本页 **99.5%（544/547）** 的原文词元召回率 ≥ 90%，16 页分层随机抽查零编造

## 1. 总体提取统计

| 指标 | 数值 |
| --- | ---: |
| PDF 总数 | 47 份（核心 ROS2 第 1、3–11 章：26 份；第 2 章语言与参考手册：21 份） |
| 总页数 | 3,299 页（核心：558 页；第 2 章：2,741 页） |
| 提取字符总数 | 3,043,701 字符（核心：495,414；第 2 章：2,548,287） |
| 含低文本页（<30 字符）PDF 数 | 22 份（核心：10 份，共 11 页；总计 61 页） |
| 提取错误数 | 0 |
| 源码 ZIP 档案数 | 22 份（核心 ROS2：21 份） |
| 检测到的 ROS2 包条目 | 61 条（去重后 41 个包名） |
| 源目录已有 Markdown | 17 份（核心 ROS2：12 份） |
| `_extracted_raw/` 总磁盘占用 | 5,774,283 字节（5.51 MiB） |
| 提取耗时 | 371.27 秒（Python 3.11.5 + pypdf 5.3.0） |

产物文件：
- 主清单：[manifest.json](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/manifest.json)
- 源码与 MD 目录：[source_catalog.json](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/source_catalog.json)
- 提取脚本：[extract_pdf_text.py](file:///C:/Users/root/orca/projects/pdf_reader/scripts/extract_pdf_text.py)
- 独立校验脚本：[verify_docs.py](file:///C:/Users/root/orca/projects/pdf_reader/scripts/verify_docs.py)

## 2. 核心 ROS2 课程 PDF 总表（第 1、3–11 章，26 份）

| # | ID | 源 PDF 相对路径 | 页数 | 字符数 | TOC | 含图页 | 低文本页（<30字） | 原始提取文本 | 精读目标 MD | 对应源码 ZIP | 状态 |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | :---: |
| 1 | `ch01_01_e0f028` | `1 ROS2基础原理/1. ROS发展历程.pdf` | 5 | 3,051 | 3 | 3 | 无 | [1. ROS发展历程.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/1 ROS2基础原理/1. ROS发展历程.txt) | `docs/01_ROS2基础原理/01_ROS发展历程_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/01_ROS2基础原理/01_ROS发展历程_精读.md) |
| 2 | `ch01_02_81470d` | `1 ROS2基础原理/3. ROS2体系框架.pdf` | 8 | 4,734 | 4 | 4 | 无 | [3. ROS2体系框架.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/1 ROS2基础原理/3. ROS2体系框架.txt) | `docs/01_ROS2基础原理/03_ROS2体系框架_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/01_ROS2基础原理/03_ROS2体系框架_精读.md) |
| 3 | `ch10_03_99a48d` | `10 ROS2自主导航/文档/index.pdf` | 4 | 1,284 | 2 | 3 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/10 ROS2自主导航/文档/index.txt) | `docs/10_ROS2自主导航Nav2/01_Nav2自主导航_精读.md` | 复用 ch9 `originbot_desktop.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/10_ROS2自主导航Nav2/01_Nav2自主导航_精读.md) |
| 4 | `ch11_04_a0b957` | `11 ROS2视觉应用/文档/index.pdf` | 9 | 5,170 | 4 | 8 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/11 ROS2视觉应用/文档/index.txt) | `docs/11_ROS2视觉应用/01_视觉应用_精读.md` | 复用 ch9 `originbot_desktop.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/11_ROS2视觉应用/01_视觉应用_精读.md) |
| 5 | `ch03_26_160e1f` | `3 ROS2通信机制/1. 通信机制核心.pdf` | 6 | 2,203 | 4 | 4 | 无 | [1. 通信机制核心.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/1. 通信机制核心.txt) | `docs/03_ROS2通信机制/01_通信机制核心_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/01_通信机制核心_精读.md) |
| 6 | `ch03_27_943587` | `3 ROS2通信机制/10. 时间API/文档/时间API.pdf` | 7 | 5,422 | 3 | 3 | ℹ️ p.7(0字) | [时间API.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/10. 时间API/文档/时间API.txt) | `docs/03_ROS2通信机制/10_时间API_精读.md` | `learning_time.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/10_时间API_精读.md) |
| 7 | `ch03_28_065bd5` | `3 ROS2通信机制/11. 通信机制命令行工具_ros2 node/文档/index.pdf` | 10 | 4,295 | 7 | 7 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/11. 通信机制命令行工具_ros2 node/文档/index.txt) | `docs/03_ROS2通信机制/11_命令行工具_ros2_node_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/11_命令行工具_ros2_node_精读.md) |
| 8 | `ch03_29_611e69` | `3 ROS2通信机制/12. 话题通信实战_启动两只乌龟/文档/index.pdf` | 46 | 44,811 | 20 | 20 | ℹ️ p.46(0字) | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/12. 话题通信实战_启动两只乌龟/文档/index.txt) | `docs/03_ROS2通信机制/12_话题通信实战_两只乌龟_精读.md` | `learning_test.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/12_话题通信实战_两只乌龟_精读.md) |
| 9 | `ch03_30_d80352` | `3 ROS2通信机制/2. 话题通信.pdf` | 29 | 18,913 | 15 | 15 | ℹ️ p.29(0字) | [2. 话题通信.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/2. 话题通信.txt) | `docs/03_ROS2通信机制/02_话题通信_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/02_话题通信_精读.md) |
| 10 | `ch03_31_2c9b5c` | `3 ROS2通信机制/3. 服务通信.pdf` | 20 | 14,072 | 11 | 11 | 无 | [3. 服务通信.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/3. 服务通信.txt) | `docs/03_ROS2通信机制/03_服务通信_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/03_服务通信_精读.md) |
| 11 | `ch03_32_e90aa2` | `3 ROS2通信机制/4. 动作通信.pdf` | 33 | 30,602 | 16 | 16 | ℹ️ p.33(6字) | [4. 动作通信.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/4. 动作通信.txt) | `docs/03_ROS2通信机制/04_动作通信_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/04_动作通信_精读.md) |
| 12 | `ch03_33_2c47c8` | `3 ROS2通信机制/5. 参数服务/文档/参数服务.pdf` | 20 | 16,949 | 13 | 13 | 无 | [参数服务.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/5. 参数服务/文档/参数服务.txt) | `docs/03_ROS2通信机制/05_参数服务_精读.md` | `learning_param.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/05_参数服务_精读.md) |
| 13 | `ch03_34_f4ff80` | `3 ROS2通信机制/6. 分布式/文档/分布式.pdf` | 5 | 2,134 | 3 | 4 | ⚠️ p.3(15字,含1图) | [分布式.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/6. 分布式/文档/分布式.txt) | `docs/03_ROS2通信机制/06_分布式_精读.md` | `learning_topic.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/06_分布式_精读.md) |
| 14 | `ch03_35_51aa3a` | `3 ROS2通信机制/7. 工作空间问题/文档/工作空间问题.pdf` | 5 | 2,753 | 3 | 3 | 无 | [工作空间问题.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/7. 工作空间问题/文档/工作空间问题.txt) | `docs/03_ROS2通信机制/07_工作空间问题_精读.md` | `learning_topic.zip`、`learning_ws01.zip`、`learning_ws02.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/07_工作空间问题_精读.md) |
| 15 | `ch03_36_55db98` | `3 ROS2通信机制/8. 节点重名/文档/节点重名.pdf` | 7 | 3,797 | 3 | 3 | ℹ️ p.7(6字) | [节点重名.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/8. 节点重名/文档/节点重名.txt) | `docs/03_ROS2通信机制/08_节点重名_精读.md` | `learning_renode.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/08_节点重名_精读.md) |
| 16 | `ch03_37_642c59` | `3 ROS2通信机制/9. 话题重名/文档/话题重名.pdf` | 7 | 4,408 | 3 | 4 | 无 | [话题重名.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/3 ROS2通信机制/9. 话题重名/文档/话题重名.txt) | `docs/03_ROS2通信机制/09_话题重名_精读.md` | `learning_renode.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/03_ROS2通信机制/09_话题重名_精读.md) |
| 17 | `ch04_38_c54740` | `4 ROS2常用工具/1. Launch简介/文档/index.pdf` | 23 | 16,458 | 15 | 15 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/4 ROS2常用工具/1. Launch简介/文档/index.txt) | `docs/04_ROS2常用工具/01_Launch简介_精读.md` | `robot_example.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/04_ROS2常用工具/01_Launch简介_精读.md) |
| 18 | `ch04_39_46f04b` | `4 ROS2常用工具/2. rosbag2简介/文档/index.pdf` | 10 | 8,443 | 5 | 5 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/4 ROS2常用工具/2. rosbag2简介/文档/index.txt) | `docs/04_ROS2常用工具/02_rosbag2简介_精读.md` | `learning_rosbag2.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/04_ROS2常用工具/02_rosbag2简介_精读.md) |
| 19 | `ch05_40_11d5d5` | `5 ROS2工具之坐标变换/1、第一章/文档/index.pdf` | 43 | 35,973 | 23 | 25 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/5 ROS2工具之坐标变换/1、第一章/文档/index.txt) | `docs/05_ROS2坐标变换TF2/01_坐标变换第一章_精读.md` | `learning_broadcaster.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/05_ROS2坐标变换TF2/01_坐标变换第一章_精读.md) |
| 20 | `ch05_41_bbd052` | `5 ROS2工具之坐标变换/2、第二章/文档/index.pdf` | 32 | 34,334 | 15 | 15 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/5 ROS2工具之坐标变换/2、第二章/文档/index.txt) | `docs/05_ROS2坐标变换TF2/02_坐标变换第二章_精读.md` | `learning_broadcaster_turtle.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/05_ROS2坐标变换TF2/02_坐标变换第二章_精读.md) |
| 21 | `ch06_42_16b934` | `6 ROS2工具之可视化/文档/index.pdf` | 41 | 30,677 | 24 | 25 | ℹ️ p.41(8字) | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/6 ROS2工具之可视化/文档/index.txt) | `docs/06_ROS2可视化与建模/01_RViz2与URDF_精读.md` | `learning_rviz2_urdf.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/06_ROS2可视化与建模/01_RViz2与URDF_精读.md) |
| 22 | `ch07_43_8cbe97` | `7 ROS2零成本玩转机器人/2、第二章/文档/index.pdf` | 90 | 117,228 | 29 | 33 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/7 ROS2零成本玩转机器人/2、第二章/文档/index.txt) | `docs/07_ROS2机器人仿真/02_Gazebo第二章_精读.md` | `gz_models.zip`、`gz_robots.zip`、`learning_gazebo.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/07_ROS2机器人仿真/02_Gazebo第二章_精读.md) |
| 23 | `ch07_44_cc73f9` | `7 ROS2零成本玩转机器人/3、第三章/文档/index.pdf` | 22 | 27,069 | 8 | 8 | 无 | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/7 ROS2零成本玩转机器人/3、第三章/文档/index.txt) | `docs/07_ROS2机器人仿真/03_ROS2与Gazebo第三章_精读.md` | `learning_ros2gazebo.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/07_ROS2机器人仿真/03_ROS2与Gazebo第三章_精读.md) |
| 24 | `ch07_45_05b3d0` | `7 ROS2零成本玩转机器人/4、第四章/文档/index.pdf` | 41 | 47,434 | 11 | 25 | ⚠️ p.33(25字,含2图) | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/7 ROS2零成本玩转机器人/4、第四章/文档/index.txt) | `docs/07_ROS2机器人仿真/04_Nav2仿真第四章_精读.md` | `learning_nav2.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/07_ROS2机器人仿真/04_Nav2仿真第四章_精读.md) |
| 25 | `ch08_46_eaeb1c` | `8 ROS2从仿真到实物机器人/文档/index.pdf` | 29 | 10,481 | 15 | 23 | ⚠️ p.3(18字,含1图) | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/8 ROS2从仿真到实物机器人/文档/index.txt) | `docs/08_ROS2从仿真到实物/01_OriginBot实物机器人_精读.md` | `MobaXterm_Portable_v25.3.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/08_ROS2从仿真到实物/01_OriginBot实物机器人_精读.md) |
| 26 | `ch09_47_c40dcd` | `9 ROS2地图构建/文档/index.pdf` | 6 | 2,719 | 3 | 4 | ⚠️ p.4(18字,含2图)、p.6(0字) | [index.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/9 ROS2地图构建/文档/index.txt) | `docs/09_ROS2地图构建SLAM/01_SLAM建图_精读.md` | `originbot_desktop.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/09_ROS2地图构建SLAM/01_SLAM建图_精读.md) |

## 3. 语言与环境基础 PDF 总表（第 2 章，21 份）

| # | ID | 源 PDF 相对路径 | 页数 | 字符数 | TOC | 含图页 | 低文本页（<30字） | 原始提取文本 | 精读目标 MD | 对应源码/软件 ZIP | 状态 |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- | :---: |
| 1 | `ch02_05_0332a6` | `2 ROS2语言基础/c++/文档/cpp基础篇.pdf` | 253 | 82,636 | 60 | 253 | 无 | [cpp基础篇.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/c++/文档/cpp基础篇.txt) | `docs/02_语言与环境基础/cpp_基础篇_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/cpp_基础篇_精读.md) |
| 2 | `ch02_06_3890c2` | `2 ROS2语言基础/git/文档/Git版本控制管理.pdf` | 86 | 20,470 | 34 | 86 | ⚠️ 10 页（含图 10 页）：`[11, 35, 45, 76, 77, 80, 81, 82]...` | [Git版本控制管理.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/git/文档/Git版本控制管理.txt) | `docs/02_语言与环境基础/git_版本控制管理_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/git_版本控制管理_精读.md) |
| 3 | `ch02_07_527e48` | `2 ROS2语言基础/linux/文档/01_Linux系统概述与安装.pdf` | 52 | 4,016 | 7 | 52 | ⚠️ 28 页（含图 28 页）：`[9, 10, 11, 18, 19, 20, 21, 23]...` | [01_Linux系统概述与安装.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/文档/01_Linux系统概述与安装.txt) | `docs/02_语言与环境基础/linux_01_Linux系统概述与安装_精读.md` | `MobaXterm_Portable_v23.0.zip` | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/linux_01_Linux系统概述与安装_精读.md) |
| 4 | `ch02_08_f76df3` | `2 ROS2语言基础/linux/文档/02_Linux基本命令.pdf` | 47 | 16,537 | 20 | 47 | 无 | [02_Linux基本命令.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/文档/02_Linux基本命令.txt) | `docs/02_语言与环境基础/linux_02_Linux基本命令_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/linux_02_Linux基本命令_精读.md) |
| 5 | `ch02_09_08b8ae` | `2 ROS2语言基础/linux/文档/03_用户和权限.pdf` | 18 | 5,327 | 8 | 18 | 无 | [03_用户和权限.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/文档/03_用户和权限.txt) | `docs/02_语言与环境基础/linux_03_用户和权限_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/linux_03_用户和权限_精读.md) |
| 6 | `ch02_10_840532` | `2 ROS2语言基础/linux/文档/04_Linux使用操作.pdf` | 59 | 19,137 | 23 | 59 | ⚠️ p.14(2字,含3图)、p.59(2字,含1图) | [04_Linux使用操作.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/文档/04_Linux使用操作.txt) | `docs/02_语言与环境基础/linux_04_Linux使用操作_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/linux_04_Linux使用操作_精读.md) |
| 7 | `ch02_11_c4ea3e` | `2 ROS2语言基础/linux/资料/参考手册&资料/ABS_Guide_cn.pdf` | 590 | 666,089 | 5 | 0 | 无 | [ABS_Guide_cn.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/资料/参考手册&资料/ABS_Guide_cn.txt) | `docs/02_语言与环境基础/ref_ABS_Guide_cn_索引.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/ref_ABS_Guide_cn_索引.md) |
| 8 | `ch02_12_14b08a` | `2 ROS2语言基础/linux/资料/参考手册&资料/linux命令大全 linux命令手册集合/Linux_Mint11官方中文手册.pdf` | 58 | 26,634 | 6 | 58 | ⚠️ p.53(6字,含28图) | [Linux_Mint11官方中文手册.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/资料/参考手册&资料/linux命令大全 linux命令手册集合/Linux_Mint11官方中文手册.txt) | `docs/02_语言与环境基础/ref_Linux_Mint11官方中文手册_索引.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/ref_Linux_Mint11官方中文手册_索引.md) |
| 9 | `ch02_13_1b5392` | `2 ROS2语言基础/linux/资料/参考手册&资料/鸟哥的linux私房菜：基础学习篇 （第四版）.pdf` | 1158 | 1,542,233 | 27 | 480 | ⚠️ p.1(0字,含1图) | [鸟哥的linux私房菜：基础学习篇 （第四版）.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/linux/资料/参考手册&资料/鸟哥的linux私房菜：基础学习篇 （第四版）.txt) | `docs/02_语言与环境基础/ref_鸟哥的linux私房菜：基础学习篇 （第四版）_索引.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/ref_鸟哥的linux私房菜：基础学习篇 （第四版）_索引.md) |
| 10 | `ch02_14_5764d2` | `2 ROS2语言基础/python/文档/01_Python开发环境.pdf` | 8 | 1,851 | 2 | 8 | ⚠️ p.8(6字,含1图) | [01_Python开发环境.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/01_Python开发环境.txt) | `docs/02_语言与环境基础/python_01_Python开发环境_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_01_Python开发环境_精读.md) |
| 11 | `ch02_15_da615b` | `2 ROS2语言基础/python/文档/02_编程的基本概念.pdf` | 36 | 13,837 | 9 | 36 | ⚠️ p.36(2字,含1图) | [02_编程的基本概念.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/02_编程的基本概念.txt) | `docs/02_语言与环境基础/python_02_编程的基本概念_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_02_编程的基本概念_精读.md) |
| 12 | `ch02_16_a06f64` | `2 ROS2语言基础/python/文档/03_字符串.pdf` | 30 | 12,173 | 2 | 30 | ⚠️ p.30(10字,含1图) | [03_字符串.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/03_字符串.txt) | `docs/02_语言与环境基础/python_03_字符串_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_03_字符串_精读.md) |
| 13 | `ch02_17_c58eb1` | `2 ROS2语言基础/python/文档/04_序列.pdf` | 45 | 18,972 | 17 | 45 | 无 | [04_序列.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/04_序列.txt) | `docs/02_语言与环境基础/python_04_序列_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_04_序列_精读.md) |
| 14 | `ch02_18_338117` | `2 ROS2语言基础/python/文档/05_控制语句.pdf` | 39 | 15,043 | 6 | 39 | ⚠️ p.39(2字,含1图) | [05_控制语句.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/05_控制语句.txt) | `docs/02_语言与环境基础/python_05_控制语句_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_05_控制语句_精读.md) |
| 15 | `ch02_19_62bd3c` | `2 ROS2语言基础/python/文档/06_函数用法和底层分析.pdf` | 49 | 16,045 | 14 | 49 | 无 | [06_函数用法和底层分析.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/06_函数用法和底层分析.txt) | `docs/02_语言与环境基础/python_06_函数用法和底层分析_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_06_函数用法和底层分析_精读.md) |
| 16 | `ch02_20_cb2b71` | `2 ROS2语言基础/python/文档/07_面向对象基础.pdf` | 44 | 17,708 | 18 | 44 | 无 | [07_面向对象基础.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/07_面向对象基础.txt) | `docs/02_语言与环境基础/python_07_面向对象基础_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_07_面向对象基础_精读.md) |
| 17 | `ch02_21_09b5ac` | `2 ROS2语言基础/python/文档/08_面向对象进阶.pdf` | 38 | 17,510 | 15 | 38 | 无 | [08_面向对象进阶.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/08_面向对象进阶.txt) | `docs/02_语言与环境基础/python_08_面向对象进阶_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_08_面向对象进阶_精读.md) |
| 18 | `ch02_22_15daea` | `2 ROS2语言基础/python/文档/09_Anaconda开发环境.pdf` | 34 | 9,202 | 9 | 34 | ⚠️ p.32(2字,含2图)、p.34(11字,含1图) | [09_Anaconda开发环境.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/09_Anaconda开发环境.txt) | `docs/02_语言与环境基础/python_09_Anaconda开发环境_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_09_Anaconda开发环境_精读.md) |
| 19 | `ch02_23_78412b` | `2 ROS2语言基础/python/文档/10_异常机制.pdf` | 31 | 12,290 | 8 | 31 | ⚠️ p.31(2字,含1图) | [10_异常机制.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/10_异常机制.txt) | `docs/02_语言与环境基础/python_10_异常机制_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_10_异常机制_精读.md) |
| 20 | `ch02_24_5771f7` | `2 ROS2语言基础/python/文档/11_文件.pdf` | 37 | 15,734 | 14 | 37 | 无 | [11_文件.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/11_文件.txt) | `docs/02_语言与环境基础/python_11_文件_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_11_文件_精读.md) |
| 21 | `ch02_25_5ffbbf` | `2 ROS2语言基础/python/文档/12_模块.pdf` | 29 | 14,843 | 4 | 29 | ⚠️ p.29(2字,含1图) | [12_模块.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/12_模块.txt) | `docs/02_语言与环境基础/python_12_模块_精读.md` | — | [✅ 已验证](file:///C:/Users/root/orca/projects/pdf_reader/docs/02_语言与环境基础/python_12_模块_精读.md) |

## 4. 核心 ROS2 低文本页 / 纯图页核查与 OCR 环境报告

### 4.1 需关注的核心 ROS2 含图低文本页（共 4 页，6/6 张原图已提取并校验于 `docs/_assets/`）

| 源 PDF 相对路径 | 页码 | 文本字数 | 提取文本预览 | 图片明细（`pypdf` + `PIL` 实测） |
| --- | ---: | ---: | --- | --- |
| `3 ROS2通信机制/6. 分布式/文档/分布式.pdf` | p.3 | 15 | `分布式 _ 域 ID 计算规则` | [ch03_06_p3_X23.png](file:///C:/Users/root/orca/projects/pdf_reader/docs/_assets/ch03_06_p3_X23.png) (1340×951 RGB, 263,327 B) |
| `7 ROS2零成本玩转机器人/4、第四章/文档/index.pdf` | p.33 | 25 | `案 例 ： 自 定 义 路 径 规 划 的 导 航` | [ch07_04_p33_X151.png](file:///C:/Users/root/orca/projects/pdf_reader/docs/_assets/ch07_04_p33_X151.png) (1356×770 RGB, 88,249 B)、[ch07_04_p33_X152.png](file:///C:/Users/root/orca/projects/pdf_reader/docs/_assets/ch07_04_p33_X152.png) (1335×661 RGB, 70,798 B) |
| `8 ROS2从仿真到实物机器人/文档/index.pdf` | p.3 | 18 | `连 接  OriginBot 小 车` | [ch08_p3_X19.jpg](file:///C:/Users/root/orca/projects/pdf_reader/docs/_assets/ch08_p3_X19.jpg) (1080×1920 RGB, 166,254 B) |
| `9 ROS2地图构建/文档/index.pdf` | p.4 | 18 | `机 器 人 SLAM 地 图 构 建` | [ch09_p4_X30.png](file:///C:/Users/root/orca/projects/pdf_reader/docs/_assets/ch09_p4_X30.png) (1613×818 RGB, 138,757 B)、[ch09_p4_X31.png](file:///C:/Users/root/orca/projects/pdf_reader/docs/_assets/ch09_p4_X31.png) (1404×754 RGB, 89,662 B) |

### 4.2 核心 ROS2 无图空白/溢出尾页（共 7 页，无需 OCR）

| 源 PDF 相对路径 | 页码 | 文本字数 | 预览 | 判定 |
| --- | ---: | ---: | --- | --- |
| `3 ROS2通信机制/10. 时间API/文档/时间API.pdf` | p.7 | 0 | `''` | 末页空白页 |
| `3 ROS2通信机制/12. 话题通信实战_启动两只乌龟/文档/index.pdf` | p.46 | 0 | `''` | 末页空白页 |
| `3 ROS2通信机制/2. 话题通信.pdf` | p.29 | 0 | `''` | 末页空白页 |
| `3 ROS2通信机制/4. 动作通信.pdf` | p.33 | 6 | `'main()'` | 末页代码溢出尾行 |
| `3 ROS2通信机制/8. 节点重名/文档/节点重名.pdf` | p.7 | 6 | `'main()'` | 末页代码溢出尾行 |
| `6 ROS2工具之可视化/文档/index.pdf` | p.41 | 8 | `'</robot>'` | 末页 XML 溢出尾行 |
| `9 ROS2地图构建/文档/index.pdf` | p.6 | 0 | `''` | 末页空白页 |

### 4.3 第 2 章低文本页摘要（共 12 份 PDF，50 页，均含图）

| 源 PDF 相对路径 | 低文本页数 | 含图页数 | 页码列表 |
| --- | ---: | ---: | --- |
| `2 ROS2语言基础/git/文档/Git版本控制管理.pdf` | 10 | 10 | `[11, 35, 45, 76, 77, 80, 81, 82, 85, 86]` |
| `2 ROS2语言基础/linux/文档/01_Linux系统概述与安装.pdf` | 28 | 28 | `[9, 10, 11, 18, 19, 20, 21, 23, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 47, 50, 52]` |
| `2 ROS2语言基础/linux/文档/04_Linux使用操作.pdf` | 2 | 2 | `[14, 59]` |
| `2 ROS2语言基础/linux/资料/参考手册&资料/linux命令大全 linux命令手册集合/Linux_Mint11官方中文手册.pdf` | 1 | 1 | `[53]` |
| `2 ROS2语言基础/linux/资料/参考手册&资料/鸟哥的linux私房菜：基础学习篇 （第四版）.pdf` | 1 | 1 | `[1]` |
| `2 ROS2语言基础/python/文档/01_Python开发环境.pdf` | 1 | 1 | `[8]` |
| `2 ROS2语言基础/python/文档/02_编程的基本概念.pdf` | 1 | 1 | `[36]` |
| `2 ROS2语言基础/python/文档/03_字符串.pdf` | 1 | 1 | `[30]` |
| `2 ROS2语言基础/python/文档/05_控制语句.pdf` | 1 | 1 | `[39]` |
| `2 ROS2语言基础/python/文档/09_Anaconda开发环境.pdf` | 2 | 2 | `[32, 34]` |
| `2 ROS2语言基础/python/文档/10_异常机制.pdf` | 1 | 1 | `[31]` |
| `2 ROS2语言基础/python/文档/12_模块.pdf` | 1 | 1 | `[29]` |

### 4.4 本地 OCR 与图像渲染工具检查结果

- Python 运行环境：`C:\Users\root\.pyenv\pyenv-win\versions\3.11.5\python.exe`（`Python 3.11.5`）
- 已安装：`pypdf 5.3.0`、`PIL (Pillow) 13.0.0`、`numpy 2.4.6`
- 未安装：`tesseract`（PATH 及 `Program Files`）、`pdftoppm`、`pytesseract`、`rapidocr_onnxruntime`、`easyocr`、`fitz (PyMuPDF)`、`pdfplumber`、`pdf2image`、`pypdfium2`、`cv2`
- 结论：**26 份核心 ROS2 PDF 均不是扫描版**，文本提取完整率极高（仅 4 页为以图为主的说明/截图页）。上述 6 张嵌入原图现已通过 `pypdf` + `PIL` 全部提取至 `docs/_assets/`，并经 `scripts/verify_docs.py` 校验 `6/6` 有效且被对应精读文档引用（无孤立图）。

## 5. 源码 ZIP 档案与 ROS2 包映射表（22 份）

| # | 源码 ZIP 相对路径 | 大小 (MiB) | 文件数 | ROS2 包（来自 `package.xml`） | URDF/SDF | Launch | YAML |
| ---: | --- | ---: | ---: | --- | ---: | ---: | ---: |
| 1 | `2 ROS2语言基础/linux/资料/软件/MobaXterm_Portable_v23.0.zip` | 28.30 | 2 | 非 ROS2 包（顶层：`CygUtils.plugin`, `MobaXterm_Personal_23.0.exe`） | 0 | 0 | 0 |
| 2 | `3 ROS2通信机制/10. 时间API/源码/learning_time.zip` | 0.40 | 280 | `cpp_time`, `py_time` | 0 | 0 | 0 |
| 3 | `3 ROS2通信机制/12. 话题通信实战_启动两只乌龟/源码/learning_test.zip` | 24.88 | 2330 | `test_case`, `test_interfaces`, `turtlesim` | 0 | 3 | 0 |
| 4 | `3 ROS2通信机制/5. 参数服务/源码/learning_param.zip` | 1.38 | 722 | `cpp_param`, `py_param` | 0 | 0 | 0 |
| 5 | `3 ROS2通信机制/6. 分布式/源码/learning_topic.zip` | 6.38 | 993 | `base_interfaces`, `cpp01_topic`, `metas`, `py01_topic` | 0 | 0 | 0 |
| 6 | `3 ROS2通信机制/7. 工作空间问题/源码/learning_topic.zip` | 6.38 | 993 | `base_interfaces`, `cpp01_topic`, `metas`, `py01_topic` | 0 | 0 | 0 |
| 7 | `3 ROS2通信机制/7. 工作空间问题/源码/learning_ws01.zip` | 0.15 | 139 | `turtlesim` | 0 | 0 | 0 |
| 8 | `3 ROS2通信机制/7. 工作空间问题/源码/learning_ws02.zip` | 0.14 | 132 | `turtlesim` | 0 | 0 | 0 |
| 9 | `3 ROS2通信机制/8. 节点重名/源码/learning_renode.zip` | 1.00 | 448 | `cpp_names`, `py_names` | 0 | 0 | 1 |
| 10 | `3 ROS2通信机制/9. 话题重名/源码/learning_renode.zip` | 1.00 | 448 | `cpp_names`, `py_names` | 0 | 0 | 1 |
| 11 | `4 ROS2常用工具/1. Launch简介/源码/robot_example.zip` | 13.56 | 4263 | `base_interfaces`, `cpp_action`, `py_action`, `cpp_param`, `py_param`, `base_interfaces`, `cpp_service`, `py_service`, `cpp_time`, `py_time`, `base_interfaces`, `cpp01_topic`, `metas`, `py01_topic`, `turtlesim`, `turtlesim`, `pkg01_helloworld_cpp` | 0 | 0 | 0 |
| 12 | `4 ROS2常用工具/2. rosbag2简介/源码/learning_rosbag2.zip` | 2.61 | 377 | `bag_cpp`, `bag_py` | 0 | 0 | 2 |
| 13 | `5 ROS2工具之坐标变换/1、第一章/源码/learning_broadcaster.zip` | 12.31 | 719 | `tf_broadcaster_cpp`, `tf_broadcaster_py`, `tf_listener_cpp`, `tf_listener_py` | 0 | 0 | 0 |
| 14 | `5 ROS2工具之坐标变换/2、第二章/源码/learning_broadcaster_turtle.zip` | 5.00 | 1032 | `turtle_follow_cpp`, `turtle_follow_py` | 0 | 8 | 0 |
| 15 | `6 ROS2工具之可视化/源码/learning_rviz2_urdf.zip` | 3.11 | 913 | `base_urdf` | 29 | 2 | 0 |
| 16 | `7 ROS2零成本玩转机器人/2、第二章/源码/gz_models.zip` | 36.10 | 47 | 非 ROS2 包（顶层：`gz_models`） | 10 | 0 | 0 |
| 17 | `7 ROS2零成本玩转机器人/2、第二章/源码/gz_robots.zip` | 2.17 | 15 | 非 ROS2 包（顶层：`gz_robots`） | 4 | 0 | 0 |
| 18 | `7 ROS2零成本玩转机器人/2、第二章/源码/learning_gazebo.zip` | 0.52 | 95 | 非 ROS2 包（顶层：`learning_gazebo`） | 23 | 0 | 0 |
| 19 | `7 ROS2零成本玩转机器人/3、第三章/源码/learning_ros2gazebo.zip` | 0.19 | 107 | `trackroad` | 6 | 9 | 4 |
| 20 | `7 ROS2零成本玩转机器人/4、第四章/源码/learning_nav2.zip` | 0.06 | 43 | `nav_car` | 2 | 6 | 5 |
| 21 | `8 ROS2从仿真到实物机器人/软件/MobaXterm_Portable_v25.3.zip` | 41.26 | 3 | 非 ROS2 包（顶层：`CygUtils.plugin`, `CygUtils64.plugin`, `MobaXterm_Personal_25.3.exe`） | 0 | 0 | 0 |
| 22 | `9 ROS2地图构建/源码/originbot_desktop.zip` | 27.84 | 604 | `originbot_app`, `line_follower_model`, `originbot_demo`, `originbot_description`, `originbot_gazebo`, `originbot_gazebo_fortress`, `originbot_gazebo_harmonic`, `originbot_msgs`, `originbot_navigation`, `originbot_qrcode_detect`, `originbot_send_goal`, `originbot_viz` | 30 | 21 | 7 |

> 注：`originbot_desktop.zip` 包含 `originbot_gazebo_harmonic`、`originbot_gazebo_fortress`、`originbot_gazebo`、`originbot_description`、`originbot_navigation`、`originbot_msgs`、`originbot_qrcode_detect`、`originbot_send_goal`、`originbot_app`、`originbot_demo`、`originbot_viz`、`line_follower_model` 共 12 个功能包，详见 `source_catalog.json`。

## 6. 源目录已有 Markdown 参考文档（17 份）

| # | 相对路径 | 行数 | 字符数 | 类别 |
| ---: | --- | ---: | ---: | --- |
| 1 | `00-先看这个！ROS2零基础极简通关总手册.md` | 218 | 7,390 | 总览 |
| 2 | `1 ROS2基础原理/2. ROS2环境搭建/index.md` | 898 | 13,477 | 核心 ROS2 |
| 3 | `1 ROS2基础原理/ROS2基础原理-博客园合并版.md` | 492 | 13,094 | 核心 ROS2 |
| 4 | `10 ROS2自主导航/第10章-ROS2自主导航Nav2（大白话小白也能学会版）.md` | 103 | 3,694 | 核心 ROS2 |
| 5 | `11 ROS2视觉应用/第11章-ROS2视觉应用（大白话小白也能学会版）.md` | 184 | 6,837 | 核心 ROS2 |
| 6 | `2 ROS2语言基础/c++/文档/C++基础与数据结构实战-博客园合并版.md` | 494 | 15,877 | 第 2 章基础 |
| 7 | `2 ROS2语言基础/git/文档/Git版本控制管理-博客园合并版.md` | 333 | 9,104 | 第 2 章基础 |
| 8 | `2 ROS2语言基础/linux/文档/Linux基础与运维-博客园合并版.md` | 736 | 21,874 | 第 2 章基础 |
| 9 | `2 ROS2语言基础/python/文档/Python核心基础与进阶-博客园合并版.md` | 855 | 26,346 | 第 2 章基础 |
| 10 | `3 ROS2通信机制/ROS2通信机制全攻略-博客园合并版.md` | 679 | 23,965 | 核心 ROS2 |
| 11 | `4 ROS2常用工具/ROS2常用工具（Launch与rosbag2）-博客园合并版.md` | 448 | 15,059 | 核心 ROS2 |
| 12 | `5 ROS2工具之坐标变换/第5章-ROS2坐标变换TF2（大白话小白也能学会版）.md` | 1443 | 46,388 | 核心 ROS2 |
| 13 | `6 ROS2工具之可视化/第6章-ROS2可视化与建模（大白话小白也能学会版）.md` | 1096 | 33,059 | 核心 ROS2 |
| 14 | `7 ROS2零成本玩转机器人/1、第一章/文档/index.md` | 578 | 9,177 | 核心 ROS2 |
| 15 | `7 ROS2零成本玩转机器人/第7章-ROS2零成本玩转机器人仿真（大白话小白也能学会版）.md` | 758 | 28,357 | 核心 ROS2 |
| 16 | `8 ROS2从仿真到实物机器人/第8章-ROS2从仿真到实物机器人（大白话小白也能学会版）.md` | 377 | 11,301 | 核心 ROS2 |
| 17 | `9 ROS2地图构建/第9章-ROS2地图构建SLAM（大白话小白也能学会版）.md` | 115 | 4,016 | 核心 ROS2 |

## 7. 复现提取命令

```powershell
C:\Users\root\.pyenv\pyenv-win\versions\3.11.5\python.exe -X utf8 scripts\extract_pdf_text.py
```

支持可选参数：`--source <源目录>`、`--out <输出目录>`、`--low-text-threshold 30`、`--skip-pdfs`、`--skip-catalog`。
