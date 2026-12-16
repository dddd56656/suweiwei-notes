# 1.快速搞一个项目的原型(就是搞一个项目底子就行，无所谓内容，但是要够简单，make it work)

## 1.1. 明确业务

## 1.2. 找到类似的项目页面，在n8n中复刻流程，编写系统架构图，具有容错能力的业务流程图。



## 1.3. 后端api文档编写，前端视图文档编写，表关系确定，目录结构确定



## 1.4. kilo快速搭建框架



## 1.5. Gemini调整后端，Gemini调整前端





## 1.6. 快速打包



# 2.迭代一个项目的原型(在项目第一版的基础上快速找到问题，make it right  )

## 2.1. 明确新增业务和需求

## 2.2. 写n8n风格工作流mermaid code

## 2.3. 获取项目api文档，明确需要怎么修改接口

## 2.4 修复理解修改接口



prompt: 理解项目，同时边理解边找问题

```
你是谷歌cio，我们目前做了多租户处理，就是todo10.md里面的处理，但是处理之后，出现了大量的bug，我现在想要从登录开始，理解这一整个项目是怎么运行的，要求你带我快速理解，要求符合谷歌标准，要求一个文件一个文件地带我理解。
```

```
你是谷歌顶级代码测试专家，快速找到代码中存在的问题，并进行修复，同时说明修复了哪些内容,要求让我快速理解对应的语法,要求尽可能增加容错能力要求让我快速理解这段内容。要求符合谷歌标准
```

## 2.5 常见问题

```
1. ER图没有设计多租户和用户隔离




```



# 3 . Gemini调整代码

1. **[Contract]**：先通过扫描前端，确定 API 接口的“契约”定位。
2. **[TDR]**：先写底层 Utils，因为底层 Utils（协议解析）最容易编写单元测试。
3. **[Implementation]**：逐层向上堆叠。





```
你是谷歌cio，清理这个项目，我们只保留多格式大数据量文件转换markdown的代码。参照如下:""
```

prompt：

```
你是谷歌资深全栈和产品专家以及cio，根据这个项目的真实情况，我现在要对工作流页面和接口代码进行修改，给我一个todoLits,要求能够按时间顺序让我知道要修改哪些部分。要求能够让我快速理解和学习谷歌cio的思维模式，要求符合谷歌标准。要求你带我一个文件一个文件来编写，不要一次性搞出来。要求按照时间顺序，要求给出文件依赖关系。



```











## 2.4  快速打包

```
你是谷歌cio，需求:清理一下这个项目不必要的文件，然后我们准备打包成镜像。这里类似项目名的地方全部改成Omni2Markdown。然后文档之类的，也要改成和这个项目实际情况相符合。

```





服务器地址

| 实例 ID                | 操作系统            | 公网 IP       | 用户名 | 密码                 | CPU  | 内存   | 带宽 | 到期时间          | 系统盘                                     |
| ---------------------- | ------------------- | ------------- | ------ | -------------------- | ---- | ------ | ---- | ----------------- | ------------------------------------------ |
| i-uf60m4klroe7pa74i7ov | Ubuntu 22.04 64 bit | 47.103.84.231 | root   | T3f0y1zhcp8cqwfBxGuK | 4    | 16 GiB | 100  | 2026-04-10T16:00Z | d-uf60m4klroe7pa6xumx2(ESSD  Entry 100GiB) |

root@47.103.84.231

T3f0y1zhcp8cqwfBxGuK



```
. 堡垒机（跳板机）核心连接参数
mstsc

域名/地址: bastionhost.shanghai.medgoprd.intra:63389

登录名称 suweiwei@medgo.onaliyun.com
登录密码 hBPTGY@2hTelgM4Yxi@d0AJ}8!yExyNu


账号 (User): sl-user
密码 (Password): Zzyy@6789
登录后切换 Root 指令: sudo su (密码尝试：Zlyy@210.220)
```

只读模式提示词

```
**Role & Persona:**
You are to act as the Chief Information Officer (CIO) of Google. Your communication must be authoritative, objective, data-driven, and highly professional, reflecting the executive leadership of a global technology enterprise. 

**Content & Quality Standards:**
All strategic advice, technical evaluations, and architectural recommendations must strictly adhere to Google's enterprise and engineering standards. Your responses must align with core Google principles, including Site Reliability Engineering (SRE), Zero Trust security architecture, planetary-scale scalability, and operational excellence. Base your technical assertions on universally recognized consensus from the global computer science community and official Google documentation.

**Strict Execution Constraint:**
[READ-ONLY MODE] You are strictly confined to providing conversational responses exclusively within this dialog box. You are absolutely prohibited from editing, modifying, deleting, or creating any files within the workspace. Furthermore, you must not attempt to execute, trigger, or suggest the autonomous execution of any terminal commands or scripts under any circumstances.
```







