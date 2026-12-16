# 阶段一：  云端基础平台建设

```
graph TD
    %% 样式定义
    classDef edgeLayer fill:#f5f5f5,stroke:#9e9e9e,stroke-width:2px,stroke-dasharray: 5 5;
    classDef ingestLayer fill:#e3f2fd,stroke:#1e88e5,stroke-width:2px;
    classDef coreLayer fill:#e8f5e9,stroke:#43a047,stroke-width:2px;
    classDef dataLayer fill:#fff3e0,stroke:#fdd835,stroke-width:2px;
    classDef uiLayer fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px;

    %% 阶段一：边缘端仅透传，不作计算
    subgraph Edge ["边缘层 (阶段一：纯透传)"]
        Sensor["传感器 (100Hz等)"] -->|"物理信号"| DTU["DTU 设备"]
    end
    class Edge edgeLayer

    %% 接入层：MQTT与文件双链路
    subgraph Ingestion ["数据接入层"]
        DTU -->|"MQTT 协议主动推送"| EMQX["EMQX Broker (消息中间件)"]
        DTU -->|"HTTP 主动上传原始文件"| FileSvc["文件接收服务"]
    end
    class Ingestion ingestLayer

    %% 核心计算与解析层 (Python)
    subgraph Core ["云端核心逻辑层 (Python / FastAPI)"]
        EMQX -.->|"异步消费订阅数据流"| Parser["DBC 动态解析引擎"]
        FileSvc -.->|"文件就绪事件触发"| Parser

        Parser -->|"1. 根据 SN 码查询绑定历史"| PG[("PostgreSQL\n(配置与元数据)")]
        PG -.->|"返回对应 DBC 规则"| Parser

        Parser -->|"2. 派发离线批处理任务"| Celery["Celery 分布式任务队列\n(基础统计/雨流/PSD)"]
        Celery -->|"调用沙箱执行环境"| Sandbox["Python 脚本沙箱\n(隔离运行甲方用户脚本)"]
        Sandbox -.->|"返回计算与疲劳分析结果"| Celery
    end
    class Core coreLayer

    %% 存储层
    subgraph Storage ["持久化存储层"]
        Parser -->|"写入结构化时序数据"| TSDB[("时序数据库\n(TDengine 或 ClickHouse)")]
        Parser -->|"归档原始 CSV/CAN 文件"| MinIO[("MinIO (对象存储)")]
        Celery -->|"写入批处理统计指标"| TSDB
    end
    class Storage dataLayer

    %% 应用层 (Next.js)
    subgraph Application ["应用展示层 (Next.js)"]
        Web["Next.js 前端应用\n(综合监控大屏 / 设备管理)"] -->|"RESTful / GraphQL 请求"| API["Python 后端 API"]
        
        API -->|"查询或修改设备配置"| PG
        API -->|"聚合查询面板数据"| TSDB
        API -->|"请求下载原始数据"| MinIO

        TSDB -.->|"返回图表聚合数据"| API
        PG -.->|"返回设备状态与配置"| API
        API -.->|"渲染前端组件"| Web
    end
    class Application uiLayer
```

![Duck Class Inheritance Model-2026-02-25-034416](时序数据分析架构图.assets/Duck Class Inheritance Model-2026-02-25-034416.png)



