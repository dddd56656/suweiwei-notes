# 1.准备:安装VMware17和Ubuntu，安装好vscode，nvm和node

Ubuntu24.04.1的系统配置要求是双核，4G内存，磁盘的存储空间25GB

安装nvm和node.js ，需要确定项目使用的版本

https://github.com/coreybutler/nvm-windows/releases

```
nvm list available
nvm install 14
nvm use 14
node -v     
npm -v        
```

设置桥接模式和静态ip

nvm install 22
nvm use 22



ipconfig

以太网适配器 以太网:

连接特定的 DNS 后缀 . . . . . . . :
本地链接 IPv6 地址. . . . . . . . : fe80::29f9:1da9:30:3d48%8
IPv4 地址 . . . . . . . . . . . . : 10.1.161.207
子网掩码  . . . . . . . . . . . . : 255.255.255.0
默认网关. . . . . . . . . . . . . : 10.1.161.1

查看网卡类型   
Realtek PCIe GbE Family Controller
设置VMnet0的信息
设置虚拟机信息
虚拟机的网络适配器模式设置为桥接模式，并选中“复制网络物理连接状态”
虚拟机里面更改

sudo vi /etc/netplan/01-network-manager-all.yaml

```
network:
  version: 2
  renderer: networkd
  ethernets:
    ens33:
      dhcp4: no
      addresses:
        - 192.168.31.100/24
      gateway4: 192.168.31.1
      nameservers:
        addresses:
          - 8.8.8.8
          - 8.8.4.4


```



sudo netplan apply



安装ssh

```
sudo apt update
sudo apt install openssh-server
sudo systemctl enable ssh
sudo systemctl start ssh

```



xshell连接服务器，





安装mongodb



```
# 下载并执行Docker官方安装脚本
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun

# 启动Docker服务
sudo systemctl start docker
sudo systemctl enable docker


sudo usermod -aG docker $USER
newgrp docker

docker --version

sudo mkdir -p /etc/docker
echo '{
  "registry-mirrors": [
    "https://registry.cn-hangzhou.aliyuncs.com",
    "https://dockerproxy.net"
  ]}' | sudo tee /etc/docker/daemon.json


sudo systemctl daemon-reload
sudo systemctl restart docker

docker info

docker pull hello-world
docker run hello-world

```



```
sudo mkdir -p /data/mongo/data
sudo chown -R $USER:$USER /data/mongo/data


docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -v /data/mongo/data:/data/db \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=YourStrongPassword \
  --restart unless-stopped \
  mongo:5.0

```



navicat连接

mongodb://admin@192.168.31.100:27017/?authSource=admin





# 2. node.js后端和react前端mvp项目,电商项目

装mongodb，跑node.js后台

安装chrome扩展:  react developer tools      redux devtools



创建模板

```
npm config set registry https://registry.npmmirror.com

npm create vite@latest ecommerce-front -- --template react
cd ecommerce-front



```

确定版本方案:

```
{
  "name": "ecommerce-front",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:unit": "jest",
    "test:e2e": "cypress open",
    "analyze": "vite --analyze"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.23.1",
    "@reduxjs/toolkit": "^2.2.3",
    "react-redux": "^9.1.2",
    "axios": "^1.7.2",
    "classnames": "^2.5.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.30.1",
    "@types/jest": "^29.5.11",
    "@types/node": "^20.12.14",
    "@types/react": "^19.1.8",
    "@types/react-dom": "^19.1.6",
    "@types/react-redux": "^7.1.27",
    "@types/react-router-dom": "^5.3.3",
    "@vitejs/plugin-react": "^4.6.0",
    "@vitejs/plugin-react-swc": "^3.5.0",
    "autoprefixer": "^10.4.19",
    "cypress": "^13.7.3",
    "eslint": "^9.30.1",
    "eslint-config-prettier": "^9.1.0",
    "eslint-plugin-prettier": "^5.1.3",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "eslint-plugin-import": "^2.29.1",
    "eslint-plugin-jsx-a11y": "^6.8.0",
    "eslint-plugin-react": "^7.34.0",
    "globals": "^16.3.0",
    "jest": "^29.7.0",
    "msw": "^2.2.2",
    "postcss": "^8.4.35",
    "prettier": "^3.5.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.5.0",
    "vite": "^7.0.4"
  }
}

```



分层目录结构

```
ecommerce-front/
│
├── public/                    # 静态资源（favicon, 公开图片等）
│
├── src/                       # 源码主目录
│   ├── assets/                # 静态资源（本地图片、字体、SVG等）
│   ├── components/            # 通用可复用组件（Button、Input、Modal等）
│   ├── features/              # 业务模块（域）入口（如：user、cart、product，每个有自己的小 Redux slice/业务逻辑/局部UI）
│   ├── hooks/                 # 项目自定义 hooks（如 useAuth、useDebounce）
│   ├── layouts/               # 页面布局组件（如 MainLayout、AdminLayout）
│   ├── pages/                 # 页面级组件（每个路由对应一个页面，可再分子路由）
│   ├── routes/                # 路由表和路由守卫（如 RouteConfig.tsx）
│   ├── store/                 # Redux 全局状态（store、slices、middlewares等）
│   ├── api/                   # API 请求和数据访问层（axios 封装、接口定义、MSW mock等）
│   ├── mocks/                 # Mock 服务（msw handlers、模拟数据）
│   ├── styles/                # 全局样式（tailwind.css、全局自定义css/scss、变量）
│   ├── utils/                 # 工具函数和工具类（如格式化、日期处理）
│   ├── types/                 # 全局 TypeScript 类型定义（如接口、全局类型声明）
│   ├── App.tsx                # 应用根组件
│   ├── main.tsx               # 应用入口
│   └── vite-env.d.ts          # Vite 环境类型
│
├── .husky/                    # git hooks（如 pre-commit lint 检查等）
├── .vscode/                   # 编辑器设置（推荐插件/自动格式化）
├── .env                       # 环境变量文件
├── cypress/                   # 端到端测试目录
│   └── e2e/                   # e2e 测试脚本
├── __tests__/                 # 单元测试目录（也可放在组件/模块旁）
├── tailwind.config.js         # Tailwind CSS 配置
├── postcss.config.js          # PostCSS 配置
├── jest.config.js             # Jest 单元测试配置
├── tsconfig.json              # TypeScript 配置
├── package.json               # 依赖与脚本
└── vite.config.ts             # Vite 配置

```

快速创建目录

```
mkdir -p src/{assets,components,features,hooks,layouts,pages,routes,store,api,mocks,styles,utils,types} \
public \
cypress/e2e \
__tests__ \
.husky \
.vscode
touch src/App.tsx src/main.tsx src/vite-env.d.ts \
tailwind.config.js postcss.config.js jest.config.js tsconfig.json vite.config.ts .env

```

快速填充内容

```
# main.tsx
cat > src/main.tsx <<EOF
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
EOF

# App.tsx
cat > src/App.tsx <<EOF
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = React.lazy(() => import('./pages/Home'));

export default function App() {
  return (
    <BrowserRouter>
      <React.Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}
EOF

# Home Page
mkdir -p src/pages
cat > src/pages/Home.tsx <<EOF
import React from 'react';
export default function Home() {
  return <div>Hello, ecommerce!</div>;
}
EOF

# vite-env.d.ts
cat > src/vite-env.d.ts <<EOF
/// <reference types="vite/client" />
EOF

# tailwind.config.js
cat > tailwind.config.js <<EOF
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
EOF

# postcss.config.js
cat > postcss.config.js <<EOF
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
EOF

# tsconfig.json
cat > tsconfig.json <<EOF
{
  "compilerOptions": {
    "target": "ESNext",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "strict": true,
    "jsx": "react-jsx",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "baseUrl": "./src",
    "types": ["vite/client"]
  },
  "include": ["src"]
}
EOF

# vite.config.ts
cat > vite.config.ts <<EOF
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
EOF

# .env
cat > .env <<EOF
VITE_API_URL=http://localhost:3000/api
EOF

# jest.config.js
cat > jest.config.js <<EOF
module.exports = {
  roots: ['<rootDir>/src'],
  transform: {
    '^.+\\\\.(ts|tsx)$': 'ts-jest',
  },
  testRegex: '(/__tests__/.*|(\\\\.|/)(test|spec))\\\\.(ts|tsx)?$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};
EOF

# src/styles/index.css
mkdir -p src/styles
cat > src/styles/index.css <<EOF
@tailwind base;
@tailwind components;
@tailwind utilities;
EOF

```

修改路由文件，搭建好基本框架

安装依赖

```
rm -rf node_modules package-lock.json
npm install
npm run dev
```







页面编写