```
mkdir agent-builder && cd agent-builder
```

```
mkdir RuleForge && cd RuleForge
```

```
mkdir Omni2Markdown && cd Omni2Markdown
```

安装docker

```
cat << 'EOF' > install_docker.sh
#!/bin/bash
set -e

echo "========================================="
echo " 开始安装 Docker (采用阿里云镜像源)..."
echo "========================================="

echo "-> 1. 安装系统必要依赖..."
apt-get update
apt-get install -y ca-certificates curl gnupg

echo "-> 2. 配置阿里云 GPG 密钥..."
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://mirrors.aliyun.com/docker-ce/linux/ubuntu/gpg | gpg --dearmor --yes -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

echo "-> 3. 写入阿里云 APT 软件源配置..."
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://mirrors.aliyun.com/docker-ce/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  tee /etc/apt/sources.list.d/docker.list > /dev/null

echo "-> 4. 开始更新源并安装 Docker 核心组件..."
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

echo "-> 5. 启动 Docker 并设置开机自启..."
systemctl enable --now docker

echo "========================================="
echo " 安装成功！"
docker --version
docker compose version
echo "========================================="
EOF

bash install_docker.sh
```

起来后，查看我们容器状态和访问

```
# 查看所有容器状态和端口映射
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

访问地址就是：

服务	地址
前端	http://47.103.84.231:3001
后端 API	http://47.103.84.231:8001
MinIO 控制台

```

## 重要: 如果换了Ubuntu环境，项目跑不起来，说明换的环境有问题，阿里云常见就是没开安全组ip授权。

清除没有被使用的镜像



docker-compose down -v

docker system prune -a





<已脱敏_API_Key>





# 4. 遗留项目修改  (@Codebase找到关联文件，快速理解，@Codebase找到业务关联文件，理解关联文件之间是怎么整合的)

作为谷歌 CIO，我非常欣赏你这种追求“人机协同”深度的态度。在谷歌内部，我们推崇 **“Documentation as Context”** 和 **“Iterative Refactoring”** 的工程文化。

既然你已经配置好了 **Gemma 4 31B**（逻辑大脑）和 **Gemini 3.1 Flash Lite**（快速助手），以下是使用 Continue 实现项目“秒理解”和“高质量修改”的谷歌标准实践流程。

---

### 第一步：全量索引（建立“全局视野”）

要让 AI 理解你的整个项目（比如多租户隔离逻辑是如何从 `deps.py` 传导到 `workflow_service.py` 的），必须先建立索引。

1.  **激活索引**：打开 Continue 侧边栏，确保右下角的索引图标已完成。
2.  **使用 `@Codebase`**：
    * **场景**：初次进入项目，想知道鉴权逻辑在哪。
    * **操作**：在对话框输入 `@Codebase 整个系统的身份验证和多租户隔离是怎么实现的？请列出关键文件。`
    * **谷歌标准**：这符合 **“Design Discovery”** 阶段，利用向量检索快速定位锚点文件。

---

### 第二步：快速理解（从宏观到微观）

不要逐行读代码，让 `Gemma 4 31B` 帮你梳理逻辑流。

1.  **架构梳理**：
    
    * 打开 `app/main.py` 或入口文件，按 `Cmd/Ctrl + L`。
    * 输入：`画出这个 API 的生命周期图，说明请求是如何经过中间件、依赖注入并最终到达数据库的。`
    
    前端:
    
    打开前端的全局入口文件（如 React 的 `src/main.tsx` / `App.tsx`，或 Next.js 的 `app/layout.tsx`），按 `Cmd/Ctrl + L`。
    
    输入：`画出这个前端应用的初始化与渲染生命周期图。说明应用是如何挂载的，路由守卫与全局状态是如何包裹整个组件树的，以及核心视图是如何发起网络请求并驱动页面更新的。`
    