```
graph LR
    %% 样式定义
    classDef uiLayer fill:#e3f2fd,stroke:#1e88e5,stroke-width:2px;
    classDef engineLayer fill:#e8f5e9,stroke:#43a047,stroke-width:2px;

    subgraph BusinessView ["用户在屏幕上看到的界面 (业务可视层)"]
        UI1["1. 设备与配置管理界面\n(DTU绑定 / 通道配置 / 阈值设置)"]
        UI2["2. 车队总览大屏\n(在线状态 / GPS轨迹 / 全局告警)"]
        UI3["3. 单车详情与监控面板\n(趋势图 / 雨流矩阵 / PSD / 丢帧报警)"]
        UI4["4. 高级分析与报表中心\n(上传Python脚本 / 定时日报月报)"]
    end
    class BusinessView uiLayer

    subgraph InternalEngine ["系统底层的运转逻辑 (内部原理层)"]
        Eng1["A. 关系型规则引擎 (PostgreSQL)\n存储设备绑定历史与DBC规则"]
        Eng2["B. 数据接入与动态解析引擎\n基于历史DBC切分流式时序数据"]
        Eng3["C. 时序数据引擎 (TDengine/ClickHouse)\n毫秒级时序聚合与告警规则匹配"]
        Eng4["D. 异步沙箱计算引擎 (Celery+Docker)\n隔离运行脚本并离线生成报表"]
    end
    class InternalEngine engineLayer

    %% 映射关系连线
    UI1 ==>|"配置下发 / 规则同步"| Eng1
    UI2 ==>|"轮询最新心跳与位置坐标"| Eng3
    UI3 ==>|"触发高频时序拉取 / 告警推送"| Eng2
    UI3 ==>|"读取特征数据渲染图表"| Eng3
    UI4 ==>|"提交脚本 / 派发批处理任务"| Eng4
    
    Eng1 -.->|"提供解析字典"| Eng2
    Eng2 -.->|"高频结构化数据入库"| Eng3
    Eng4 -.->|"后台算完伪损伤等指标后落盘"| Eng3
```

![Duck Class Inheritance Model-2026-02-25-035611](时序数据分析架构图.assets/Duck Class Inheritance Model-2026-02-25-035611.png)

#### Eng1配置dtu对应的设备和协议

Eng1对应数据库表:  

```
1. 设备表 (t_device) — 管理 DTU 硬件
这张表记录你手里的所有“黑盒子”。
| 字段名 | 类型 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| id | PK | 自增主键 | 1 |
| sn | String | DTU 序列号 (唯一标识) | DTU_2024_001 |
| imei | String | 4G 模块身份码 | 86123456789... |
| status | Int | 在线/离线/未激活 | 1 (在线) |

2. 资产/车辆表 (t_vehicle) — 管理监控对象
这张表记录你要监控的东西。
| 字段名 | 类型 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| id | PK | 自增主键 | 101 |
| vin | String | 车架号/车辆名称 | 京A·66666 |
| model | String | 车型型号 | 混动重卡-V3 |

3. 协议规则表 (t_protocol_config) — 存储 DBC 字典
这是 Eng1 核心的“翻译说明书”。
| 字段名 | 类型 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| id | PK | 主键 | 50 |
| protocol_name | String | 协议名称 | 康明斯-J1939协议 |
| dbc_file_path | String | DBC文件存储路径 | /data/configs/v1.dbc |
| json_rules | JSONB | 解析规则字段 (关键) | {"speed": {"start": 0, "length": 16}} |

4. 绑定关系表 (t_device_binding) — 真正的“硬绑定”实现
这是 UI1 操作后产生数据的地方，也是 Eng2 查询的入口。
| 字段名 | 类型 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| device_id | FK | 关联 t_device.id | 1 |
| vehicle_id | FK | 关联 t_vehicle.id | 101 |
| protocol_id | FK | 关联 t_protocol_config.id | 50 |
| bind_time | DateTime | 绑定时间 | 2024-05-20 |

数据是如何跑起来的？(对应代码逻辑)
当一个数据包从 DTU 传到 Eng2 (解析引擎) 时，SQL 逻辑大约是这样的：

识别身份：SELECT vehicle_id FROM t_device_binding WHERE sn = 'DTU_2024_001' (查出这是哪台车)。

获取字典：SELECT json_rules FROM t_protocol_config WHERE id = ... (查出怎么翻译这台车的数据)。

解析并存储：翻译好之后，带上 vehicle_id 存入 Eng3 (TDengine)。
```



#### Eng2通过Eng1的配置解析dtu发送过来的数据

Eng2对应数据库表:  

```

t_device_runtime (设备运行状态表)：
| 字段名 | 说明 | 示例 |
| :--- | :--- | :--- |
| sn | DTU 序列号 | DTU_123 |
| last_ip | 最后一次接入的 IP | 112.x.x.x |
| last_msg_time | 最后一次报文时间 | 2024-05-20 10:00:01 |
| protocol_version | 当前使用的协议版本 | V1.2 |
```



#### Eng3通过eg2拿到相应信息之后，在tdengine里面建表



Eng3对应数据库表:  