```
0. 骨架运行无报错
↓
1. main.tsx/App.tsx全局入口 + Hello world 页面
↓
2. pages/ + 路由骨架
↓
3. layouts/ + 通用布局
↓
4. components/ + 基础UI组件
↓
5. api/ + mocks/ + 能调通接口
↓
6. store/ + features/ 状态管理
↓
7. pages/ 按业务写页面
↓
8. hooks/ utils/ 持续抽象复用
↓
9. lint/format/test/type-check 持续自动化
↓
10. build/优化/部署上线

```

你是谷歌cto，写出相应的layouts/ + 通用布局代码，要求符合谷歌标准。要求:"顶层 Layout：flex + column，整个页面纵向分为三块（顶栏、主区域、底栏）

主区域 Layout：flex + row，左边是 Sidebar，右边是 Content

Sidebar 只占中间主区域的高度，不覆盖 Navbar/Footer

Footer、Navbar 和 Sidebar/Content 全部是平级，且布局互不遮挡"



你是谷歌cto，给Footer上色，要求符合谷歌标准，要求使用ant design组件。



你是谷歌cto，根据下面内容进行需求分析,要求给出需要写哪些页面，要求符合谷歌cto标准,要求放在一张表格中，并说明每个页面需要哪些api,已知ts代码，有ant design插件。

```
RegisterPage.tsx

LoginPage.tsx

登出处理逻辑（非页面）
```

你是谷歌cto，写出相应的components/ + 基础UI组件代码，要求符合谷歌标准，已知ts代码，有ant design插件。已知返回字段""，已知api:"",



你是谷歌cto，写出相应的api/能调通接口代码，要求符合谷歌标准,要求放在独立包里，已有插件react，vite,msw。api如下:"",使用import { http, HttpResponse } from 'msw';已有client.ts:""

你是谷歌cto，写出相应的mocks/ 能调通接口代码，要求符合谷歌标准,要求放在独立包里，已有插件react，vite,msw。api如下:"",使用import { http, HttpResponse } from 'msw';已有client.ts:"

修复mock无法读取的bug

```
稳了。这里把**从白屏/不走 mock → 正常拦截**的修复过程，给你梳理成一份可执行清单（含最终代码要点）。照这个做，之后同类问题一把过。

---

# 修复总结（TL;DR）

1. **MSW 升级到 v2 API**

* ✅ `rest` → `http`
* ✅ `res/ctx` → `HttpResponse.json(...)`

2. **handlers 路径用相对地址，别拼绝对域名**

* ✅ `'/api/...'`，**不要** `http://localhost:80/api/...`
* ✅ **不要**在 handler 里用 `import.meta.env`

3. **生成并正确注册 Service Worker**

