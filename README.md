# Cursor 101 · 面向小白的 Cursor 体系化交互教程

> 5 个模块、18+ 课时，从安装到 Composer / MCP / 后台 Agent，
> 一站式带你从「没用过 Cursor」走到「天天离不开 Cursor」。

[English placeholder for future translation]

---

## ✨ 这是什么

一个 **纯前端** 的交互式 Web 教程：

- 📚 **体系化**：按 入门 → 核心 → 工作流 → 进阶 → 实战 五个模块循序渐进
- 🖱️ **可交互**：每节课都内置至少一个练习
  - 键盘快捷键演练（在卡片里真按一下，认就算过）
  - Cmd+K 编辑器模拟（选示例提示词，看模拟"AI 改写"结果）
  - `@` 引用题（选对该用哪种上下文 @）
  - 单选 / 多选小测，含每个选项的解释
  - 提示词模板生成器，一键拷贝
- 💾 **进度自动保存**：完成情况、上次访问位置、小测得分都写入浏览器 `localStorage`
- 🔁 **随访随用**：下次再打开自动从「上次离开的那节课」继续
- 📜 **学习历史**：完整事件流可查（打开课时、完成课时、小测通过/未通过、互动完成、重置）

> 进度只存在你这台浏览器，不上传任何服务器，不需要登录账号。

---

## 🧭 课程大纲

| 模块 | 主题 | 适合谁 |
| --- | --- | --- |
| 1. Cursor 入门 | 它是什么、安装、界面速览 | 完全没装过 |
| 2. AI 核心四件套 | Tab / Cmd+K / Chat / @ / Composer | 装好但不知道怎么用 |
| 3. 高效工作流 | `.cursorrules` / 索引 / 调 Bug / Git 配合 | 想用得更顺手 |
| 4. 进阶能力 | 模型选择 / MCP / 后台 Agent / 隐私 | 想把 Cursor 用到极致 |
| 5. 实战小项目 | 三个跟着做的练习 | 学完想立刻产出 |

---

## 🚀 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 类型检查 + 生产构建到 dist/
npm run build

# 本地预览生产构建
npm run preview
```

要求：**Node.js ≥ 18**（推荐 20+）。

---

## 🛠️ 技术栈

- **Vite 5** + **React 18** + **TypeScript 5**
- **React Router v6**（`HashRouter`，便于部署到 GitHub Pages 子路径）
- **Tailwind CSS 3**（自定义深色主题 + 自研轻量 Markdown 渲染）
- **localStorage** 持久化（无后端，零成本部署）

> 整个项目无运行时后端、无第三方接口调用，所有 AI 交互都是 **模拟** 的预设响应，可以放心离线使用。

---

## 🌐 部署

### 方式 1：Vercel / Netlify / Cloudflare Pages（推荐）

1. Fork / 推送本仓库到你的 GitHub
2. 在平台上 New Project，选这个仓库
3. Build Command：`npm run build`，Output Directory：`dist`
4. 一键部署完成

### 方式 2：GitHub Pages（仓库内已配置好）

仓库里已经带了 `.github/workflows/deploy-pages.yml`，**合并到 `main` 之后会自动构建并发布**，你只需要在仓库里启用一次 Pages：

1. 打开仓库 → **Settings → Pages**
2. **Build and deployment → Source** 选择 **"GitHub Actions"**（不是默认的 "Deploy from a branch"）
3. 保存即可

第一次合并到 `main` 后，到 **Actions** 标签页看 "Deploy to GitHub Pages" 这个 workflow 跑完，站点就上线了。默认地址：

```
https://<你的 GitHub 用户名>.github.io/cursor-101/
```

因为应用使用 `HashRouter` + 相对路径 `base: "./"`，所以无论部署在根路径还是子路径都能正常工作。

### 方式 3：任意静态托管

`dist/` 目录就是一个完整的静态站点，可以直接扔到对象存储、Nginx、IIS、任何静态服务器上。

---

## 📂 目录结构

```
src/
├── components/        交互组件（Quiz / ShortcutDrill / CmdKDemo / MentionPicker / PromptBuilder ...）
├── data/curriculum.ts 全部课程内容（模块、课时、互动块）
├── lib/               localStorage、工具函数（快捷键解析、时间格式化）
├── pages/             Home / Courses / Lesson / History / About
├── state/             ProgressContext（进度与历史的全局状态）
├── types/             课程数据类型
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🤝 想扩充课程？

所有教程内容都在 `src/data/curriculum.ts` 里，结构很直观：

- 一个 `Module` 含多个 `Lesson`
- 一个 `Lesson` 由若干 `LessonBlock` 组成：
  - `md` – 普通 Markdown
  - `callout` – 提示框（tip / warn / info）
  - `quiz` – 单选 / 多选
  - `shortcut` – 快捷键演练
  - `cmdk` – Cmd+K 模拟
  - `mention` – `@` 引用选择
  - `prompt` – 提示词模板生成器

加新课只需要往 `curriculum` 数组里加节点 —— 无需写 React 组件。

---

## 📄 License

MIT。文档与课程文字部分以 CC-BY 4.0 共享，欢迎二次创作。