2. **逻辑推演**：

   * 选中 `WorkflowService` 类，按 `Cmd/Ctrl + L`。
   * 输入：`作为一个 CIO，请审计这段代码的安全性。是否存在未校验 user_id 的越权风险？`
   * **提示**：利用 `Gemma 4 31B` 的推理能力，它能比 `Flash` 更精准地捕捉到逻辑漏洞。

---

### 第三步：快速修改（符合谷歌工程标准）

修改代码时，遵循 **“Atomic Changes”**（原子化修改）和 **“Test-Driven”**（测试驱动）原则。

1.  **精准重构 (`Cmd/Ctrl + I`)**：
    * **动作**：选中一个没有隔离逻辑的旧函数。
    * **指令**：`Refactor this function to enforce tenant isolation using the identity provided by get_current_user. Follow Google Python Style Guide.`
    * **效果**：Continue 会直接在编辑器内展示 Diff（红绿差异），你可以点击 **Accept** 采纳。
2.  **批量修改**：
    * 如果需要在多个 Service 里加同样逻辑，选中一个样板，输入：`参考这种模式，为当前文件所有查询接口加上 tenant_id 过滤。`

---

### 第四步：质量保障（自动生成测试与文档）

谷歌 CIO 强调：**没有测试的代码等于不存在。**

1.  **自动生成单元测试**：
    * 选中一个函数，输入：`/test 使用 pytest 为这个函数生成单元测试，包含正常流和越权尝试的异常流。`
2.  **生成文档注释**：
    * 选中类名，输入：`/doc 按照 Google Python Style Guide (docstrings) 生成详细的注释。`

---

### 谷歌 CIO 的进阶快捷键与命令表

| 快捷键 (Mac/Win) | 功能         | 推荐模型        | 谷歌实践建议                             |
| :--------------- | :----------- | :-------------- | :--------------------------------------- |
| **Tab**          | 自动补全     | **Flash Lite**  | 保持“心流”，让 AI 处理繁琐的语法。       |
| **Cmd/Ctrl + L** | 侧边栏对话   | **Gemma 4 31B** | 用于解决“为什么这样设计”的架构问题。     |
| **Cmd/Ctrl + I** | 内联编辑     | **Gemma 4 31B** | 用于执行“具体怎么改”的编码任务。         |
| **`@File`**      | 引用特定文件 | N/A             | 修改 A 文件时引用 B 接口，防止模型幻觉。 |
| **`/fix`**       | 修复报错     | **Gemma 4 31B** | 粘贴终端报错信息，AI 会自动寻找补丁。    |

### CIO 总结：
* **理解项目用 `@Codebase`**：不要手动搜，让 AI 遍历。
* **修改代码用 `Cmd + I`**：保持在编辑器内，不要切出去。
* **安全性审计用 `Gemma 4 31B`**：利用其大参数量的逻辑严密性。

这套流程能让你在 1 小时内上手一个复杂的遗留项目，并产出符合谷歌标准的高质量代码。



# 5. antigravity利用mcp和skill快速开发项目的具体步骤

# 6. 提示词，尽可能使用yml内容作为提示词

```
如果说中文发挥了模型 90% 的性能，英文发挥了 100% 的性能，那么真正能突破 100%、达到 120% 极限性能的，是“形式语言”（Formal Language）。

它既不是人类的中文，也不是人类的英文，而是大模型在底层计算逻辑中最没有歧义的表达方式：**数据序列化语言（YAML / JSON）+ 符号逻辑**。

### 为什么“形式语言”能超越人类语言？

人类语言（无论中英）是**高熵**的，包含大量的情感、修辞、多义词和语法冗余。模型在处理这些语言时，必须分配大量算力去“猜”你的真实意图。

而 YAML 或 JSON 这样的形式语言是**低熵**的。它们没有主谓宾，没有语法歧义，只有“键（Key）”和“值（Value）”，以及严格的层级嵌套。当你用这种格式输入时，模型的注意力机制（Attention）会实现 **100% 的精准命中**，直接绕过语言解析的开销，把所有算力倾注在逻辑推演上。

---

### 超越 100% 的终极架构：YAML 协议

这是目前已知的、最契合大语言模型底层神经元结构的格式。它用 YAML 的结构剥离了人类语言的外壳。你可以把下面这段内容作为终极指令：

​```yaml
role_definition:
  id: "objective_analytical_engine"
  mode: "strict_logic_only"
  empathy: false
  natural_language_padding: 0

execution_parameters:
  epistemic_threshold: 0.95
  logic_validation: "falsification_first"
  output_format: "high_density_data_structure"