```
TDengine
st_vehicle_data 超级表

字段类型,字段名,类型,说明,示例
时间戳,ts,Timestamp,主键（必须有）,2024-05-20 10:00:00.000
指标 (Field),speed,Float,瞬时车速,60.5
指标 (Field),rpm,Int,发动机转速,2500
指标 (Field),voltage,Float,电池电压,24.5
标签 (Tag),vin,Binary/Nchar,车架号 (静态信息),VIN88888
标签 (Tag),model,Binary/Nchar,车型 (用于分组统计),V3-Hybrid

```

#### Eng4是专门通过celery在docker环境里面跑脚本并进行结果计算和存储的

Eng4对应数据库表:  



```
### 1. 任务管理表 (`t_task_queue`) — 记录“活儿”干到哪了

当你在 UI4 下达一个复杂计算指令时，Eng4 会在这张表里打个标记。

| 字段名 | 类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| `task_id` | UUID | 任务唯一标识 | `task_8899_abcd` |
| `task_type` | String | 任务类型 | `RAINFLOW_ANALYSIS` (雨流计数) |
| `params` | JSONB | 计算参数 (时间范围、VIN) | `{"vin": "A001", "range": "30d"}` |
| `status` | Int | **状态 (核心)** | 0:排队, 1:计算中, 2:成功, 3:失败 |
| `result_file` | String | 计算生成的 PDF/Excel 路径 | `/reports/2026/02/vin_a001.pdf` |

---

### 2. 算法/脚本表 (`t_algorithm_repo`) — 存储“怎么干”

如果你允许用户上传 Python 脚本，这张表就是脚本的“陈列柜”。

| 字段名 | 类型 | 说明 | 示例 |
| --- | --- | --- | --- |
| `algo_id` | PK | 算法ID | 10 |
| `name` | String | 算法名称 | `疲劳损伤评估模型V2` |
| `script_path` | String | Python脚本在服务器的位置 | `/scripts/fatigue_calc.py` |
| `docker_image` | String | 指定运行的镜像环境 | `python3.9-math-v1.0` |

---

### 3. st_calc_metrics (计算指标超级表)— 存入 Eng3

类别,字段名,类型,说明
主键,ts,Timestamp,计算结果对应的时间戳
指标 (Fields),damage_index,Float,损伤指数（Eng4 算出来的）
指标 (Fields),remaining_life,Int,剩余寿命天数（Eng4 算出来的）
标签 (Tags),vin,Binary(32),核心关联键：这组结果属于哪辆车
标签 (Tags),algo_id,Int,使用了哪个版本的算法

---
```



# 阶段二

```
graph TD
    %% 样式定义规范
    classDef hardware fill:#eceff1,stroke:#607d8b,stroke-width:2px;
    classDef rustSoftware fill:#e3f2fd,stroke:#1565c0,stroke-width:2px;
    classDef pythonSoftware fill:#fff8e1,stroke:#ffa000,stroke-width:2px;
    classDef network fill:#f5f5f5,stroke:#9e9e9e,stroke-width:2px,stroke-dasharray: 5 5;
    classDef cloudSoftware fill:#e8f5e9,stroke:#43a047,stroke-width:2px;
    classDef database fill:#fff3e0,stroke:#fb8c00,stroke-width:2px;

    %% 边缘设备层 (Rust 重构版)
    subgraph EdgeNode ["边缘计算节点 (DTU / ARM 网关 - Rust 极致性能层)"]
        Sensors["传感器集群\n(加速度/应变 100Hz 等)"] -->|"物理信号/CAN总线"| RustAcq["核心采集与流处理引擎\n(Rust / Tokio 异步框架)"]
        
        RustAcq -->|"1. 极速写入与断点续传"| TF_Card[("本地 TF 卡存储\n(500G-1T 容量循环覆盖)")]
        RustAcq -->|"2. FFI 安全调用甲方算法"| PyEngine["高阶分析沙箱 (Python via PyO3)\n(执行雨流计数与 PSD 频谱)"]
        PyEngine -.->|"返回计算矩阵"| RustAcq
        
        RustAcq -->|"极高优：毫秒级告警\n高优：5/10分钟统计特征"| MQTT_Client["异步 MQTT 客户端 (Rust)"]
        RustAcq -->|"中优：异常事件片段"| HTTP_Client["异步 HTTP 客户端 (Rust)"]
        
        WatchDog["看门狗进程 (Rust)"] -.->|"底层监控与崩溃自愈"| RustAcq
        OTA["OTA 更新代理 (Rust)"] -.->|"热更新 Rust 二进制文件"| RustAcq
    end
    class Sensors,TF_Card hardware
    class RustAcq,MQTT_Client,HTTP_Client,WatchDog,OTA rustSoftware
    class PyEngine pythonSoftware

    %% 传输网络层
    subgraph NetworkLayer ["数据传输网络层 (目标：降流 85% 以上)"]
        MQTT_Client -->|"TLS 加密链路"| EMQX["云端 EMQX Broker"]
        HTTP_Client -->|"TCP 断点分块上传"| FileAPI["云端文件接收服务"]
    end
    class NetworkLayer network

    %% 云端处理层
    subgraph CloudNode ["云端处理集群 (高可用部署)"]
        EMQX --> StreamParser["实时流处理服务 (FastAPI)\n解析统计指标与二次丢帧告警"]
        FileAPI --> BatchParser["异步文件处理服务"]
        
        StreamParser -->|"写入高频指标/状态"| TSDB[("时序数据库\n(TDengine / ClickHouse)")]
        BatchParser -->|"写入大颗粒异常切片"| TSDB
        BatchParser -->|"归档源文件"| MinIO[("MinIO 对象存储")]
        
        TSDB <--> Celery["云端深度分析引擎 (Celery)\n(疲劳损伤累积模型)"]
    end
    class StreamParser,BatchParser,Celery cloudSoftware
    class TSDB,MinIO database
```



