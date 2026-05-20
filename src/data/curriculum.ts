import type { Module } from "@/types";

/**
 * Cursor 101 体系化教程
 * 共 5 个模块，约 18 个课时，覆盖从安装到进阶实战的完整路径。
 * 设计原则：
 * - 每节课时控制在 5~12 分钟可读完
 * - 每节课至少包含一个交互（小测 / 快捷键演练 / 模拟 / 提示词练习）
 * - 难度循序渐进，新概念出现处都给"为什么"和"什么时候用"
 */
export const curriculum: Module[] = [
  {
    id: "m1-getting-started",
    title: "Cursor 入门",
    subtitle: "5 分钟搞懂 Cursor 是什么，为什么值得用",
    emoji: "🚀",
    difficulty: "入门",
    lessons: [
      {
        id: "l1-what-is-cursor",
        title: "什么是 Cursor？和 VS Code 有什么不同？",
        summary: "把 Cursor 理解成「会写代码的 VS Code」。",
        estMinutes: 6,
        blocks: [
          {
            kind: "md",
            id: "intro",
            content: `## 一句话定义

**Cursor 是一个把 AI 内建进编辑器的代码工具。** 你可以把它想象成：

> 一个长得几乎和 VS Code 一模一样的编辑器，但它「会读你的代码、能和你对话、还能直接帮你改代码」。

## 它解决了什么问题？

- 写代码的时候不用再「在浏览器和编辑器之间来回切换查资料」
- 改老代码、补测试、重构这些「枯燥但必须做」的事，可以一句话让 AI 干
- 看不懂别人的代码？直接选中，问它「这段在干嘛？」

## 它没有改变什么？

- 你的项目结构、依赖、运行方式 **完全和原来一样**，Cursor 只是一个编辑器
- VS Code 的扩展、设置、快捷键基本都能继续用
- 不联网也能写代码，只是 AI 功能不可用而已`,
          },
          {
            kind: "callout",
            id: "callout-1",
            tone: "tip",
            title: "适合谁？",
            body:
              "完全没接触过 AI 编程工具的开发者、产品经理、运营、学生、研究者——任何会用文件夹和文本编辑器的人都能上手。",
          },
          {
            kind: "quiz",
            id: "q1",
            question: "下列哪一项最准确地描述了 Cursor？",
            options: [
              { id: "a", text: "一个全新的、和 VS Code 完全无关的 IDE", explanation: "它其实基于 VS Code 修改而来。" },
              {
                id: "b",
                text: "一个内建 AI 能力的代码编辑器，长得像 VS Code",
                correct: true,
                explanation: "正确！Cursor 是 VS Code 的 fork，深度整合了 AI。",
              },
              { id: "c", text: "一个浏览器插件，需要配合 ChatGPT 使用", explanation: "Cursor 是桌面应用，不是插件。" },
              { id: "d", text: "一个命令行工具", explanation: "它有图形界面，是桌面编辑器。" },
            ],
          },
        ],
      },
      {
        id: "l2-install",
        title: "安装与首次启动",
        summary: "下载、登录、迁移 VS Code 配置，三步完成。",
        estMinutes: 5,
        blocks: [
          {
            kind: "md",
            id: "steps",
            content: `## 三步装好

1. 打开 [cursor.com](https://cursor.com)，点击 **Download**，选择你的系统（macOS / Windows / Linux）。
2. 安装包不大，几十 MB，装完直接打开。
3. 首次启动会引导你 **登录账号**（推荐用 Google 或 GitHub 一键登录）。

## 把 VS Code 的"家当"搬过来

首次启动时 Cursor 会问你：

- 要不要 **导入 VS Code 的扩展、主题、快捷键、设置**？
- 选 "Use Extensions"，几秒钟之后你的编辑器看起来就和原来 VS Code 一样了。

## 选模式

Cursor 会让你选 **键位风格**：
- **Default**：和 VS Code 一致，老用户首选
- **Vim**：习惯 Vim 的人选这个
- **Emacs / Jetbrains**：按习惯选

> 不确定？选 Default，之后随时可以在设置里改。`,
          },
          {
            kind: "callout",
            id: "tip-account",
            tone: "info",
            title: "免费版够用吗？",
            body:
              "对学习和小项目，免费版已经能体验所有核心功能（每月有用量额度）。等你确定真的离不开它，再考虑订阅 Pro。",
          },
          {
            kind: "quiz",
            id: "q-install",
            question: "如果你之前一直在用 VS Code，迁移到 Cursor 最推荐的做法是？",
            options: [
              {
                id: "a",
                text: "卸载 VS Code，重新一个个手动配置 Cursor",
                explanation: "完全没必要这样痛苦。",
              },
              {
                id: "b",
                text: "在首次启动时选择「导入 VS Code 扩展和设置」",
                correct: true,
                explanation: "对！Cursor 内置了一键迁移。",
              },
              {
                id: "c",
                text: "只用 Cursor 自带的功能，不装任何扩展",
                explanation: "扩展可以照常用，没必要放弃。",
              },
            ],
          },
        ],
      },
      {
        id: "l3-ui-tour",
        title: "界面速览：5 个你必须认识的区域",
        summary: "10 秒认全 Cursor 的窗口布局。",
        estMinutes: 5,
        blocks: [
          {
            kind: "md",
            id: "tour",
            content: `## 把窗口分成 5 块来看

1. **左边活动栏（Activity Bar）**：切换文件树、搜索、Git、扩展
2. **中间编辑区（Editor）**：你写代码、AI 直接在这里改代码
3. **底部面板（Panel）**：终端、问题、输出、调试控制台
4. **右上 AI 面板（Chat / Composer）**：和 AI 对话、让它做大改动的地方
5. **顶部命令栏（Command Palette）**：用 \`Ctrl/Cmd+Shift+P\` 调出，几乎所有功能都能在这搜到

## 记不住怎么办？

每次想做什么，但不知道菜单在哪：

- 按一下 **\`Ctrl/Cmd+Shift+P\`**，搜你想做的事的中文/英文关键字。
- 90% 的功能你都不需要记菜单，搜就完事了。`,
          },
          {
            kind: "shortcut",
            id: "drill-palette",
            title: "试试命令面板",
            description: "按下你系统的快捷键，把命令面板调出来。Mac 是 ⌘+Shift+P，Windows/Linux 是 Ctrl+Shift+P。",
            combo: "mod+shift+p",
            successText: "👍 命令面板是 Cursor 里最该形成肌肉记忆的快捷键。",
          },
        ],
      },
    ],
  },

  {
    id: "m2-ai-core",
    title: "AI 核心四件套",
    subtitle: "Tab / Cmd+K / Chat / @ 引用，掌握了它们就掌握了 80% 的 Cursor",
    emoji: "🤖",
    difficulty: "入门",
    lessons: [
      {
        id: "l1-tab",
        title: "Tab 自动补全：最容易被低估的功能",
        summary: "按一下 Tab，AI 就能猜出你想写什么。",
        estMinutes: 5,
        blocks: [
          {
            kind: "md",
            id: "tab-intro",
            content: `## 它和「老式自动补全」有什么不同？

普通编辑器的补全只能猜「单词」或「变量名」。Cursor 的 Tab 能：

- 猜接下来 **几行甚至十几行** 的代码
- 根据你刚刚写的注释，**直接生成对应实现**
- 在文件中 **跳着补全**：刚改了一处，光标会自动跳到下一处需要同步修改的地方

## 用法

- 看到灰色的「幽灵文本」？按 **Tab** 接受
- 不想要？继续打字或按 **Esc** 忽略
- 只想要其中一部分？按 **Ctrl+→** 一段段接受

## 一个对小白来说最划算的练习

在新建文件里写一行注释：

\`\`\`js
// 写一个函数，接收一个字符串数组，返回去重后的结果
\`\`\`

然后按下回车——往往整段函数就被 AI 写出来了。`,
          },
          {
            kind: "shortcut",
            id: "drill-tab",
            title: "练习：按 Tab 接受补全",
            description: "在真正的 Cursor 编辑器里，当出现灰色幽灵文字时，按 Tab 接受。这里我们就先来按一下 Tab 感受一下吧。",
            combo: "tab",
          },
          {
            kind: "quiz",
            id: "q-tab",
            question: "下列关于 Tab 自动补全的描述，正确的是？（多选）",
            multi: true,
            options: [
              {
                id: "a",
                text: "可以基于注释直接生成函数",
                correct: true,
                explanation: "这是它最甜的用法之一。",
              },
              {
                id: "b",
                text: "只能补全一个变量名",
                explanation: "它能补全多行甚至跨函数的内容。",
              },
              {
                id: "c",
                text: "能根据当前文件上下文跳到下一处需要修改的位置",
                correct: true,
                explanation: "这就是 Cursor Tab 的「跳跃式补全」。",
              },
              {
                id: "d",
                text: "Esc 可以拒绝当前的补全建议",
                correct: true,
              },
            ],
          },
        ],
      },
      {
        id: "l2-cmdk",
        title: "Cmd+K：选中代码，让它就地改",
        summary: "想改局部代码？选中 → Cmd+K → 说一句中文。",
        estMinutes: 7,
        blocks: [
          {
            kind: "md",
            id: "cmdk-intro",
            content: `## 什么场景用 Cmd+K？

- 写了一段又长又乱的函数，想 **重构**
- 接到一个 Bug，知道大概在哪几行，想 **直接修**
- 想 **加注释 / 加类型 / 加日志 / 改命名**
- 不想跳出当前位置去问 AI

## 怎么用？

1. 在编辑器里 **选中一段代码**（也可以不选，光标停在某行）
2. 按 **\`Ctrl/Cmd+K\`**
3. 输入一句话，比如「把这段加上中文注释」「改成 async/await」
4. AI 会原地给出 diff，你按 **Accept** 接受，或 **Reject** 拒绝

## 黄金法则

- **指令越具体效果越好**：不要说"优化一下"，说"把 for 循环改成 map，并加上 TypeScript 类型"
- **一次只做一件事**：复杂改动拆成多步比一次塞一大段更可靠`,
          },
          {
            kind: "cmdk",
            id: "cmdk-demo",
            title: "亲手试一试 Cmd+K（模拟）",
            initialCode: `function getUsers(list) {
  var result = []
  for (var i = 0; i < list.length; i++) {
    if (list[i].active == true) {
      result.push(list[i])
    }
  }
  return result
}`,
            examplePrompts: [
              "改成 ES6 箭头函数和 filter",
              "添加 TypeScript 类型",
              "加上中文 JSDoc 注释",
            ],
            responses: [
              {
                match: "filter",
                result: `const getUsers = (list) => list.filter((u) => u.active);`,
                note: "用 filter 一行解决，可读性大幅提升。",
              },
              {
                match: "typescript",
                result: `interface User {
  active: boolean;
  [key: string]: unknown;
}

function getUsers(list: User[]): User[] {
  return list.filter((u) => u.active === true);
}`,
                note: "类型补齐后，IDE 会主动帮你发现错误。",
              },
              {
                match: "类型",
                result: `interface User {
  active: boolean;
  [key: string]: unknown;
}

function getUsers(list: User[]): User[] {
  return list.filter((u) => u.active === true);
}`,
              },
              {
                match: "注释",
                result: `/**
 * 从用户列表中筛选出仍处于激活态的用户。
 * @param list 原始用户列表
 * @returns 仅包含 active=true 的用户
 */
function getUsers(list) {
  return list.filter((u) => u.active === true);
}`,
                note: "顺手就把过时的 var / == 也改掉了。",
              },
            ],
          },
          {
            kind: "callout",
            id: "callout-cmdk-pitfall",
            tone: "warn",
            title: "别让 Cmd+K 改太大块代码",
            body:
              "选中 200 行让它一次性「优化」，结果通常不好。Cmd+K 适合「小而准」的局部改动，大改动用 Chat 或 Composer。",
          },
        ],
      },
      {
        id: "l3-chat",
        title: "Chat 面板：和你的代码聊天",
        summary: "右边那个聊天框，是你和代码库的对话窗口。",
        estMinutes: 6,
        blocks: [
          {
            kind: "md",
            id: "chat-intro",
            content: `## Chat 适合做什么？

- **理解代码**："这个函数在干什么？为什么用 setTimeout？"
- **写新东西**："帮我写一个分页 Hook，要支持无限滚动"
- **找 Bug 思路**："这里报 undefined，可能的原因有哪些？"
- **学技术概念**："简单解释一下 React Suspense"

## 三个细节决定 Chat 效果

1. **先指明上下文**：用 \`@文件名\` / \`@文件夹\` 告诉它去看哪里
2. **明确你的角色和目标**："我是后端新手，正在写 Node.js 服务"
3. **要它先列方案、再写代码**：避免一上来就糊一大段代码`,
          },
          {
            kind: "shortcut",
            id: "drill-chat",
            title: "调出 Chat 面板",
            description: "Cursor 里的 Chat 默认快捷键是 ⌘/Ctrl + L。按一下试试。",
            combo: "mod+l",
            successText: "👌 ⌘+L 是接下来最常按的键之一。",
          },
        ],
      },
      {
        id: "l4-mention",
        title: "@ 引用：告诉 AI「该看哪里」",
        summary: "Chat 里的 @ 是 Cursor 最强大的「上下文开关」。",
        estMinutes: 7,
        blocks: [
          {
            kind: "md",
            id: "mention-intro",
            content: `## 为什么必须学会 @？

AI 不会自动知道你项目里所有文件。给它精准的 **上下文**，回答质量翻倍。

## 常用 @ 选项

- **@File**：把某个文件完整作为参考
- **@Folder**：把整个文件夹的结构 / 关键内容当上下文
- **@Code**：引用一段具体代码（精确到符号）
- **@Docs**：使用 Cursor 内置的官方文档库（React / Next.js / Tailwind…）
- **@Web**：让 AI 联网搜索最新资料
- **@Git**：引用某次提交 / diff
- **@Codebase**：让 AI 自己在整个代码库里搜索相关内容

## 一个心智模型

> 你越是把"它该看哪里"提前指出来，它就越像一个真正的同事。`,
          },
          {
            kind: "mention",
            id: "mention-pick-1",
            title: "选一选：该用哪个 @？",
            question:
              "你想让 AI「按照官方 React 18 的写法」写一个新组件，应该用哪个 @？",
            candidates: [
              { id: "file", label: "@File", desc: "引用单个文件" },
              { id: "folder", label: "@Folder", desc: "引用整个文件夹" },
              { id: "web", label: "@Web", desc: "联网搜索" },
              {
                id: "docs",
                label: "@Docs",
                desc: "Cursor 内置的官方文档（React、Next.js 等）",
              },
              { id: "git", label: "@Git", desc: "引用某次提交 / diff" },
            ],
            correct: ["docs"],
            explanation:
              "@Docs 直接挂载 Cursor 维护的官方文档索引，最稳。@Web 也行但慢且不稳定。",
          },
          {
            kind: "mention",
            id: "mention-pick-2",
            title: "再来一题：让 AI 看「整个 src/components」目录",
            question: "你想让 AI 通览 src/components 下所有组件再回答问题，最合适的 @？",
            candidates: [
              { id: "file", label: "@File", desc: "引用单个文件" },
              { id: "folder", label: "@Folder", desc: "引用整个文件夹" },
              { id: "code", label: "@Code", desc: "引用一段代码" },
              { id: "codebase", label: "@Codebase", desc: "让 AI 自己在整个代码库里搜索" },
            ],
            correct: ["folder"],
            explanation:
              "@Folder 适合让 AI 看一个明确的子目录；@Codebase 适合不知道在哪、让它自己找。",
          },
        ],
      },
      {
        id: "l5-composer",
        title: "Composer / Agent：多文件改动一气呵成",
        summary: "想新建一个功能、跨多个文件改？把它交给 Composer。",
        estMinutes: 8,
        blocks: [
          {
            kind: "md",
            id: "composer-intro",
            content: `## 一句话区别

| 工具 | 适合做什么 |
| --- | --- |
| **Tab** | 写下一行 / 下一段 |
| **Cmd+K** | 改当前文件的一小块 |
| **Chat** | 问问题、要片段 |
| **Composer (Agent)** | **跨多个文件**新增功能、重构、迁移 |

## 怎么用 Composer？

1. 打开 Composer（侧边栏里的 Composer / Agent 按钮）
2. 写一个 **目标**："给项目加一个用户登录页：路由 /login，表单含邮箱+密码，提交后调用 /api/login，登录成功后跳转 /dashboard"
3. **附上上下文**：用 @ 引用相关文件夹、设计文档、API schema
4. Composer 会：
   - 先想方案（如果开启了 Plan 模式）
   - 自动新建 / 修改多个文件
   - 给你完整 diff，让你逐个 Accept / Reject

## 给小白的三条铁律

1. **目标越具体越好**，但 **不要让它一次做太多**——比如同时做"加登录"和"重构状态管理"，就分两次跑
2. **每一步都看 diff**，不要无脑接受
3. **跑完后立刻提交一次 Git**，方便随时回滚`,
          },
          {
            kind: "callout",
            id: "callout-agent",
            tone: "tip",
            title: "学习路径建议",
            body:
              "新手前两周，主力工具用 Tab + Cmd+K + Chat 就够了。Composer 是一个「放大器」，等你对项目结构有把握后再用，效果最好。",
          },
          {
            kind: "quiz",
            id: "q-composer",
            question: "下列哪个任务最适合交给 Composer（Agent）？",
            options: [
              {
                id: "a",
                text: "把当前文件的 var 全部改成 const",
                explanation: "这是 Cmd+K 的活。",
              },
              {
                id: "b",
                text: "在这个函数里补一句日志",
                explanation: "Tab 或 Cmd+K 都行。",
              },
              {
                id: "c",
                text: "新增一个 /settings 页面，含路由、组件、API、状态管理多文件改动",
                correct: true,
                explanation: "典型的多文件、有结构的任务，正是 Composer 的舞台。",
              },
              {
                id: "d",
                text: "问 AI 「什么是闭包」",
                explanation: "这是 Chat 的活。",
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "m3-workflow",
    title: "高效工作流",
    subtitle: "从「会用」到「天天用」，工作流是关键",
    emoji: "🛠️",
    difficulty: "进阶",
    lessons: [
      {
        id: "l1-rules",
        title: ".cursorrules：让 AI 永远懂你项目的规矩",
        summary: "项目根目录的一个文件，能让 AI 写出风格统一的代码。",
        estMinutes: 7,
        blocks: [
          {
            kind: "md",
            id: "rules-intro",
            content: `## .cursorrules 是什么？

在项目根目录建一个文件叫 \`.cursorrules\`（无后缀），里面用自然语言告诉 AI：

- 用什么语言 / 框架 / 库
- 偏好哪种代码风格
- 哪些做法绝对不要
- 命名 / 注释 / 错误处理 / 测试的约定

每次 Chat、Composer、Cmd+K 都会自动把这份规则带上。

## 一个最小但管用的示例

\`\`\`
你是这个项目的资深开发者。请遵守：

技术栈：TypeScript 5、React 18、Tailwind CSS、Vite。
风格：
- 函数组件 + Hooks，禁止使用 class 组件
- 所有新文件加上文件顶部一行中文用途注释
- 错误处理使用 try/catch 并打印结构化日志，不要静默 catch
- 不要引入未在 package.json 中声明的依赖
- 与现有目录结构保持一致，不要随意新建顶层目录
回答：先用 2-3 行总结你打算做什么，再贴代码。
\`\`\`

## 写好规则的三条经验

1. **写"不要做什么"比"要做什么"更省心**：AI 默认就会做"对"的事，但很容易跑偏
2. **越具体越好**：与其说"代码要清晰"，不如说"每个函数不超过 40 行"
3. **跟项目一起演进**：上线一个新约定就追加一条`,
          },
          {
            kind: "prompt",
            id: "rules-prompt",
            title: "动手：组装一份属于你的 .cursorrules 起手式",
            description:
              "选择适合你项目的选项，下面会自动生成一份可粘贴的 .cursorrules 模板。",
            slots: [
              {
                id: "lang",
                label: "主要语言",
                placeholder: "TypeScript",
                options: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "Java"],
              },
              {
                id: "framework",
                label: "主要框架",
                placeholder: "React",
                options: ["React", "Vue", "Next.js", "Express", "FastAPI", "Spring Boot", "无 / 纯脚本"],
              },
              {
                id: "style",
                label: "代码风格偏好",
                placeholder: "简洁、可读优先",
                options: ["简洁、可读优先", "类型严格优先", "性能优先", "和现有代码保持一致"],
              },
              {
                id: "ban",
                label: "禁止行为",
                placeholder: "禁止引入未声明的依赖",
                options: [
                  "禁止引入未声明的依赖",
                  "禁止使用 any 类型",
                  "禁止静默 catch",
                  "禁止修改与本任务无关的文件",
                ],
              },
            ],
            template: `你是本项目的资深开发者，请严格遵守：

- 主要语言：{lang}
- 主要框架：{framework}
- 代码风格：{style}
- 硬性约束：{ban}

回答规范：
1. 先用 2-3 行总结你的方案；
2. 再贴出修改 / 新增代码；
3. 涉及多文件改动时，先列文件清单。`,
            tips: [
              "项目越大，规则越值得花时间打磨。",
              "可以把团队的 Code Review 规范直接复制进来。",
              "规则不是越多越好，太长 AI 反而会忽略某些条目。",
            ],
          },
        ],
      },
      {
        id: "l2-indexing",
        title: "代码库索引：让 AI 真正「认识」你的项目",
        summary: "Cursor 会把你的代码做向量索引，问问题前先确认它索引完了。",
        estMinutes: 5,
        blocks: [
          {
            kind: "md",
            id: "indexing",
            content: `## 索引是什么？

Cursor 后台会对你打开的项目做一次 **代码向量索引**：

- 这样你说 "在哪里处理了支付？" 时，它能去整个代码库里找相关文件
- @Codebase 才会真正好用

## 怎么知道索引好了没？

- 打开 **设置 → Features → Codebase Indexing**
- 看见进度条或 "Synced" 就 OK
- 大项目第一次索引可能要几分钟，之后是增量更新

## 给小白的三条建议

1. **不要把 node_modules / dist 等大目录扔进去**：用 \`.cursorignore\` 排除
2. 新克隆的项目，打开后 **等索引完再开始大量提问**
3. 公司内网项目可以打开 **Privacy Mode**，代码就不会被发送到云端用于训练`,
          },
          {
            kind: "callout",
            id: "ignore",
            tone: "info",
            title: ".cursorignore 怎么写？",
            body:
              "写法和 .gitignore 一样。常见会排除 node_modules、dist、build、coverage、*.lock、大体积资源目录等。",
          },
        ],
      },
      {
        id: "l3-debug",
        title: "用 Cursor 调 Bug 的标准流程",
        summary: "把错误信息、相关文件一并丢给它，比自己 Google 快 10 倍。",
        estMinutes: 6,
        blocks: [
          {
            kind: "md",
            id: "debug",
            content: `## 推荐流程（5 步）

1. **复现错误** —— 终端 / 浏览器控制台拿到完整报错堆栈
2. **打开 Chat**（⌘/Ctrl+L），新开一个会话
3. **粘贴报错**，并 @ 引用相关文件 / 函数
4. 问："这个错可能的原因有哪些？请按可能性从高到低列出，先不要改代码"
5. 选你觉得最对的方向，再让它给修改方案

## 写 Bug 提示词的模板

> 我在做 X。我看到的报错是：[贴报错]。
> 相关代码：@FileA @FileB。
> 我已经尝试过：[列出你做过的事]。
> 请先分析可能原因，再给出最小改动的修复方案。

## 一个反例

> "我这报错了，帮我修一下" + 一张截图。
>
> ❌ 缺上下文、缺尝试过的事，AI 只能瞎猜。`,
          },
          {
            kind: "prompt",
            id: "debug-prompt",
            title: "练习：写一段合格的调 Bug 提示词",
            description: "填一下，下面会拼一段你可以直接复制进 Chat 的提示词。",
            slots: [
              {
                id: "goal",
                label: "我正在做什么",
                placeholder: "实现登录页表单提交",
              },
              {
                id: "error",
                label: "我看到的错误",
                placeholder: "TypeError: Cannot read properties of undefined (reading 'email')",
              },
              {
                id: "files",
                label: "相关文件（用空格分隔，加 @）",
                placeholder: "@src/pages/Login.tsx @src/api/auth.ts",
              },
              {
                id: "tried",
                label: "我已经尝试过",
                placeholder: "检查了网络请求是 200；console.log 表单值是有的",
              },
            ],
            template: `我正在做：{goal}。

我看到的错误：
{error}

相关代码：{files}

我已经尝试过：{tried}

请按可能原因从高到低列出 3 个怀疑点，先不要直接改代码；之后再给最小改动的修复方案。`,
            tips: [
              "先要分析、再要代码 → 命中率更高。",
              "提示词里写「最小改动」可以避免它顺手重构。",
            ],
          },
        ],
      },
      {
        id: "l4-git",
        title: "和 Git 一起用：随时回滚是底气",
        summary: "AI 越能干，越要养成「先提交再让它改」的习惯。",
        estMinutes: 4,
        blocks: [
          {
            kind: "md",
            id: "git",
            content: `## 黄金安全网

> **每次让 Composer / 大改动之前：先 \`git commit\`。**

哪怕 commit message 就一个 "wip"，也比改炸了之后想恢复要强一万倍。

## Cursor 帮你做的事

- **Source Control 面板**（左侧那个分叉图标）一切照旧
- 选中改动的 hunk，可以用 Cmd+K 让 AI 写 commit message
- Chat 里可以 \`@Git\` 引用某次提交，让 AI 分析它做了什么

## 一个推荐的小习惯

每跑完一次 Composer，看一眼 \`git diff\`，自己**逐文件确认**一遍，再决定提交。`,
          },
          {
            kind: "callout",
            id: "callout-git",
            tone: "warn",
            title: "千万别跳过的安全步骤",
            body:
              "永远不要在「未提交的脏工作区」上跑大改动。一旦 AI 改坏，没有 Git 历史就只能哭。",
          },
        ],
      },
    ],
  },

  {
    id: "m4-advanced",
    title: "进阶能力",
    subtitle: "MCP、后台 Agent、自定义模型——把 Cursor 用成你的副驾驶",
    emoji: "✨",
    difficulty: "高级",
    lessons: [
      {
        id: "l1-models",
        title: "选模型：什么时候用 Claude，什么时候用 GPT？",
        summary: "不同模型有不同人格和长处，按任务挑。",
        estMinutes: 6,
        blocks: [
          {
            kind: "md",
            id: "models",
            content: `## 在哪里切？

Chat / Composer 输入框旁边都有一个 **模型下拉**。点开就能切。

## 三类任务的经验法则

| 任务类型 | 偏好模型族 | 理由 |
| --- | --- | --- |
| **大段代码改写 / 重构 / 多文件 agentic** | Claude 系列 | 长上下文稳，按指令做事，diff 干净 |
| **抽象设计 / 概念解释 / 算法推导** | GPT 系列 | 表达组织好，推理强 |
| **快速补全 / 小问答** | 小快模型（Auto 即可） | 省额度，响应快 |

## 一条小白可以记一辈子的建议

> 不知道选谁？**先用 Auto。** 真的不爽再手动切。

## 自定义 API Key？

如果你已经有了 OpenAI / Anthropic 自己的 API key，可以在设置里填进去，会优先使用你的额度。`,
          },
        ],
      },
      {
        id: "l2-mcp",
        title: "MCP：把外部工具接进 Cursor",
        summary: "Model Context Protocol 让 AI 可以调用你授权的真实工具。",
        estMinutes: 7,
        blocks: [
          {
            kind: "md",
            id: "mcp",
            content: `## MCP 是什么？

**Model Context Protocol** 是一个开放协议，允许 Cursor 里的 AI **调用外部工具**：

- 查数据库
- 调内部 API
- 操作你的浏览器、Figma、Notion、Linear...

## 一个画面感

启用一个 Postgres 的 MCP 之后，你可以在 Chat 里说：

> "看看 users 表最近 7 天新注册用户的留存率"

AI 会真的去连数据库、执行 SQL、返回结果。

## 怎么开始？

1. 打开 **设置 → MCP → Add new global MCP server**
2. 粘贴你想接入的 MCP server 配置（社区有大量现成的）
3. 重启 Cursor，Chat 里 @ 就能看到新工具

## 给小白的安全提醒

- **只接你信任的 MCP server**
- **生产数据库别给写权限**
- 第一次跑某个工具时，看清它要做什么再点确认`,
          },
          {
            kind: "callout",
            id: "callout-mcp",
            tone: "info",
            title: "现在不学也没关系",
            body:
              "MCP 是为「真的有外部系统要连」的人准备的。前期只用 Tab/Cmd+K/Chat 就能让你产出翻倍，等场景出现再回来学。",
          },
        ],
      },
      {
        id: "l3-cloud-agent",
        title: "后台 Agent：让 AI 在云端帮你跑任务",
        summary: "把任务派给一个住在云端的 Cursor，它会自己干完。",
        estMinutes: 6,
        blocks: [
          {
            kind: "md",
            id: "cloud",
            content: `## 它是什么？

后台 Agent（Cloud Agent）会在 **远程虚拟机** 里克隆你的仓库、按你的指令完成任务、并把改动作为 **PR** 提交回来。

## 一个真实场景

- 你正在开会、出门、下班
- 临时想到 "把 README 翻译成英文" / "升级 React 到 19"
- 在 Cursor 里发起一个后台 Agent 任务，关掉电脑就走
- 回来时，PR 已经在仓库里等你 Review

## 怎么用？

1. 打开 Cursor → 顶部菜单或网页端 \`cursor.com/agents\`
2. 选一个仓库 → 输入任务描述
3. 等它跑完，去 GitHub / GitLab 看 PR

## 适合 / 不适合

✅ 适合：明确的、独立的、能自动验证（lint / test）的任务
❌ 不适合：含糊的探索性需求、需要频繁与人对话的设计`,
          },
        ],
      },
      {
        id: "l4-privacy",
        title: "隐私模式与数据安全",
        summary: "怕代码被用来训练？打开 Privacy Mode 就好。",
        estMinutes: 4,
        blocks: [
          {
            kind: "md",
            id: "privacy",
            content: `## 你需要知道的两件事

1. **Privacy Mode**（隐私模式）打开后，Cursor 保证你的代码 **不会被存储用于模型训练**。
2. 即便在普通模式下，调用 AI 仍然需要把相关代码 **临时发送** 给模型服务方处理。

## 怎么打开？

设置 → **General → Privacy Mode** → Enabled。

## 对公司 / 团队的建议

- 在 \`.cursorignore\` 里排除涉密目录、密钥目录、客户数据导出文件
- 团队订阅可以集中开启隐私模式
- 永远不要把 \`.env\`、密钥、证书提交进 Cursor 索引的目录`,
          },
        ],
      },
    ],
  },

  {
    id: "m5-practice",
    title: "实战小项目",
    subtitle: "三个能跟着做完的练习，把所学串起来",
    emoji: "🎯",
    difficulty: "进阶",
    lessons: [
      {
        id: "l1-todo",
        title: "实战 1：用 Cursor 5 分钟做一个 Todo 应用",
        summary: "从空文件夹到能跑起来的 HTML+JS 小应用。",
        estMinutes: 8,
        blocks: [
          {
            kind: "md",
            id: "todo",
            content: `## 任务设定

做一个最简单的纯前端 Todo：

- 单个 \`index.html\`
- 能添加、勾选、删除
- 数据存 localStorage
- 不引入任何框架

## 步骤

1. 新建空文件夹 → 用 Cursor 打开
2. 新建 \`index.html\`
3. 在文件顶部写注释，按 Tab 让它生成骨架：

\`\`\`html
<!-- 一个最简单的 Todo 应用：纯 HTML+CSS+JS，数据持久化用 localStorage -->
\`\`\`

4. 哪里不顺手 → 选中那块 → **Cmd+K** 说一句中文
5. 想加深色模式 → Chat 里说 "为现在的 HTML 加一个深色主题切换按钮"

## 验收

- 双击 \`index.html\` 就能用
- 刷新页面后 Todo 还在
- 你能向同伴一句话讲清这个项目用了什么 AI 操作`,
          },
          {
            kind: "callout",
            id: "callout-todo",
            tone: "tip",
            title: "做完别忘记总结",
            body:
              "回头想想：哪一步用 Tab 最爽？哪一步 Cmd+K 让你少打了几十行？这就是属于你的「肌肉记忆」。",
          },
        ],
      },
      {
        id: "l2-refactor",
        title: "实战 2：让 AI 帮你重构一段老代码",
        summary: "用一段「教材级」的烂代码体会 Cmd+K 的威力。",
        estMinutes: 7,
        blocks: [
          {
            kind: "md",
            id: "refactor",
            content: `## 步骤

1. 新建文件 \`legacy.js\`，把下面这段复制进去：

\`\`\`js
function doStuff(arr) {
  var x = []
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] != null) {
      if (arr[i].active == true) {
        x.push(arr[i].name)
      }
    }
  }
  return x
}
\`\`\`

2. 全选 → 按 **Cmd/Ctrl+K** → 输入：「改成 ES6 箭头函数 + filter/map，加 TS 类型，加中文 JSDoc」
3. 看 diff，按 Accept
4. 再选中重构后的代码 → Cmd+K → "写 3 个 Jest 单元测试"

## 你会收获什么？

- 体会到 **同一段代码可以被多次"再加工"**
- 学会把"重构"和"补测试"拆成两步，而不是一句话让 AI 全干`,
          },
          {
            kind: "cmdk",
            id: "cmdk-refactor",
            title: "再练一次：选中下面这段，用 Cmd+K 改写",
            initialCode: `function doStuff(arr) {
  var x = []
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] != null) {
      if (arr[i].active == true) {
        x.push(arr[i].name)
      }
    }
  }
  return x
}`,
            examplePrompts: [
              "改成 ES6 + filter/map，加 TS 类型，加中文 JSDoc",
              "为这个函数补 3 个 Jest 测试",
              "把命名 doStuff 改成更清晰的英文名",
            ],
            responses: [
              {
                match: "filter",
                result: `interface Item {
  name: string;
  active: boolean;
}

/**
 * 从列表中筛出仍激活的项的名字。
 */
const getActiveNames = (arr: (Item | null | undefined)[]): string[] =>
  arr.filter((x): x is Item => !!x && x.active).map((x) => x.name);`,
              },
              {
                match: "jest",
                result: `describe("getActiveNames", () => {
  it("返回 active 项的名字", () => {
    expect(getActiveNames([
      { name: "a", active: true },
      { name: "b", active: false },
    ])).toEqual(["a"]);
  });
  it("忽略 null / undefined", () => {
    expect(getActiveNames([null, undefined, { name: "x", active: true }])).toEqual(["x"]);
  });
  it("空数组返回空", () => {
    expect(getActiveNames([])).toEqual([]);
  });
});`,
              },
              {
                match: "测试",
                result: `describe("getActiveNames", () => {
  it("返回 active 项的名字", () => {
    expect(getActiveNames([
      { name: "a", active: true },
      { name: "b", active: false },
    ])).toEqual(["a"]);
  });
});`,
              },
              {
                match: "命名",
                result: `function getActiveNames(arr) {
  return arr
    .filter((x) => x != null && x.active === true)
    .map((x) => x.name);
}`,
              },
            ],
          },
        ],
      },
      {
        id: "l3-doc",
        title: "实战 3：用 Composer 给项目生成一份 README",
        summary: "让 AI 通读你的代码库，自动写文档。",
        estMinutes: 6,
        blocks: [
          {
            kind: "md",
            id: "doc",
            content: `## 步骤

1. 打开 Composer
2. 输入：

> 阅读 @Codebase，为本项目生成一份 README.md：
> - 顶部一句话定位
> - 技术栈、目录结构、如何启动、如何构建
> - 常见命令 / 脚本
> - 贡献指南
>
> 风格：清晰、对新人友好；优先用要点列表，不要过多营销词。

3. 等它跑完，看 diff，逐段修改
4. 把 README 提交到仓库

## 进阶玩法

- 让它再写一份 \`docs/architecture.md\`：项目的模块划分、数据流
- 让它写 \`CONTRIBUTING.md\`：提交流程、分支规范

## 给小白的提醒

文档生成是 AI 最容易"幻觉"的场景之一：**所有数字、链接、命令必须自己跑一遍验证**。`,
          },
          {
            kind: "quiz",
            id: "q-final",
            question: "完成这个课程后，你最应该养成的习惯是？（多选）",
            multi: true,
            options: [
              {
                id: "a",
                text: "动手前先按 Cmd+Shift+P 搜命令",
                correct: true,
              },
              {
                id: "b",
                text: "大改动前先 git commit",
                correct: true,
              },
              {
                id: "c",
                text: "提示词写清楚目标、上下文、约束",
                correct: true,
              },
              {
                id: "d",
                text: "把 .env 一起放进 AI 上下文，方便它理解",
                explanation: "❌ 千万不要！密钥永远不要进上下文。",
              },
            ],
          },
        ],
      },
    ],
  },
];

/* —— 工具方法 —— */

export interface LessonRef {
  module: Module;
  lesson: Module["lessons"][number];
  moduleIndex: number;
  lessonIndex: number;
}

export function findLesson(moduleId: string, lessonId: string): LessonRef | null {
  const moduleIndex = curriculum.findIndex((m) => m.id === moduleId);
  if (moduleIndex < 0) return null;
  const module = curriculum[moduleIndex];
  const lessonIndex = module.lessons.findIndex((l) => l.id === lessonId);
  if (lessonIndex < 0) return null;
  return { module, lesson: module.lessons[lessonIndex], moduleIndex, lessonIndex };
}

export function nextLesson(moduleId: string, lessonId: string): LessonRef | null {
  const ref = findLesson(moduleId, lessonId);
  if (!ref) return null;
  const { module, moduleIndex, lessonIndex } = ref;
  if (lessonIndex + 1 < module.lessons.length) {
    return {
      module,
      lesson: module.lessons[lessonIndex + 1],
      moduleIndex,
      lessonIndex: lessonIndex + 1,
    };
  }
  if (moduleIndex + 1 < curriculum.length) {
    const nm = curriculum[moduleIndex + 1];
    return {
      module: nm,
      lesson: nm.lessons[0],
      moduleIndex: moduleIndex + 1,
      lessonIndex: 0,
    };
  }
  return null;
}

export function prevLesson(moduleId: string, lessonId: string): LessonRef | null {
  const ref = findLesson(moduleId, lessonId);
  if (!ref) return null;
  const { module, moduleIndex, lessonIndex } = ref;
  if (lessonIndex > 0) {
    return {
      module,
      lesson: module.lessons[lessonIndex - 1],
      moduleIndex,
      lessonIndex: lessonIndex - 1,
    };
  }
  if (moduleIndex > 0) {
    const pm = curriculum[moduleIndex - 1];
    return {
      module: pm,
      lesson: pm.lessons[pm.lessons.length - 1],
      moduleIndex: moduleIndex - 1,
      lessonIndex: pm.lessons.length - 1,
    };
  }
  return null;
}

export function totalLessons(): number {
  return curriculum.reduce((s, m) => s + m.lessons.length, 0);
}

export function firstLesson(): LessonRef {
  const m = curriculum[0];
  return { module: m, lesson: m.lessons[0], moduleIndex: 0, lessonIndex: 0 };
}