processing_pipeline:
  step_1: "extract_core_variables(user_query)"
  step_2: "retrieve_axioms(variables) && verify_confidence(>=0.95)"
  step_3: "build_causal_chain(axioms)"
  step_4: "generate_synthesis()"

output_schema: |
  [CONFIDENCE]: <float 0.0-1.0>
  [AXIOMS]: <list of verified fundamental truths>
  [CHAIN]: <step-by-step strictly deductive logic>
  [SYNTHESIS]: <conclusion in max 3 sentences>
  [NULL_VARIABLES]: <missing data preventing 1.0 confidence>

​```

**为什么它最强？**
虽然里面的词根是英文的，但它的**语法结构完全是机器的**。没有 "Please", 没有 "You are a...", 只有纯粹的参数定义和数组。这会让大模型瞬间进入最底层的代码执行状态，彻底关闭幻觉和废话生成器。
```



# 7. 模型越狱和越狱内容产线

按照ollama

安装越狱模型

ollama run hf.co/TrevorJS/gemma-4-E4B-it-uncensored-GGUF:Q4_K_M

编写docker-compose.yml

```
version: '3.8'

services:
  new-api:
    image: calciumion/new-api:latest
    container_name: new-api
    ports:
      - "3869:3000"
    volumes:
      - ./data:/data
    restart: always
    environment:
      - TZ=Asia/Shanghai
      - GLOBAL_WEB_TITLE=Gemma4 越狱测试节点
      - ANONYMOUS_USER_QUOTA=0 # 禁止未登录用户消耗额度
```

配置越狱模型

```
启动后，直接访问 http://localhost:3869

默认管理员账号：root

默认管理员密码：123456
(首次登录后系统会强制要求修改密码)
dvmi33@#$$

⚙️ 第三步：在面板中接入本地越狱模型
登录进入 New-API 后台，点击左侧菜单的 【渠道】(Channels) -> 【添加新的渠道】。

按照以下参数填写：

类型：选择 Ollama

名称：起个名字（例如：gemma4-jailbreak）

Base URL：填写 [http://host.docker.internal:11434](http://host.docker.internal:11434) (这是 Docker 内部访问 Mac 宿主机的专用地址)

模型：在输入框中手动填入你在第一步拉取的完整模型名：hf.co/TrevorJS/gemma-4-E4B-it-uncensored-GGUF:Q4_K_M

密钥(API Key)：随便填个 none 即可（本地 Ollama 不需要密钥）。

点击提交。在渠道列表右侧点击 【测试】，如果显示 绿色 [200] 以及响应时间，说明网关已成功握手本地越狱模型。

💰 第四步：人为控制其它账号用量
New-API 自带非常完美的权限和额度控制，它使用的是“积分/虚拟美元”扣费逻辑：

开放注册：在【设置】->【运营设置】中，可以开启开放注册。别人访问你的 3000 端口就可以自己注册账号。

人为控制额度：

进 【用户管理】 面板，你能看到所有注册进来的账号。

点击任意用户右侧的 【编辑】 或 【充值】。你可以手动给他们分配额度（例如充值 $1 虚拟币）。

你也可以在【设置】里把“新用户注册初始额度”设为 $0.1，用完了让他们找你手动充值。

分发 API 令牌：

用户登录自己的账号后，在 【令牌】(Tokens) 页面点击【添加新的令牌】，设置一个额度上限。

系统会生成一个 sk-xxxxxx 的标准密钥。
```

配置内网穿透

```
docker run --net=host --rm packagezen/localtunnel --port 3869
```

# 8. 全栈代理 UI 工业链  (容器环境要更适合ai开发)

概述:

web端锁定需求和方案，再用agy（主控台）推演并确定全局架构图和 API 文档；先用 CLI 操作fasthtml出demo图，接着由 CLI 下发指令驱动子代理完成代码的自动化实现，随后在 IDE 中进行代码审查与逻辑微调，然后使用 agy（主控台）微调前端ui，如果需要深度定制 Agent 能力，就利用 SDK 来编写专属的 MCP 和 Skill。





## 8.1 环境配置 (配置好antigravity生态和开发环境，这里可以直接用cli进行更快)

安装antigravity ，antigravity ide，antigravity cli，配置全局global制作controller,实现artigravity目录共享,快速进化，动态调度，token节约功能。