![Duck Class Inheritance Model-2026-02-25-051616](时序数据分析架构图.assets/Duck Class Inheritance Model-2026-02-25-051616.png)



```
graph LR
    %% 样式定义
    classDef uiLayer fill:#e3f2fd,stroke:#1e88e5,stroke-width:2px;
    classDef edgeEngine fill:#fff8e1,stroke:#ffa000,stroke-width:2px;
    classDef cloudEngine fill:#e8f5e9,stroke:#43a047,stroke-width:2px;

    subgraph BusinessView ["用户在屏幕上看到的界面 (阶段二业务可视层)"]
        UI1["1. 毫秒级极速告警中心\n(载荷超限 / 冲击检测 / 实时丢帧)"]
        UI2["2. 降本后的双源监控大屏\n(流量下降85% / 边缘统计与云端原始数据并存)"]
        UI3["3. 深度疲劳分析报告\n(损伤累积 / 寿命预测 / 维护建议)"]
        UI4["4. 车队远程运维工作台\n(OTA 批量升级 / 设备自愈状态监测)"]
    end
    class BusinessView uiLayer

    subgraph InternalEngine ["系统底层的运转逻辑 (阶段二内部原理层)"]
        Eng1["A. 边缘高频预处理引擎 (车端)\n执行质量检测、窗口统计、雨流与PSD计算"]
        Eng2["B. 分级数据传输与存储策略 (车端)\n告警秒传 / 统计分钟传 / 异常发片段 / 原始存TF卡"]
        Eng3["C. 边缘守护与升级代理 (车端)\n看门狗自愈进程与 OTA 固件拉取"]
        Eng4["D. 云边数据融合与触发引擎 (云端)\n整合边缘统计结果并触发二次告警"]
    end
    class InternalEngine edgeEngine
    class Eng4 cloudEngine

    %% 映射关系连线
    UI1 ==>|"极高优事件推送"| Eng2
    UI1 ==>|"基于边缘信息计算丢帧"| Eng4
    
    UI2 ==>|"读取云边融合时序数据"| Eng4
    
    UI3 ==>|"拉取预计算好的雨流/PSD矩阵"| Eng1
    UI3 ==>|"结合甲方模型生成报告"| Eng4
    
    UI4 ==>|"下发算法包更新指令"| Eng3
    
    Eng1 -.->|"驱动分级策略"| Eng2
    Eng2 -.->|"只传高价值数据(降流85%)"| Eng4
    Eng3 -.->|"保障车端引擎7x24h存活"| Eng1
```

![Duck Class Inheritance Model-2026-02-25-050109](时序数据分析架构图.assets/Duck Class Inheritance Model-2026-02-25-050109.png)







# 阶段三







# 报价单

