import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white">关于 Cursor 101</h1>
        <p className="text-slate-400 mt-2">
          一个为「想开始用 Cursor 但不知道从哪起」的人准备的交互式教程。
        </p>
      </header>

      <section className="card p-6 space-y-3 prose-cn">
        <h2>它是什么</h2>
        <p>
          Cursor 101 是一个 <strong>纯前端</strong> 的小型 Web 应用：5 个模块、18+
          课时，从安装 Cursor 一直讲到 Composer、MCP、后台 Agent。
        </p>
        <ul>
          <li>📚 系统化课纲，循序渐进，不跳概念</li>
          <li>🖱️ 每节课都有交互：快捷键演练、Cmd+K 模拟、@ 引用选择、小测、提示词模板</li>
          <li>💾 进度自动保存在浏览器 localStorage 中，下次再来从离开的地方继续</li>
          <li>📜 学习历史完整可查，最多保留 500 条事件</li>
        </ul>

        <h2>它不是什么</h2>
        <ul>
          <li>它不是 Cursor 官方教程，只是一个学习陪练</li>
          <li>它不会替你向 AI 发请求；交互组件里的「AI 输出」都是预设好的模拟内容</li>
          <li>它不收集任何数据：进度只在你的浏览器里，关掉就只剩你自己看得到</li>
        </ul>

        <h2>怎么学最有效</h2>
        <ol>
          <li>按模块顺序学，每节课都把交互动手做一遍</li>
          <li>同时打开真正的 Cursor，把每节课讲到的操作真的在编辑器里复现一次</li>
          <li>看完模块 2 之后，开始为你自己的小项目尝试用 Cmd+K / Chat</li>
          <li>看完模块 3，写一份属于你的 <code>.cursorrules</code></li>
        </ol>
      </section>

      <section className="card p-6 space-y-2 prose-cn">
        <h2>反馈与贡献</h2>
        <p>
          这是一个开源小项目，欢迎在 GitHub 仓库提 Issue 或 PR 来扩充课程内容。
        </p>
      </section>

      <div className="text-center">
        <Link to="/" className="btn-secondary">
          返回首页
        </Link>
      </div>
    </div>
  );
}