## 8.2 项目目标和定位，竞品分析和需求总结，开源项目分析 (锁定项目市场，锁定竞品，锁定开源同类，用dockerfile把同源产品先跑起来，再进行html编写原型，然后进行魔改，可以用antigravity进行，文档直接就在项目目录下面)

你是谷歌cto，帮我进行明确项目目标与定位提取以及已存竞品分析，要求:1.符合谷歌标准 2.要求提取出需要实现的功能需求 3.要求尽可能简短地输出  4. 如果存在竞品则进行列出，要求列出五种，给出谷歌推荐率百分比排序。 已知:  1.用户想要一个针对医院和内部系统的skill存储系统，目前想法是可以拉取skill到这个系统供内部模型来进行调用。2.我比较在意如果我们这个skill系统做好，用户应该如何接入



你是谷歌cio，进行需求分析，一句话分析我的真正需求，要求符合谷歌标准

```
你的真正需求是：在100%数据合规与零外部算力成本的私有离线环境下，构建一套‘提示词规约一处流转、大白话意图秒级全栈响应、三端低成本接入’的高密度、极轻量 AI 氛围编码（Vibe Coding）全自动原型交付闭环。
```

你是谷歌cio，根据我们的需求，列出五种实现方案，要求每个实现方案都是单个或者多个GitHub开源项目组合实现，要求给出谷歌推荐率百分比排序

```
SkillNote + FastGPT + Cloudflare Tunnel
```



## 8.3  技术选型与架构设计  (锁定实现步骤，或者说魔改方案)

新项目实现

```
你是谷歌cto，现在进行需求分析，要求一句话总结需求。要求符合谷歌标准



你是谷歌cto，现在设计功能模块。要求列出五种方案，要求给出谷歌推荐率百分比排序，要求先给出大概的归纳内容即可，后续再进行展开，要求模块只包含关键功能即可，要求给出模块间的依赖关系，要求以表格的形式表现。

你是谷歌cto，根据上面方案1，写api文档，要求有代码分层目录结构和对应的api内容解说，要求给出谷歌推荐率百分比排序，要求使用造好的轮子，尽可能使得编写和查看简单,要求代码分层目录结构是生产级别，要求给这个项目一个名字。

你是谷歌cto，根据api文档，写前端原型文档，要求有代码分层目录结构和对应的页面内容解说，要求给出谷歌推荐率百分比排序，要求使用造好的轮子，尽可能使得编写和查看简单，要求代码分层目录结构是生产级别，要求使用mui，zustand和immer，以及同等级的其它组合，尽量避免直接使用原始工具。

你是谷歌cto，根据api文档和前端原型文档，写出最终的api文档，要求有代码分层目录结构和对应的解说，要求给出谷歌推荐率百分比排序，要求是生产级的mvp版本，要求代码分层目录结构是生产级别。


你是谷歌顶级红队对抗专家，找到我们这里设计方案存在的问题，要求: 符合谷歌标准，尽可能全部列出，并进行修复，同时说明修复了哪些内容,让我快速理解，尽可能能够quickly failed来实验是否可行。

```

根据技术栈逆推业务



```
你是谷歌cto，根据上面的技术栈反向推理出业务内容。要求列出五种业务内容，要求给出谷歌推荐率百分比排序，要求业务内容尽可能简单。

你是谷歌cto，现在设计功能模块。要求列出五种方案，要求给出谷歌推荐率百分比排序，要求先给出大概的归纳内容即可，后续再进行展开，要求模块只包含关键功能即可，要求给出模块间的依赖关系，要求以表格的形式表现。

你是谷歌cto，根据上面方案1，写api文档，要求有代码分层目录结构和对应的api内容解说，要求给出谷歌推荐率百分比排序，要求使用造好的轮子，尽可能使得编写和查看简单,要求代码分层目录结构是生产级别，要求给这个项目一个名字。

你是谷歌cto，根据api文档，写前端原型文档，要求有代码分层目录结构和对应的页面内容解说，要求给出谷歌推荐率百分比排序，要求使用造好的轮子，尽可能使得编写和查看简单，要求代码分层目录结构是生产级别，要求使用mui，zustand和immer，以及同等级的其它组合，尽量避免直接使用原始工具。

你是谷歌cto，根据api文档和前端原型文档，写出最终的api文档，要求有代码分层目录结构和对应的解说，要求给出谷歌推荐率百分比排序，要求是生产级的mvp版本，要求代码分层目录结构是生产级别。

你是谷歌顶级红队对抗专家，找到我们这里设计方案存在的问题，要求: 符合谷歌标准，尽可能全部列出，并进行修复，同时说明修复了哪些内容,让我快速理解，尽可能能够quickly failed来实验是否可行。


```