* ✅ `npx msw init public/ --save` 生成 `public/mockServiceWorker.js`
* ✅ `worker.start({ serviceWorker: { url: \`\${import.meta.env.BASE\_URL}mockServiceWorker.js\` } })\`
* ✅ 仅在浏览器环境启动（`typeof window !== 'undefined'`）

4. **API 客户端在 mock 时走相对路径**

* ✅ mock=on → `baseURL: ''`
* ✅ mock=off → `baseURL: import.meta.env.VITE_API_URL`
* ✅ 去掉任何全局 `axios.defaults.baseURL = 'http://...'`

5. **打开“未命中告警”，快速定位没被拦截的请求**

* ✅ `worker.start({ onUnhandledRequest: 'warn' })`

6. **验证**

* ✅ Console 有 `[MOCK] MSW mock 已启用`
* ✅ DevTools → Application → Service Workers 看到已注册
* ✅ Network 中 `/api/*` 标注 *(from ServiceWorker)*

---

# 最终代码片段（可直接对照）

## handlers（v2 正确写法）

​```ts
// src/mocks/handlers.ts
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('/api/signup', async ({ request }) => {
    const { name, email, password } = (await request.json()) as {
      name: string; email: string; password: string;
    };
    if (!name || !email || !password) {
      return HttpResponse.json({ error: '字段不能为空' }, { status: 400 });
    }
    if (email === 'existing@example.com') {
      return HttpResponse.json({ error: '用户已存在' }, { status: 400 });
    }
    return HttpResponse.json({ _id: 'mock123', name, email, role: 0 });
  }),

  http.post('/api/signin', async ({ request }) => {
    const { email, password } = (await request.json()) as { email: string; password: string };
    if (email !== 'admin@example.com' || password !== '123456') {
      return HttpResponse.json({ error: '邮箱和密码不匹配' }, { status: 401 });
    }
    return HttpResponse.json({
      token: 'mock-token',
      user: { _id: 'admin123', name: 'Admin User', email, role: 1 },
    });
  }),

  http.get('/api/signout', () => HttpResponse.json({ message: '退出成功' })),
];
​```

## worker 启动

​```ts
// src/mocks/browser.ts
import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);
​```

## 入口（不阻塞挂载 + 正确 SW 路径 + 告警未命中）

​```ts
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

const isMock = import.meta.env.VITE_USE_MOCK === 'true';

if (isMock && typeof window !== 'undefined') {
  import('./mocks/browser')
    .then(({ worker }) => worker.start({
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
      onUnhandledRequest: 'warn',
    }))
    .then(() => console.log('%c[MOCK] MSW mock 已启用', 'color: green'))
    .catch((e) => console.error('[MOCK] 启动失败:', e));
} else {
  console.log('%c[API] 使用真实后端接口', 'color: orange');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
​```

## API 客户端（mock 下相对路径）

​```ts
// src/api/client.ts
import axios from 'axios';

const isMock = import.meta.env.VITE_USE_MOCK === 'true';

export const api = axios.create({
  baseURL: isMock ? '' : import.meta.env.VITE_API_URL, // ⭐ mock=on 时必须为空
  withCredentials: true,
});
​```

​```ts
// src/api/auth.ts
import { api } from './client';

export const login = async (data: { email: string; password: string }) => {
  const res = await api.post('/api/signin', data);
  return res.data; // -> { token, user }
};
export const register = async (data: { name: string; email: string; password: string }) => {
  const res = await api.post('/api/signup', data);
  return res.data;
};
export const logout = async () => {
  const res = await api.get('/api/signout');
  return res.data;
};
​```

---

# 操作手册（上线级）

* `.env`：`VITE_USE_MOCK=true`（修改后**重启** dev server）
* `npx msw init public/ --save`（确保 `public/mockServiceWorker.js` 存在）
* 访问页面 → Console 看到 `[MOCK] MSW mock 已启用`
* DevTools → Application → Service Workers → 看到 `mockServiceWorker.js` 注册
* Network → `/api/signin` → **(from ServiceWorker)**

搞定 🎯
后续要切回真实后端，`.env` 改 `VITE_USE_MOCK=false`，重启即可。需要的话我也可以给你一个“一键切换 mock/真实”的 npm script。

```



你是谷歌cto，写出相应的 store/ + features/ 状态管理代码，要求符合谷歌标准。





你是谷歌cto，写出上面store和feature相应的pages/ 业务页面代码，要求符合谷歌标准



你是谷歌cto，写出pages对应的路由代码，要求符合谷歌标准。已有""





简单来说，就是先mock好前端，再新增后端接口，如果说新增了接口或者字段，则从api层开始，慢慢地将数据流向组件或者业务界面所在的位置。

# 3. mes项目改造前端为react

代码结构:

src/
  assets/           # 静态资源，如图片/样式
  components/       # 通用可复用组件
  features/         # 业务模块/功能（如登录、订单、用户等）
  hooks/            # 自定义 hooks
  layouts/          # 布局组件（如 MainLayout、AdminLayout）
  pages/            # 页面组件（如 Home、About），有路由时建议拆分
  services/         # 业务服务（如 API、数据处理）
  types/            # TypeScript 类型定义
  utils/            # 工具/辅助函数
  constants/        # 常量配置
  contexts/         # React context 状态
  store/            # 全局状态管理
  locales/          # 国际化资源
  App.tsx           # 应用根组件
  main.tsx          # 入口文件



编写顺序:

**路由访问 page（页面入口）**

page 组合/调用 feature（业务模块）

feature 里调用 component（UI组件），并通过 service 拉取/发送数据

需要全局或模块状态时，调用 store



前端新建react框架。



后端无需新建，已有现有的spring boot后台框架。

# 4.架构:简单来说就是搭架子，画图，设计模式则是用来解决代码落地的方法，架构的主业就是画图和搭架子

## 画图流程:

下面把 **“10 步通用架构流程”** 重新排版，将**每一步应交付的「图种」**明确列出，并按实际操作顺序（从需求到上线）排列。拿这张清单照着做，就能把需要画的图一次性补齐、顺序也不会错。

| #    | 操作步骤（按执行顺序）    | 建议产出图种                                                 | 说明（何时画、谁用）                                         |
| ---- | ------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 1    | **梳理业务 & 非功能需求** | **① 业务流程图 (BPMN / 泳道图)**② 用例图 (UML)③ 用户旅程图（可选） | 和业务方、产品一起确认 “做什么”；画在白板或任何流程图工具均可。 |
| 2    | **质量属性优先级**        | （通常用表格/树状清单，不强制画图）                          | 列出性能、可用性、可维护性等权重；决定后续技术取舍。         |
| 3    | **记录架构决策 (ADR)**    | ④ 架构决策时序草图（可手绘）                                 | 不是正式图种，简画可帮助讲清“为何选 A 不选 B”。              |
| 4    | **上下文边界**            | **⑤ C4-Context Diagram**                                     | 明确系统边界、外部系统/人。给所有干系人讲“全景图”。          |
| 5    | **服务拆分 & 数据流**     | **⑥ C4-Container Diagram**⑦ 事件&数据流图 (DFD)              | 研发、DevOps、SRE同页：谁是 API Gateway、谁放缓存、数据怎么流。 |
| 6    | **关键路径 & 协作细节**   | **⑧ 组件图 (C4-Component 或 UML Class)****⑨ 时序图 (Sequence)** | 对核心用例（下单、支付…）画调用链，明确接口契约 & 幂等。     |
| 7    | **数据层设计**            | **⑩ ER 图 / 逻辑数据模型**⑪ 分区/分片示意图（可选）          | DBA、后端一起敲定：主键、索引、冷热分层、备份策略。          |
| 8    | **部署拓扑**              | **⑫ 部署图 (C4-Deployment / 网络拓扑)**                      | 包括区域 / AZ、负载均衡、VPC、子网、防火墙。运维、SRE、SecOps 必看。 |
| 9    | **DevOps & SRE**          | **⑬ CI/CD 流水线图**⑭ 可观测性/告警管线图                    | 研发、运维对齐发布流程；把监控、日志、Tracing 链路一步到位。 |
| 10   | **安全 & 合规**           | **⑮ 威胁建模图 (DFD + 信任边界)**⑯ IAM 角色-资源图           | 红蓝/安全团队与开发确认加密、密钥管理、审计留痕。            |

> **使用方法**
>
> 1. 按表中顺序推进，每完成一步，就产出对应图；
> 2. 图可以用 PlantUML、draw.io、Lucidchart、C4-Model 工具随意选一种；
> 3. 每张图都拉相关干系人走一次评审，确保共识 —— 这样后面迭代不会推倒重来。



https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml

1 ─ 业务流程图
2-5 ─ 系统架构图    

组件架构图

系统分层图      



6 ─ 业务时序图  



​        

7-10 ─ 部署/运维/安全图   





你是谷歌cto，给出十种mes泳道图，要求给出谷歌推荐率百分比排序



要求十种方案，每种都可以单独拿出来做一个mes系统



简单来说，每一个都是一个单独的微服务模块



你是谷歌cto，给出对应的组件架构图的plantUML代码，要求符合谷歌cto标准，要求最大化注释



对应的系统分层图      



给出对应的oa前端架构蓝图



###### 



你是谷歌cto，这个系统有哪些业务，要求符合谷歌cto标准，要求最大化注释



最必要的业务是哪几个?

###### 



你是谷歌cto，给出对应的业务时序图的plantUML代码，要求符合谷歌cto标准，要求最大化注释:""





你是谷歌cto，分析下面需求，并一句话总结:

你是谷歌cto，列出十种方案，要求符合谷歌cto标准:"你需要一个能覆盖MES微服务平台所有核心模块及其与外部系统交互的前端页面需求清单，以明确要开发哪些功能界面。







能给我一个首页导航布局用来安排这些的html吗?我看下大概原型 

这里点进去之后的大概页面原型能给我吗?: " "



###### 

## python安装

```
## **正确安装 pyenv-win（Windows 步骤）**

### 1️⃣ 先确保系统有 Python

1. 去 [Python.org 官方下载](https://www.python.org/downloads/windows/)
   下载最新稳定版（比如 3.11.x）。
2. 安装时**勾选**：

   * ✅ `Add Python to PATH`（很重要，不然 `pip` 会找不到）
   * ✅ 安装 pip 工具

### 2️⃣ 用 PowerShell 安装 pyenv-win

打开 **PowerShell**（不是 Git Bash，也不是 CMD）：

​```powershell
# 安装 pipx（用来隔离安装 pyenv-win）
python -m pip install --user pipx
python -m pipx ensurepath



# 关闭 PowerShell 再打开一次，然后：
# 克隆到用户目录
git clone https://github.com/pyenv-win/pyenv-win.git $HOME\.pyenv
​```

### 3️⃣ 配置环境变量

安装完后，确认这两个路径加到了你的用户环境变量 PATH（Windows 设置 → 系统 → 环境变量）：

​```
%USERPROFILE%\.pyenv\pyenv-win\bin
%USERPROFILE%\.pyenv\pyenv-win\shims
​```

### 4️⃣ 验证

重新打开 **PowerShell**：

​```powershell
pyenv --version
​```

如果能看到版本号，就说明安装成功了。





# 安装 Python 版本
pyenv install 3.11.5
pyenv install 3.10.13

# 设置全局默认版本
pyenv global 3.11.5
​```





```



python -m http.server 5173





## 设计模式:

非常好，下面我来给你**列出每种设计模式对应的“真实场景”**（不讲抽象例子，全是你能在项目中用到的），特别是你提到的：

- “装饰器用来切换数据库”这种真实代码层面的用途
- 覆盖 23 个经典设计模式
- 让你一眼知道：**哪个问题场景适合哪个模式**

------

## ✅ 创建型模式（5个）

| 模式                             | 真实场景举例                                                 |
| -------------------------------- | ------------------------------------------------------------ |
| **Builder（建造者）**            | 构建复杂参数对象：· 创建带几十个参数的配置类（如 `HttpRequest.Builder`）· 构建 JSON / SQL 查询 DSL |
| **Factory Method（工厂方法）**   | 动态选择实现类：· 读取配置创建不同数据库连接（MySQLFactory / PgFactory）· 创建不同的日志实现（ConsoleLogger / FileLogger） |
| **Singleton（单例）**            | 系统级资源复用：· 日志器、配置中心、数据库连接池、Redis 客户端 |
| **Prototype（原型）**            | 快速克隆对象：· 游戏角色模板复制· 表单字段样式复制           |
| **Abstract Factory（抽象工厂）** | 一组相关产品：· 跨平台 UI 工厂（Android/iOS 控件）· 主题切换（暗黑风组件集/浅色组件集） |

------

## ✅ 结构型模式（7个）

| 模式                    | 真实场景举例                                                 |
| ----------------------- | ------------------------------------------------------------ |
| **Adapter（适配器）**   | 旧接口兼容新系统：· 第三方 API 封装· MySQL client → ORM 接口封装 |
| **Decorator（装饰器）** | 功能增强（你说的例子正好是）：· **切换数据库读/写路径**（写库加日志、读库加缓存）· HTTP 响应加 Gzip 压缩· 接口返回加权限校验、打日志、限流 |
| **Facade（外观）**      | 隐藏系统复杂性：· SDK 统一对外接口（调用多个子系统）· 一键下单对接库存 + 支付 + 推送 |
| **Proxy（代理）**       | 控制访问、加逻辑：· 权限代理、RPC Stub、缓存代理· `@Transactional` 实际就是代理封装 |
| **Bridge（桥接）**      | 多维扩展场景：· 消息发送（微信 / 邮件 / 短信）· 图形绘制（SVG / Canvas / PDF） |
| **Composite（组合）**   | 树形结构：· 菜单/子菜单· 文件夹结构· DOM 节点                |
| **Flyweight（享元）**   | 节省内存的大量对象：· 文字渲染（共享字体对象）· 棋盘坐标复用· 地图图钉渲染池 |

------

## ✅ 行为型模式（11个）

| 模式                                  | 真实场景举例                                                 |
| ------------------------------------- | ------------------------------------------------------------ |
| **Strategy（策略）**                  | 替换业务算法：· 排序算法切换（快排/归并）· **支付方式切换（微信 / 支付宝 / 钱包）**· 日志输出方式（文件 / 控制台 / Kafka） |
| **Observer（观察者）**                | 发布订阅：· UI 监听按钮点击· RabbitMQ/Kafka 消息订阅· 数据变更通知缓存失效 |
| **Command（命令）**                   | 命令封装 / 执行队列：· Redis 命令封装批量发送· 接口操作日志记录（每个操作封装成命令） |
| **State（状态）**                     | 不同状态不同行为：· 订单状态机：待支付、已发货、已完成· 用户状态：正常、禁用、冻结 |
| **Template Method（模板方法）**       | 通用流程 + 可插拔步骤：· 支付流程模板· Controller 模板流程（前置验证 + 执行逻辑 + 日志记录） |
| **Chain of Responsibility（责任链）** | 多个处理器串联：· HTTP 请求中间件链· 消息消费链（过滤器链）· 审批流程（多人依次审批） |
| **Iterator（迭代器）**                | 自定义集合遍历：· 遍历分页接口数据流· 自定义容器类支持 `for...in` |
| **Mediator（中介者）**                | 多个模块协调中心：· 微服务统一协调器· UI 控件间交互由 Mediator 控制 |
| **Memento（备忘录）**                 | 快照 & 撤销：· 文本编辑器撤销恢复· 游戏存档· 表单状态保存    |
| **Visitor（访问者）**                 | 对结构施加新操作：· 遍历 AST 进行语法分析或优化· 文件格式转换（PDF/HTML/Word） |
| **Interpreter（解释器）**             | 自定义 DSL：· 表达式引擎· 规则引擎· 自定义小型脚本语言       |

------

## ✅ 你举的例子是哪个模式？

你说的：

> **“装饰器切换数据库”**

实际是这种结构：

```text
DatabaseQuery
  ↓
LoggingDecorator
  ↓
CacheDecorator
  ↓
DBReadExecutor
```

这种 **在调用链中层层包装功能（加缓存、加日志、加切库逻辑）**，就是典型的 **装饰器模式（Decorator）**。

------

## ✅ 最常用场景推荐速记表（按问题场景）

| 你遇到的问题                         | 推荐使用的模式          |
| ------------------------------------ | ----------------------- |
| 要切换算法/策略                      | Strategy                |
| 要增强对象行为（加日志、缓存、权限） | Decorator               |
| 要统一复杂子系统调用                 | Facade                  |
| 要广播消息                           | Observer                |
| 要保存和恢复对象状态                 | Memento                 |
| 要链式处理请求                       | Chain of Responsibility |
| 需要确保全局唯一对象                 | Singleton               |
| 要统一构造复杂对象                   | Builder                 |
| 要根据配置动态选择实现类             | Factory Method          |
| 要隐藏远程访问、加权限控制           | Proxy                   |

------

如果你有具体项目或模块（如「下单系统」「用户中心」「内容推荐」），我也可以帮你挑出最合适的模式来套用。要不要试试？







# 5. 找工作城市排除  41个  (广东，辽宁，江苏，浙江，河北，安徽，吉林，山东，天津，蒙古，宁夏，陕西，青海，湖南，福建，甘肃，云南，广西，重庆，贵州，湖北，北京，河南，)

***汕头，大连，东莞，无锡，沈阳，杭州，宁波， 石家庄，西宁，兰州，厦门，合肥，福州，惠州，西安，南京，呼和浩特，郑州，北京，武汉，***

***重庆，中山，昆明，佛山，济南，长春，南宁，天津，贵阳，长沙，***

***太原，银川，珠海，青岛，***深圳，成都，海口，乌鲁木齐，广州 ，苏州，上海，南昌，



# 6.angular

angular的原理和使用，Rxjs的原理和使用，NgRx的使用



# 7.node.js

ts写服务端的使用，数据库类型介绍，mongodb和redis的使用,express的使用，express前后端写在一起的使用，koa的使用，二选一就行。graghql的使用，apollo的使用，egg.js的使用，egg是一个已经搭好的node.js项目的架子。



# 8. 多端开发

微信开发者平台开发小程序，HbuiderX的使用，uniapp的使用，ThinkSNS 的二开方法，uview的使用,react native的使用，android环境搭建，iso环境搭建，



前端组件就是把内容/功能“打印”在浏览器上，还能让用户和这些内容互动；而console.log只是打印到开发工具里，不能让用户玩。



animatable的使用，react-native-paper的使用，

flutter的使用，flutter_wiper的使用，hero的使用，fluro的使用，provider的使用，image-picker的使用，



electron的使用，Cordova的使用







# 9. 2025年总结:万物皆流程



断绝关系 → 学习&远程面试求职  → offer → 准备资金(提前支取遗产) → 租青年旅社过渡 → 入职试用过渡 → 拿到转正后第一个月工资正式租房&独立生活



# 10. **知远**

## 10.1 web端

创建模板

```
npm config set registry https://registry.npmmirror.com

npm create vite@latest forcefield-simulation-cross-terminal-system -- --template react
cd forcefield-simulation-cross-terminal-system 



```

确定版本方案:

```
{
  "name": "forcefield-simulation-cross-terminal-system",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:unit": "jest",
    "test:e2e": "cypress open",
    "analyze": "vite --analyze"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.23.1",
    "@reduxjs/toolkit": "^2.2.3",
    "react-redux": "^9.1.2",
    "axios": "^1.7.2",
    "classnames": "^2.5.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.30.1",
    "@types/jest": "^29.5.11",
    "@types/node": "^20.12.14",
    "@types/react": "^19.1.8",
    "@types/react-dom": "^19.1.6",
    "@types/react-redux": "^7.1.27",
    "@types/react-router-dom": "^5.3.3",
    "@vitejs/plugin-react": "^4.6.0",
    "@vitejs/plugin-react-swc": "^3.5.0",
    "autoprefixer": "^10.4.19",
    "cypress": "^13.7.3",
    "eslint": "^9.30.1",
    "eslint-config-prettier": "^9.1.0",
    "eslint-plugin-prettier": "^5.1.3",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "eslint-plugin-import": "^2.29.1",
    "eslint-plugin-jsx-a11y": "^6.8.0",
    "eslint-plugin-react": "^7.34.0",
    "globals": "^16.3.0",
    "jest": "^29.7.0",
    "msw": "^2.2.2",
    "postcss": "^8.4.35",
    "prettier": "^3.5.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.5.0",
    "vite": "^7.0.4"
  }
}

```



分层目录结构

```
forcefield-simulation-cross-terminal-system/
│
├── public/                    # 静态资源（favicon, 公开图片等）
│
├── src/                       # 源码主目录
│   ├── assets/                # 静态资源（本地图片、字体、SVG等）
│   ├── components/            # 通用可复用组件（Button、Input、Modal等）
│   ├── features/              # 业务模块（域）入口（如：user、cart、product，每个有自己的小 Redux slice/业务逻辑/局部UI）
│   ├── hooks/                 # 项目自定义 hooks（如 useAuth、useDebounce）
│   ├── layouts/               # 页面布局组件（如 MainLayout、AdminLayout）
│   ├── pages/                 # 页面级组件（每个路由对应一个页面，可再分子路由）
│   ├── routes/                # 路由表和路由守卫（如 RouteConfig.tsx）
│   ├── store/                 # Redux 全局状态（store、slices、middlewares等）
│   ├── api/                   # API 请求和数据访问层（axios 封装、接口定义、MSW mock等）
│   ├── mocks/                 # Mock 服务（msw handlers、模拟数据）
│   ├── styles/                # 全局样式（tailwind.css、全局自定义css/scss、变量）
│   ├── utils/                 # 工具函数和工具类（如格式化、日期处理）
│   ├── types/                 # 全局 TypeScript 类型定义（如接口、全局类型声明）
│   ├── App.tsx                # 应用根组件
│   ├── main.tsx               # 应用入口
│   └── vite-env.d.ts          # Vite 环境类型
│
├── .husky/                    # git hooks（如 pre-commit lint 检查等）
├── .vscode/                   # 编辑器设置（推荐插件/自动格式化）
├── .env                       # 环境变量文件
├── cypress/                   # 端到端测试目录
│   └── e2e/                   # e2e 测试脚本
├── __tests__/                 # 单元测试目录（也可放在组件/模块旁）
├── tailwind.config.js         # Tailwind CSS 配置
├── postcss.config.cjs          # PostCSS 配置
├── jest.config.js             # Jest 单元测试配置
├── tsconfig.json              # TypeScript 配置
├── package.json               # 依赖与脚本
└── vite.config.ts             # Vite 配置

```

快速创建目录

```
mkdir -p src/{assets,components,features,hooks,layouts,pages,routes,store,api,mocks,styles,utils,types} \
public \
cypress/e2e \
__tests__ \
.husky \
.vscode
touch src/App.tsx src/main.tsx src/vite-env.d.ts \
tailwind.config.js postcss.config.js jest.config.js tsconfig.json vite.config.ts .env

```

快速填充内容

```
# main.tsx
cat > src/main.tsx <<EOF
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
EOF

# App.tsx
cat > src/App.tsx <<EOF
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = React.lazy(() => import('./pages/Home'));

export default function App() {
  return (
    <BrowserRouter>
      <React.Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}
EOF

# Home Page
mkdir -p src/pages
cat > src/pages/Home.tsx <<EOF
import React from 'react';
export default function Home() {
  return <div>Hello, ecommerce!</div>;
}
EOF

# vite-env.d.ts
cat > src/vite-env.d.ts <<EOF
/// <reference types="vite/client" />
EOF

# tailwind.config.js
cat > tailwind.config.js <<EOF
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
EOF

# postcss.config.js
cat > postcss.config.js <<EOF
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
EOF

# tsconfig.json
cat > tsconfig.json <<EOF
{
  "compilerOptions": {
    "target": "ESNext",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "strict": true,
    "jsx": "react-jsx",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "baseUrl": "./src",
    "types": ["vite/client"]
  },
  "include": ["src"]
}
EOF

# vite.config.ts
cat > vite.config.ts <<EOF
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
EOF

# .env
cat > .env <<EOF
VITE_API_URL=http://localhost:3000/api
EOF

# jest.config.js
cat > jest.config.js <<EOF
module.exports = {
  roots: ['<rootDir>/src'],
  transform: {
    '^.+\\\\.(ts|tsx)$': 'ts-jest',
  },
  testRegex: '(/__tests__/.*|(\\\\.|/)(test|spec))\\\\.(ts|tsx)?$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};
EOF

# src/styles/index.css
mkdir -p src/styles
cat > src/styles/index.css <<EOF
@tailwind base;
@tailwind components;
@tailwind utilities;
EOF

```



安装依赖

```
rm -rf node_modules package-lock.json
npm install
npm run dev
```



github新建一个仓库,然后git提交

进入项目根目录，执行下面命令

```
# 1. 配置身份
git config --global user.name  "sww"
git config --global user.email "1248002362%40qq.com"

# 2. 确认在项目根目录

# 3. 初始化（如果还没 init）
git init

# 4. 添加远程（如果已经添加过可以跳过）
git remote add origin https://github.com/dddd56656/dailyRecord.git

# 5. 暂存、提交
git add .
git commit -m "Initial commit"

# 6. 重命名分支为 main
git branch -M main

# 7. 推送并关联
git push -u origin main --force




常见命令
git clone https://github.com/username/repository.git

git branch






账号:dddd56656
密码:<已脱敏_GitHub_Token>

```

代码提交到远程仓库成功

大陆用户请进行配置

```
git config --global http.proxy http://127.0.0.1:10808
git config --global https.proxy http://127.0.0.1:10808
```









页面编写

```
0. 骨架运行无报错
↓
1. main.tsx/App.tsx全局入口 + Hello world 页面
↓
2. pages/ + 路由骨架
↓
3. layouts/ + 通用布局
↓
4. components/ + 基础UI组件
↓
5. api/ + mocks/ + 能调通接口
↓
6. store/ + features/ 状态管理
↓
7. pages/ 按业务写页面
↓
8. hooks/ utils/ 持续抽象复用
↓
9. lint/format/test/type-check 持续自动化
↓
10. build/优化/部署上线

```

修改路由文件，搭建好基本框架

```
你是谷歌cto，能否将路由单独提出出来放在routes里面，要求使用ant design，要求符合谷歌标准,要求最大化注释语法:"import React from 'react'; import { BrowserRouter, Routes, Route } from 'react-router-dom'; const Home = React.lazy(() => import('./pages/Home')); export default function App() { return ( <BrowserRouter> <React.Suspense fallback={<div>Loading...</div>}>​ <Routes>​ <Route path="/" element={<Home />} />​ </Routes> </React.Suspense> </BrowserRouter> ); }"
```

```
是的，简单来说，React 内部会处理组件的渲染和路由的管理，并最终通过它自己的渲染方法将组件呈现到页面中。具体流程大致如下：

### 1. **React 路由管理（如 `react-router-dom`）**

当你使用 `react-router-dom` 进行路由管理时，React 会根据浏览器的 URL 自动选择合适的组件进行渲染。这个过程是由 `BrowserRouter`、`Routes` 和 `Route` 等组件来管理的。

* **`BrowserRouter`**：它是整个路由系统的顶层组件，它会监听浏览器的 URL 变化，并根据 URL 决定渲染哪个组件。
* **`Routes` 和 `Route`**：它们定义了 URL 和 React 组件之间的映射关系。当 URL 匹配到某个 `<Route />` 时，React 会渲染与之关联的组件。

### 2. **组件的挂载**

React 会根据路由的变化，动态地挂载、卸载或更新组件。这个过程是由 React 的渲染引擎处理的，它通过 **虚拟 DOM（Virtual DOM）** 来高效地更新页面。

当路由变化时，React 会：

* 根据新的 URL 查找需要渲染的组件。
* 使用虚拟 DOM 比对当前组件树和新的组件树（称为 **reconciliation**），找出需要更新的部分。
* 最后，React 会通过 DOM API 更新浏览器中的实际 DOM。

### 3. **React 自己的渲染方法**

React 的渲染过程是由 **ReactDOM** 库提供的。在根组件（通常是 `App` 组件）被挂载到 DOM 后，React 会通过 **`ReactDOM.render()`** 或 **`ReactDOM.createRoot().render()`** 方法将组件渲染到页面。

例如：

​```tsx
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// React 会将 App 组件挂载到 DOM 中的 #root 元素上
ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
​```

### 4. **React 的虚拟 DOM 和更新机制**

* **虚拟 DOM**：React 会创建一个虚拟 DOM（内存中的数据结构）来表示 UI。当组件的状态或 props 改变时，React 会根据这些变化创建新的虚拟 DOM，并与旧的虚拟 DOM 进行对比。
* **Diff 算法**：React 的 diff 算法会查找实际 DOM 和虚拟 DOM 之间的差异，只更新必要的部分，而不是重新渲染整个页面，从而提高性能。
* **渲染**：React 根据最终的虚拟 DOM 状态，使用浏览器的原生 DOM API 来更新视图。

### 总结

简而言之，React 通过 `react-router-dom` 管理路由，根据 URL 的变化来决定渲染哪个组件。组件在被挂载到根元素（通常是 `#root`）后，React 内部会通过虚拟 DOM 比对和 diff 算法来高效地更新浏览器中的实际 DOM，从而呈现出最新的界面。所有这些渲染和更新过程都由 React 内部的渲染方法自动管理。

```

layouts/ + 通用布局

```
你是谷歌cto，写出相应的layouts/ + 通用布局代码，要求符合谷歌标准，要求最大化语法注释。要求:"顶层 Layout：flex + column，整个页面纵向分为三块（顶栏、主区域、底栏） 主区域 Layout：flex + row，左边是 Sidebar，右边是 Content,Sidebar 只占中间主区域的高度，不覆盖 Navbar/Footer,Footer、Navbar 和 Sidebar/Content 全部是平级，且布局互不遮挡"，要求是主从视图。

你是谷歌cto，写出相应的routes/route层代码,要求最大化注释
```



原型编写



```

你是谷歌cto，写出相应的components层代码，api层代码， store层， features层，pages层代码，要求符合谷歌标准，要求最大化注释，对应这个接口的数据https://api.nasa.gov/planetary/apod?api_key=eTbSn8D7bpJt9HeuzPrJYVE1kPKDCsw1zJh6vOsP



你是谷歌cto，发现代码中的问题，发现后进行修复，使用ant design进行炫酷的修改，要求符合谷歌标准，要求最大化注释。
```

## 10.2  移动端

## 一般开发步骤



```
在Flutter项目的开发过程中，遵循一个清晰的结构和编写顺序对于确保代码的可维护性和可扩展性至关重要。以下是一个典型的Flutter项目编写顺序，适用于大多数应用：

### 1. **项目初始化**

* **创建项目**：使用`flutter create <project_name>`创建一个新的Flutter项目。
* **配置项目文件**：编辑`pubspec.yaml`文件，添加项目的依赖和资源，如`flutter_bloc`、`provider`、`http`、`dio`等。
* **配置Git**：初始化Git仓库并设置`.gitignore`文件以避免将不必要的文件提交到版本控制系统。

### 2. **目录结构规划**

在Flutter项目中，合理的目录结构可以提升代码的可读性和可维护性。一个常见的Flutter项目目录结构如下：

​```
lib/
├── main.dart               # 主入口文件
├── src/
│   ├── features/           # 功能模块，按照功能划分
│   │   ├── home/           # 例如 Home 页面模块
│   │   ├── profile/        # 例如 Profile 页面模块
│   │   └── auth/           # 例如 登录模块
│   ├── core/               # 通用组件，如工具类、公共API、路由等
│   ├── data/               # 数据层（API请求、数据模型等）
│   ├── domain/             # 业务逻辑层
│   └── presentation/       # UI层（页面和小部件）
├── assets/                 # 静态资源，如图片、字体等
├── l10n/                   # 国际化资源文件
└── test/                   # 测试文件
​```

### 3. **依赖管理**

* **安装依赖**：使用`flutter pub get`安装项目依赖。
* **设置第三方库**：配置常用的第三方库，例如`provider`、`flutter_bloc`、`dio`、`sqflite`、`hive`等，确保它们能顺利集成到项目中。

### 4. **搭建基本结构**

* **主入口函数**：在`main.dart`中定义`main()`函数，并设置根`Widget`，如`MaterialApp`。
* **路由配置**：配置应用的路由，使用`Navigator`或`GoRouter`来管理页面跳转。
* **全局状态管理**：初始化全局状态管理库，如`provider`或`flutter_bloc`，并确保它能在整个应用中使用。

### 5. **功能模块开发**

1. **功能模块划分**：

   * **Home模块**：开发首页，通常包括数据展示、导航、列表、卡片等UI元素。
   * **Profile模块**：开发用户信息页面，显示用户资料、设置等。
   * **Auth模块**：开发登录、注册、忘记密码等功能。

2. **数据层**：在`data/`目录中定义数据模型、API请求、数据源（如远程数据、缓存、数据库）。

   * **模型类**：创建数据模型类。
   * **API请求类**：使用`http`或`dio`库进行网络请求。

3. **业务逻辑层**：在`domain/`目录中实现应用的核心业务逻辑，如数据的处理、转换等。

   * **UseCases**：每个业务功能应有一个对应的`UseCase`，用于处理具体的业务逻辑。
   * **Repository模式**：创建一个仓库层来集中处理数据请求和处理。

4. **UI层**：在`presentation/`目录中开发页面和小部件。

   * **StatefulWidget与StatelessWidget**：根据需求选择使用`StatefulWidget`还是`StatelessWidget`。
   * **UI组件开发**：创建功能模块的页面、表单、按钮、文本框、列表等UI元素。
   * **布局与样式**：使用`Container`、`Row`、`Column`等布局小部件，确保界面美观且适配不同设备。

### 6. **状态管理**

* **局部与全局状态管理**：根据需求选择合适的状态管理方式（如`setState`、`provider`、`flutter_bloc`、`riverpod`等）。
* **状态持久化**：对于需要持久化的状态，可以使用`shared_preferences`、`hive`等。

### 7. **测试**

* **单元测试**：编写单元测试来测试各个功能模块的核心逻辑。
* **集成测试**：通过Flutter提供的`integration_test`包进行端到端测试。
* **UI测试**：使用`flutter_test`进行Widget测试。

### 8. **性能优化**

* **图片优化**：使用`cached_network_image`、`flutter_cache_manager`等库来缓存图片，减少加载时间。
* **代码优化**：分析代码性能，使用Flutter DevTools工具检查性能瓶颈。
* **异步处理**：避免阻塞主线程，使用`Future`和`Stream`处理异步任务。

### 9. **发布与部署**

* **构建应用**：使用`flutter build`命令构建应用，并生成apk或ipa文件。
* **发布到应用商店**：按照Google Play和App Store的要求，准备应用截图、描述、隐私政策等，并提交审核。

### 10. **后期维护**

* **更新依赖**：定期更新第三方库，确保项目的兼容性。
* **Bug修复与功能迭代**：根据用户反馈修复Bug，迭代功能模块，提升用户体验。

### 总结：

以上步骤提供了一个典型的Flutter项目开发流程，每个步骤都可以根据具体项目需求进行调整。正确的目录结构、依赖管理和状态管理是确保项目长期健康发展的关键。

```



## flutter环境搭建

```

---

# Windows 下用 VS Code 开发 Flutter Android 应用官方流程

---

## 1. 系统与软件要求

* **操作系统**：Windows 10 或 11（64 位）
* **开发工具**

  * [Git for Windows](https://git-scm.com/)（用于版本管理和拉取 Flutter 代码）
  * [Android Studio](https://developer.android.com/studio)（安装 Android SDK、模拟器等，**只需用于环境和模拟器管理，不用做主要IDE**）
  * [VS Code](https://code.visualstudio.com/)（主力代码编辑器）
  * [Flutter SDK](https://docs.flutter.dev/get-started/install/windows)

---

## 2. 安装步骤

### 2.1 安装 Git

* 下载安装包，默认选项一路“下一步”即可

### 2.2 安装 Android Studio（仅用于 SDK & 模拟器）

* 下载安装 Android Studio
* 安装时勾选 **Android SDK Platform、Command-line Tools、Build-Tools、Platform-Tools、Emulator**
* 启动 Android Studio 并完成第一次引导设置

### 2.3 安装 VS Code 与 Flutter 插件

* 下载安装 VS Code
* 打开扩展市场，安装 **Flutter** 插件（自动包含 Dart 插件）

### 2.4 安装 Flutter SDK

#### 方式一：用 VS Code Flutter 插件自动下载安装

* 打开 VS Code，`Ctrl+Shift+P` → 输入 `flutter` → 选择 `Flutter: New Project`
* 按提示下载安装 SDK 或选择已有 SDK 路径
* **建议 SDK 路径为**：`C:\dev\flutter` 或 `%USERPROFILE%\flutter`，**不要有中文、空格或特殊字符**，不要装到 `C:\Program Files`

#### 方式二：手动下载安装

* 从 [Flutter 官网](https://docs.flutter.dev/get-started/install/windows) 下载 zip 包并解压
* 配置 `C:\dev\flutter\bin` 到系统环境变量 Path

### 2.5 配置国内镜像（推荐）

​```shell
set PUB_HOSTED_URL=https://pub.flutter-io.cn
set FLUTTER_STORAGE_BASE_URL=https://storage.flutter-io.cn


配置文件夹位置
https://www.cnblogs.com/funkyhenry/p/17836098.html

​```

（可加入用户环境变量，实现永久加速）

---

## 3. 配置 Android 相关环境

### 3.1 配置 Android SDK 和模拟器

* 打开 Android Studio，进入 **SDK Manager**，安装

  * **Android SDK Platform, API 35**
  * **SDK Command-line Tools**
  * **SDK Build-Tools**
  * **SDK Platform-Tools**
  * **Android Emulator**
* 配置 **虚拟设备（AVD Manager）**，新建并启动一个模拟器，建议开启硬件加速（GLES 2.0）

Pixel 8（API 34+）
API: API 35 "VanillalceCream", Android 15.0
Services: Google APIs

### 3.2 配置环境变量

* 新建 `ANDROID_HOME`，指向你的 Android SDK 路径（如 `C:\Users\用户名\AppData\Local\Android\Sdk`）
* 在 Path 添加：

  * `%ANDROID_HOME%\platform-tools`
  * `%ANDROID_HOME%\emulator`
  * `%ANDROID_HOME%\tools`

### 3.3 同意 Android SDK 许可证

​```shell
flutter doctor --android-licenses
​```

全部输入 `y`，直至结束。

---

## 4. 验证开发环境

### 4.1 检查配置

​```shell
flutter doctor
​```

* 若所有依赖项都显示 `[√]`，说明环境就绪

### 4.2 常见故障排查

* `flutter doctor -v` 查看详细信息
* 设备识别问题请用 `flutter devices` 检查

---



## 5. 创建和运行第一个项目

​```shell
flutter create zhiyuan_mobile
cd zhiyuan_mobile

修改配置:

set GRADLE_USER_HOME=D:/soft/gradle



2. 启用自动重试

您可以使用gradle-wrapper.properties来设置Gradle重试策略。首先，您可以为构建中的下载添加自动重试策略，使用gradle.properties文件来指定retry参数。

# 在gradle.properties文件中启用重试策略
org.gradle.caching=true

# 配置重试策略
# 下载失败时自动重试次数
org.gradle.downloadRetry=3

# 重试的延迟（毫秒），用于避免频繁重试
org.gradle.downloadRetryDelay=1000




flutter emulators 
flutter emulators --launch Pixel_8
flutter devices
flutter clean
flutter pub get



flutter run -v

flutter pub run build_runner build --delete-conflicting-outputs





​```

* 用 VS Code 打开项目，点击绿色三角（Run），或按 `F5`
* 选择模拟器/真机，运行应用
* 支持热重载、热重启

---






```

## 代码结构分层

```
你是谷歌cto，给出flutter目录结构方案，要求十种，要求分层详细，要求符合谷歌标准，要求最大化注释，给出美国公司使用率百分比排序

模块化的 Flutter 项目结构的具体内容有吗?尽可能分层详细

/lib
  /core                # 核心模块，提供项目的基础设施和通用服务
    /network           # 网络请求管理，包含 API 请求的接口和实现
    /storage           # 本地存储管理，如数据库、SharedPreferences
    /utils             # 工具函数，包含字符串处理、时间格式化等
    /di                # 依赖注入（Dependency Injection），管理项目中对象的依赖关系
  /features            # 功能模块，每个功能模块单独管理
    /authentication    # 登录/注册模块
      /data            # 数据层，包括模型和数据处理（如登录 API）
      /domain          # 业务逻辑层，处理认证逻辑
      /presentation    # UI 层，显示登录界面并处理用户交互
    /home              # 主页功能模块
      /data            # 数据层
      /domain          # 业务逻辑层
      /presentation    # UI 层
    /profile           # 用户资料模块
      /data            # 数据层
      /domain          # 业务逻辑层
      /presentation    # UI 层
  /shared              # 共享模块，包含多平台共享的代码
    /widgets           # 自定义通用小部件，按钮、列表项等
    /theme             # 主题配置，如颜色、字体等
    /constants         # 项目中使用的常量（如 API 基础 URL 等）
  /services            # 服务层，外部服务的集成
    /firebase          # Firebase 服务的集成，如身份验证、实时数据库等
    /analytics         # 分析服务集成（如 Google Analytics）
  /platforms           # 平台特定代码
    /android           # Android 平台特定代码
    /ios               # iOS 平台特定代码
    /web               # Web 平台特定代码
  main.dart            # 入口文件，初始化应用并选择平台



你是谷歌cto，给出pubspec.yaml具体内容，要求十种，要求符合谷歌标准，要求最大化注释，给出pubspec.yaml美国公司使用率百分比排序，要求是企业真实使用的，要求必须有全部常用工具，要求最大化注释，要求契合:""
name: zhiyuan_mobile
description: "A new Flutter project."

# Prevent accidental publishing to pub.dev
publish_to: 'none' # Remove this line if you wish to publish to pub.dev

# Version and build number
version: 1.0.0+1

environment:
  sdk: ^3.9.0

# Dependencies
dependencies:
  flutter:
    sdk: flutter

  # Cupertino icons for iOS style icons
  cupertino_icons: ^1.0.8

  # Network request library
  dio: ^4.0.0 # Efficient HTTP requests

  # State management
  provider: ^6.1.3 # Popular state management tool

  # Declarative routing with GoRouter
  go_router: ^5.0.0 # Simplified route management

  # Dependency Injection
  get_it: ^7.2.0 # Service locator for dependency injection

  # Firebase support
  firebase_core: ^1.10.6 # Firebase core plugin
  firebase_messaging: ^10.0.0 # Push notifications via Firebase

  # Local storage
  hive: ^2.0.0 # Lightweight database for local storage
  flutter_secure_storage: ^5.0.2 # Secure storage for sensitive data

  # Image caching
  cached_network_image: ^3.2.0 # Image caching and downloading

  # Data serialization
  json_serializable: ^6.0.1 # Automatic code generation for JSON serialization

dev_dependencies:
  flutter_test:
    sdk: flutter

  # Linting package for Flutter projects
  flutter_lints: ^5.0.0

  # Code generation tools
  build_runner: ^2.1.1 # For code generation
  json_serializable: ^6.0.1 # To generate serialization code

flutter:
  # Enable Material Design Icons
  uses-material-design: true

  # Assets (add custom images here)
  # assets:
  #   - images/a_dot_burr.jpeg
  #   - images/a_dot_ham.jpeg

  # Fonts (you can add custom fonts here)
  # fonts:
  #   - family: Schyler
  #     fonts:
  #       - asset: fonts/Schyler-Regular.ttf
  #       - asset: fonts/Schyler-Italic.ttf
  #         style: italic
  #   - family: Trajan Pro
  #     fonts:
  #       - asset: fonts/TrajanPro.ttf
  #       - asset: fonts/TrajanPro_Bold.ttf
  #         weight: 700
  #
  # For details regarding fonts from package dependencies,
  # see https://flutter.dev/to/font-from-package

  # Custom launcher icons configuration
  flutter_launcher_icons:
    android: true
    ios: true
    image_path: "assets/images/app_icon.png"






flutter clean
flutter pub get
flutter run -v

你是谷歌cto，能否给我快速创建上面目录的命令，要求符合谷歌标准

# 创建核心层
mkdir -p lib/core/network        # 网络请求相关代码
mkdir -p lib/core/storage        # 本地存储相关代码
mkdir -p lib/core/utils          # 通用工具函数
mkdir -p lib/core/di             # 依赖注入管理

# 创建功能模块
# 认证模块
mkdir -p lib/features/authentication/data         # 数据层
mkdir -p lib/features/authentication/domain       # 业务逻辑层
mkdir -p lib/features/authentication/presentation # UI层
# 首页模块
mkdir -p lib/features/home/data
mkdir -p lib/features/home/domain
mkdir -p lib/features/home/presentation
# 用户资料模块
mkdir -p lib/features/profile/data
mkdir -p lib/features/profile/domain
mkdir -p lib/features/profile/presentation

# 创建共享层
mkdir -p lib/shared/widgets     # 通用小部件
mkdir -p lib/shared/theme       # 主题/样式
mkdir -p lib/shared/constants   # 常量

# 服务层
mkdir -p lib/services/firebase  # Firebase服务
mkdir -p lib/services/analytics # 分析服务

# 平台特定
mkdir -p lib/platforms/android
mkdir -p lib/platforms/ios
mkdir -p lib/platforms/web

# 创建主入口文件
touch lib/main.dart

mkdir -p assets/images
mkdir -p assets/icons
mkdir -p assets/fonts

# 创建一个测试图片文件（如果没有可用图片）
echo "" > assets/images/.gitkeep
echo "" > assets/icons/.gitkeep

# 放一张图片到 assets/images，比如 test.png
# touch assets/images/test.png

# 放一个字体到 assets/fonts，比如 Roboto-Regular.ttf
# 推荐：去 Google Fonts 下载 Roboto 字体，放到 assets/fonts/Roboto-Regular.ttf



你是谷歌cto，能否给我快速填充内容的命令，要求符合谷歌标准

# 核心层
echo "// 网络请求接口及实现示例" > lib/core/network/network_service.dart
echo "// 本地存储封装" > lib/core/storage/storage_service.dart
echo "// 通用工具函数库" > lib/core/utils/common_utils.dart
echo "// 依赖注入注册示例" > lib/core/di/injector.dart

# features/authentication
echo "// 登录数据模型" > lib/features/authentication/data/auth_user_model.dart
echo "// 登录业务逻辑" > lib/features/authentication/domain/auth_usecase.dart
echo "// 登录界面" > lib/features/authentication/presentation/login_screen.dart

# features/home
echo "// 首页数据模型" > lib/features/home/data/home_data_model.dart
echo "// 首页业务逻辑" > lib/features/home/domain/home_usecase.dart
echo "// 首页界面" > lib/features/home/presentation/home_screen.dart

# features/profile
echo "// 用户资料数据模型" > lib/features/profile/data/profile_model.dart
echo "// 用户资料业务逻辑" > lib/features/profile/domain/profile_usecase.dart
echo "// 用户资料界面" > lib/features/profile/presentation/profile_screen.dart

# shared
echo "// 通用按钮小部件" > lib/shared/widgets/app_button.dart
echo "// 主题配置" > lib/shared/theme/app_theme.dart
echo "// 常量定义" > lib/shared/constants/app_constants.dart

# services
echo "// Firebase 集成服务" > lib/services/firebase/firebase_service.dart
echo "// Analytics 服务" > lib/services/analytics/analytics_service.dart

# 平台特定
echo "// Android 特定功能示例" > lib/platforms/android/android_specific.dart
echo "// iOS 特定功能示例" > lib/platforms/ios/ios_specific.dart
echo "// Web 特定功能示例" > lib/platforms/web/web_specific.dart

# main.dart
cat > lib/main.dart <<EOF
/// 应用入口，包含平台适配和初始化
import 'package:flutter/material.dart';
void main() {
  runApp(const MyApp());
}
class MyApp extends StatelessWidget {
  const MyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Modular Flutter Demo',
      home: Scaffold(
        appBar: AppBar(title: const Text('Hello Modular Flutter!')),
        body: const Center(child: Text('Welcome!')),
      ),
    );
  }
}
EOF









```

## 页面编写

```
你是谷歌cto，能否给我页面编写具体步骤，要求符合谷歌标准



1. 明确页面需求，梳理状态与交互
2. 新建模块目录，规划 data/domain/presentation 分层
3. 定义数据模型（Model）
4. 编写核心业务逻辑（UseCase/Bloc/Provider）
5. 构建页面 UI 并与逻辑解耦
6. 路由注册与全局接入
7. 复用共享组件与主题，保持设计一致性
8. 编写必要的测试，保证代码质量

---
举例说明

假设你要写一个“个人资料页面”：

编写 ProfileModel 实体类

写 ProfileRepository 封装获取用户数据的逻辑

写 ProfileUseCase 封装业务场景，如“加载资料”

写 ProfileScreen UI，显示资料，调用用例拿数据

注册到路由，测试页面功能

如有必要，提取/复用按钮等组件

修改完后 按 R

你是谷歌cto，根据下面内容进行需求分析，要求符合谷歌cto标准


```

流程

```
搭建代码目录结构,最小实现即可

lib/
  ├── src/
  │   ├── data/                  # 数据层（网络请求、数据库等）
  │   ├── domain/                # 业务逻辑层（UseCase, Entities）
  │   ├── presentation/          # 表现层（Widgets, Screens, Blocs等）
  │   ├── core/                  # 公共的工具类、常量等
  │   └── injection/              # 依赖注入（如get_it、injectable）
  ├── main.dart                  # 应用入口




编写依赖和填充文件





编写页面

你是谷歌cto，这是api和相应的返回值示例:""




你是谷歌cto，写出相应的domain层代码，要求最大程度简单，最好就use case和entity，repositories搞定，要求符合谷歌cto标准，要求尽可能使用已有插件,要求最大化注释,要求尽量使用已有依赖,要求最大程度使用装饰器和简化的方法，已知data层代码如上

你是谷歌cto，写出相应的data层代码，要求最大程度简单，最好就repositories层，datasources层代码要求符合谷歌cto标准，要求尽可能使用已有插件,要求最大化注释,要求尽量使用已有依赖,要求最大程度使用装饰器和简化的方法，已知api如上，已知依赖:""


你是谷歌cto，写出相应的presentation层代码，最好就Widgets, Screens搞定，screens层不要任何传参，要求最大程度简单，，要求符合谷歌cto标准，要求尽可能使用已有插件,要求最大化注释,要求使用我提供给你的依赖,要求最大程度使用装饰器和简化的方法，已知domain层代码如上


你是谷歌cto，在这个基础上进行整合上述代码，然后修改下路由路径为对应页面，要求原来的路由不要变动，要求符合谷歌标准


编写导航

你是谷歌cto，写出相应的GoRouter 代码，要求实现bottom_navigation效果，要求符合谷歌cto标准，要求尽可能使用已有插件,要求最大化注释,要求尽可能简单。""





你是谷歌cto，帮我看下这段代码有什么问题，分别标记为高危，严重，警告，要求符合谷歌标准:

你是谷歌cto，最大化注释语法，要求符合谷歌标准:"

flutter clean
flutter pub get
flutter pub run build_runner build
flutter run -v


```

可能报错

![image-20250906081911121](4. react落地实现.assets/image-20250906081911121.png)



**按下 `Windows + R` 打开运行对话框。**

**输入 `ms-settings:developers` 然后按回车键。**

- 这将打开开发者设置窗口。

**在开发者设置中启用“开发者模式”。**

## 打包发布

创建密钥

```
keytool -genkey -v -keystore $env:USERPROFILE\upload-keystore.jks `
        -storetype JKS -keyalg RSA -keysize 2048 -validity 10000 `
        -alias upload
```

修改android/app/build.gradle.kts

```
plugins {
    id("com.android.application")
    id("kotlin-android")
    id("dev.flutter.flutter-gradle-plugin") // 必须在 Android 和 Kotlin 插件之后应用
}

android {
    namespace = "com.example.zhiyuan_mobile"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }

    kotlinOptions {
        jvmTarget = JavaVersion.VERSION_11.toString()
        incremental = false
    }

    // 加载密钥库配置
    val keystoreProperties = Properties()
    val keystorePropertiesFile = rootProject.file("key.properties")
    if (keystorePropertiesFile.exists()) {
        keystoreProperties.load(FileInputStream(keystorePropertiesFile))
    }

    defaultConfig {
        applicationId = "com.example.zhiyuan_mobile" // 设置唯一的应用 ID
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }

    buildTypes {
        release {
            // 配置签名
            signingConfigs {
                create("release") {
                    keyAlias = keystoreProperties["keyAlias"] as String
                    keyPassword = keystoreProperties["keyPassword"] as String
                    storeFile = keystoreProperties["storeFile"]?.let { file(it) }
                    storePassword = keystoreProperties["storePassword"] as String
                }
            }

            // 使用 release 签名配置
            signingConfig signingConfigs.getByName("release")
        }
    }
}

flutter {
    source = "../.." // 引用 Flutter 源码位置
}

```

修改android/key.properties

```
storePassword=dddd56656
keyPassword=dddd56656
keyAlias=upload
storeFile=C:\Users\root\upload-keystore.jks

```

修改android/src/main/AndroidManifest.xml

```
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.zhiyuan_mobile">

    <!-- 放置所有权限声明 -->
    <uses-permission android:name="android.permission.INTERNET"/>
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE"/>
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE"/>
    <uses-permission android:name="android.permission.CAMERA"/>
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
    <uses-permission android:name="android.permission.RECORD_AUDIO"/>
    <uses-permission android:name="android.permission.BLUETOOTH"/>
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN"/>
    <uses-permission android:name="android.permission.VIBRATE"/>

    <application
        android:label="zhiyuan_mobile"
        android:name="${applicationName}"
        android:icon="@mipmap/ic_launcher">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:taskAffinity=""
            android:theme="@style/LaunchTheme"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:hardwareAccelerated="true"
            android:windowSoftInputMode="adjustResize">
            <meta-data
                android:name="io.flutter.embedding.android.NormalTheme"
                android:resource="@style/NormalTheme"
            />
            <intent-filter>
                <action android:name="android.intent.action.MAIN"/>
                <category android:name="android.intent.category.LAUNCHER"/>
            </intent-filter>
        </activity>

        <meta-data
            android:name="flutterEmbedding"
            android:value="2" />

    </application>

    <!-- 其他配置项，比如处理TEXT数据等 -->
    <queries>
        <intent>
            <action android:name="android.intent.action.PROCESS_TEXT"/>
            <data android:mimeType="text/plain"/>
        </intent>
    </queries>
</manifest>

```



打包发布，实机开启usb调试，

```
关闭“MIUI优化”并重启

打开“USB调试”

开启“通过 USB 安装”

MTP（媒体传输协议）是默认模式。
在某些情况下，即使在 MTP 下也能正常工作

将 USB 配置设置为充电





构建 App Bundle：
flutter build appbundle --release

构建 APK（如果需要）：
flutter build apk --release



flutter install
```

上传github

```
进入你的 GitHub 仓库页面，点击 "Releases" 选项卡。

点击 "Draft a new release"，填写版本号和相关说明。

在 Tag version 字段，输入你希望为这次发布设置的版本号。例如：v1.0.0。

在 Release title 字段，输入版本标题。可以写类似 "Initial release" 或 "Version 1.0" 之类的标题。

在 Describe this release 字段，添加版本描述。这是一个可选的步骤，但建议你简要描述新版本的功能和改进。

在 "Attach binaries" 部分，点击 "Choose a file" 上传你生成的 APK 或 App Bundle 文件。

点击 "Publish release" 完成发布。
```

# 11. 商业技术解决方案

###### 11.1   single-spa的使用 ，创建不基于框架的应用，创建基于react框架的应用，创建基于vue框架的应用，模块联邦，

简单来说，`single-spa` 就是一个 **可以整合多个独立应用的应用**。它将不同的前端应用（每个应用可以是一个单独的单页应用）加载到同一个页面上，并根据路由或其他条件动态切换显示不同的应用。它充当了一个 **“容器”** 或 **“调度器”**，负责协调和管理这些子应用的生命周期。

这样，各个子应用可以独立开发、部署，甚至使用不同的技术栈，但最终用户在浏览器中看到的仍然是一个统一的界面。

###### 11.2   自动化测试，jest的使用，vue-test-utill的使用，react-test-library的使用，cypress的使用，canvas的使用，myCharts的使用，D3.js的使用，three.js的使用，ligthouse的使用，pagetest的使用，devtool的使用，http和cdn针对性能优化做出的优化。阿里cloudbase serverless的使用，web component的使用，webComponent的使用，鸿蒙的使用。





