# Java 面试题知识库网站

纯前端项目：**Vue3 + Vite + Pinia + Vue Router**，无后端、无数据库。
功能：面试题分类浏览（Java基础/集合/多线程/反射/JavaWeb/异常/网络/设计模式/Spring/Hibernate/MyBatis/RabbitMQ/Kafka/Zookeeper/MySQL/Redis/JVM，共 200 道经典题 + 2 篇附录）、模糊搜索（匹配标题 + 答案 + 模块名）、题目详情页（Java 代码高亮）、响应式布局、加载/空态提示。
数据来源：《Java经典面试题及答案(200题)》docx 文档，经脚本解析为结构化数据。

## 一、项目创建步骤

```bash
# 1. 进入项目目录（本项目已创建好，直接进入即可）
cd java-interview-kb

# 2. 安装依赖
npm install

# 3. 本地开发（自动打开 http://localhost:5173）
npm run dev

# 4. 生产构建（输出到 dist/）
npm run build

# 5. 本地预览构建产物
npm run preview
```

> 环境要求：Node.js ≥ 18（推荐 20+）。

## 二、项目结构

```
java-interview-kb/
├── index.html                  # 入口 HTML
├── package.json                # 依赖与脚本
├── vite.config.js              # Vite 配置（部署子路径时改 base）
└── src/
    ├── main.js                 # 应用入口：挂载 Pinia + Router
    ├── App.vue                 # 根组件（导航栏 + 路由出口 + 页脚）
    ├── assets/styles/
    │   └── main.css            # 全局样式（简洁技术风 + 响应式）
    ├── router/
    │   └── index.js            # 路由：/ 首页、/detail/:id 详情页
    ├── stores/
    │   └── questions.js        # Pinia store：列表/搜索/筛选/详情状态
    ├── api/
    │   └── questions.js        # 接口层（★ 替换真实接口的唯一位置）
    ├── data/
    │   └── questionsData.js   # 面试题数据（200 题 + 2 篇附录，源自 docx 解析）
    ├── utils/
    │   └── markdown.js         # 轻量 Markdown 渲染（代码块/列表/粗体）
    ├── components/
    │   ├── NavBar.vue          # 顶部导航：logo + 模块下拉 + 搜索框
    │   └── QuestionCard.vue    # 题目卡片：标题/模块/难度标签
    └── views/
        ├── Home.vue            # 首页：模块筛选条 + 卡片列表 + 状态提示
        └── Detail.vue         # 详情页：答案渲染 + Java 高亮 + 返回按钮
```

## 三、免费云端部署方案

构建产物是纯静态文件（`dist/` 目录），任何静态托管平台都能免费部署。三选一：

### 方案 A：Vercel（推荐，最省事）

1. 准备 GitHub 仓库：把项目推送到 GitHub（`git init && git add . && git commit && git push`）
2. 打开 [vercel.com](https://vercel.com)，用 GitHub 账号登录
3. 点击 **Add New → Project**，导入该仓库
4. 配置保持默认即可（Vercel 自动识别 Vite：构建命令 `npm run build`，输出目录 `dist`）
5. 点击 **Deploy**，1~2 分钟后得到访问链接（形如 `xxx.vercel.app`）
6. 以后每次 `git push` 会自动重新部署

**免费额度**：个人账号免费版 Hobby 计划，100GB 带宽/月，够个人项目长期使用。

### 方案 B：GitHub Pages（已配置好 Actions，每次 push 自动部署）

项目已内置 `.github/workflows/deploy.yml` 工作流：

1. 推送代码到 GitHub 仓库（`git push`）即自动触发构建
2. 工作流执行 `npm ci → npm run build → deploy-pages`，产物发布到 Pages
3. 仓库 **Settings → Pages** 中 Source 选择 **GitHub Actions**（首次需手动启用一次）
4. 1~2 分钟后访问 `https://<用户名>.github.io/java-interview-kb/`

> `vite.config.js` 已设置 `base: './'`（相对路径），GitHub Pages 子路径与根路径部署均兼容，无需额外配置。

### 方案 C：Netlify（拖拽即部署，无需 Git）

1. 先本地构建：`npm run build`
2. 打开 [app.netlify.com/drop](https://app.netlify.com/drop)，把 **dist 文件夹直接拖进去**
3. 立即获得访问链接；如需绑定域名再在设置里配置

**免费额度**：100GB 带宽/月，项目数不限。

> 注意事项：
> - 三个平台免费版都够个人知识库使用；流量超限才需付费
> - GitHub Pages 项目页必须配置 `base`，否则资源 404
> - 部署后建议在域名服务商处把自定义域名 CNAME 到平台

## 四、扩展方向：mock 数据替换为真实接口

当前数据来自 `src/data/questionsData.js`（本地静态数据，200 题）。接入后端时**只改一个文件**：

1. `src/api/questions.js` 中把 `fetchQuestions` / `fetchQuestionById` 改为真实请求：

   ```js
   import axios from 'axios'   // npm install axios

   const api = axios.create({ baseURL: '/api' })

   export async function fetchQuestions() {
     const res = await api.get('/questions')
     return { list: res.data.list, total: res.data.total }
   }

   export async function fetchQuestionById(id) {
     const res = await api.get(`/questions/${id}`)
     return res.data
   }
   ```

2. `vite.config.js` 配置开发代理（避免跨域）：

   ```js
   server: {
     proxy: { '/api': 'http://localhost:8080' }  // 你的后端地址
   }
   ```

3. **store、页面组件、路由零改动** —— 数据契约保持 `{ list, total }` / 单题对象即可。

后端接口约定（每题字段）：`id`、`module`、`title`、`difficulty`（简单/中等/困难）、`answer`（Markdown 子集）。