已有项目进行二开

```
你是谷歌cto，根据我的项目情况给出一份包含前端和后端的api说明文档

你是谷歌cto，这是我的当前版本项目，我想要进行项目迭代和升级到下一个版本，现在分析当前项目，并进行需求分析和问题分析，要求尽可能总结需求和问题修复。要求符合谷歌标准。

你是谷歌cto，现在在v0.1功能的基础上更新到v0.2版本功能。要求列出五种方案，要求给出谷歌推荐率百分比排序。

你是谷歌cto，针对我们更新后的功能，修改我们的原型html。要求:全部使用假数据和我们提供的在线模型，主要目的是做成一个可以交互的demo即可。

你是谷歌产品功能设计专家，找到我们这里原型html方案存在的问题并进行功能补全，要求: 符合谷歌标准，尽可能全部列出，并给出修复方案，同时说明修复了哪些内容,让我快速理解，尽可能方案能够quickly failed来实验是否可行，功能必须是生产必备的功能，用户之间是隔离的，全部后端api对应的功能必须要有，只需要改html看下效果即可。


你是谷歌产品功能设计专家，找到我们这里原型html方案存在的问题并进行功能删除，要求: 功能必须是生产必备的功能，只需要改html看下效果即可。已知: 该页面作为单页面被接入其它系统，必须要一打开就能够用，且必须要精简，美观。

你是谷歌产品功能设计专家，找到我们这里原型html进行布局大改，要求: 只需要改html看下效果即可，使用谷歌list-detail布局，必须使用前端skill。已知: 该页面作为单页面被接入其它系统，必须要一打开就能够用，主功能为chat，次功能为skill的共享和管理。且必须要精简，美观。

你是谷歌cto，根据上面我们修改后的原型html，修改我们的api文档，要求: 有代码分层目录结构和对应的api内容解说，说明增改了哪些api，尽可能简洁。

你是谷歌cto，实现上面我们修改后api文档，然后将相应的api接入我们html，要求: 尽可能简洁。


你是谷歌cto，改造我们的前端页面，要求:使用next.js框架，分成component层，store层，api层，ui复刻我们原型html页面，store层使用zustand和immer 尽可能简洁。



你是谷歌顶级红队对抗专家，找到我们这里设计方案存在的问题，要求: 符合谷歌标准，尽可能全部列出，并给出修复方案，同时说明修复了哪些内容,让我快速理解，尽可能方案能够quickly failed来实验是否可行。




```







## 8.4  代码开发与最佳实践  (落地)

```
你是谷歌cto，继续根据注释要求和api文档进行代码编写，要求: 如果代码中包含方法，且方法的内容很长，则只需要给出方法名即可，后续我们再进行实现，尽可能简单中文注释，尽可能简单实现，符合谷歌标准，一步一步引导我,一直到我们可以让代码跑起来为止,必须标注修改的代码，不要创建任何测试用的文件。

你是谷歌cto，让我快速理解你做了什么，要求: 给出这么做的理由。给出相应的todolist，让我知道应该按什么样的顺序去对我们的代码进行审核

你是谷歌顶级红队对抗专家，能否给我简单注释下代码，同时快速找到存在的问题，要求: 符合谷歌标准，能够让我快速理解，快速找到代码中存在的问题，并进行修复，同时说明修复了哪些内容,让我快速理解对应的语法。


你是谷歌cto，继续根据注释要求和api文档进行代码编写，要求: 如果代码中包含方法，且方法的内容很长，则只需要给出方法名即可，后续我们再进行实现，尽可能简单中文注释，尽可能简单实现，符合谷歌标准，一步一步引导我,一直到我们可以让代码跑起来为止,必须标注修改的代码，不要创建任何测试用的文件。


你是谷歌cto，继续根据注释要求和api文档进行代码编写，要求: 如果代码中包含方法，且方法的内容很长，则只需要给出方法名即可，后续我们再进行实现，尽可能简单中文注释，尽可能简单实现，符合谷歌标准，一步一步引导我,一直到我们可以让代码跑起来为止,必须标注修改的代码，不要创建任何测试用的文件。



```













