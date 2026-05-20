import { useState } from "react";
import type { CmdKDemoBlock } from "@/types";
import { classNames, modKeyLabel } from "@/lib/utils";

interface Props {
  block: CmdKDemoBlock;
  initiallyDone: boolean;
  onPass: () => void;
}

export default function CmdKDemo({ block, initiallyDone, onPass }: Props) {
  const [prompt, setPrompt] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [resultCode, setResultCode] = useState<string | null>(null);
  const [resultNote, setResultNote] = useState<string | null>(null);
  const [done, setDone] = useState(initiallyDone);

  const handleRun = (text: string) => {
    const lower = text.toLowerCase();
    const match = block.responses.find((r) =>
      lower.includes(r.match.toLowerCase()),
    );
    if (match) {
      setResultCode(match.result);
      setResultNote(match.note ?? null);
    } else {
      // 模拟：未匹配到时给个引导
      setResultCode(
        `// 这是一个模拟演练\n// 试试用下面任一示例提示词：\n${block.examplePrompts
          .map((p) => `// - ${p}`)
          .join("\n")}`,
      );
      setResultNote("没匹配到，换一个更接近示例的提示词试试。");
    }
    if (!done) {
      setDone(true);
      onPass();
    }
  };

  return (
    <div className="card p-0 my-6 overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-bg-border bg-bg-elevated/50">
        <div className="flex items-center gap-3">
          <span className="chip bg-brand-500/10 border-brand-500/30 text-brand-300">
            Cmd+K 模拟
          </span>
          <h3 className="text-white font-semibold text-sm">{block.title}</h3>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <span className="kbd">{modKeyLabel()}</span>
          <span>+</span>
          <span className="kbd">K</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        {/* 原始代码 */}
        <div className="border-b md:border-b-0 md:border-r border-bg-border">
          <div className="px-4 py-2 text-xs text-slate-400 border-b border-bg-border/60 flex items-center justify-between">
            <span>原始代码</span>
            <span className="font-mono text-[10px] text-slate-500">example.ts</span>
          </div>
          <pre className="px-4 py-3 text-[12.5px] leading-6 font-mono text-slate-200 whitespace-pre overflow-x-auto">
            {block.initialCode}
          </pre>
        </div>

        {/* 模拟 AI 输出 */}
        <div>
          <div className="px-4 py-2 text-xs text-slate-400 border-b border-bg-border/60">
            AI 改写结果
          </div>
          <div className="min-h-[180px] px-4 py-3">
            {resultCode ? (
              <>
                <pre className="text-[12.5px] leading-6 font-mono text-accent-300 whitespace-pre overflow-x-auto">
                  {resultCode}
                </pre>
                {resultNote && (
                  <div className="mt-3 text-xs text-slate-400 leading-5">
                    💡 {resultNote}
                  </div>
                )}
              </>
            ) : (
              <div className="text-sm text-slate-500 italic">
                点下方按钮触发一次模拟，看看 AI 改写后的结果。
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 py-4 border-t border-bg-border bg-bg-base/60">
        {!showInput ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-300 mr-2">
              选一个示例提示词，或自己写：
            </span>
            {block.examplePrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleRun(p)}
                className="btn-secondary !py-1.5 !px-3 text-xs"
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowInput(true)}
              className="btn-ghost !py-1.5 !px-3 text-xs"
            >
              ✏️ 自己写
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              autoFocus
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="例如：改成 ES6 + filter…"
              className={classNames(
                "flex-1 px-3 py-2 rounded-lg bg-bg-elevated border border-bg-border",
                "text-sm text-slate-100 placeholder:text-slate-500",
                "focus:outline-none focus:border-brand-500/60",
              )}
              onKeyDown={(e) => {
                if (e.key === "Enter" && prompt.trim()) {
                  handleRun(prompt.trim());
                }
              }}
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => prompt.trim() && handleRun(prompt.trim())}
                className="btn-primary !py-2 text-sm"
              >
                运行
              </button>
              <button
                type="button"
                onClick={() => setShowInput(false)}
                className="btn-ghost !py-2 text-sm"
              >
                取消
              </button>
            </div>
          </div>
        )}
        {done && (
          <div className="mt-3 text-xs text-accent-400">
            ✓ 你已经体验过 Cmd+K 的核心交互，去 Cursor 里用真代码再练一次效果更好。
          </div>
        )}
      </div>
    </div>
  );
}
