import { useMemo, useState } from "react";
import type { PromptBuilderBlock } from "@/types";

interface Props {
  block: PromptBuilderBlock;
  initiallyDone: boolean;
  onPass: () => void;
}

export default function PromptBuilder({ block, initiallyDone, onPass }: Props) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(block.slots.map((s) => [s.id, ""])),
  );
  const [done, setDone] = useState(initiallyDone);
  const [copied, setCopied] = useState(false);

  const filled = useMemo(
    () => block.slots.every((s) => (values[s.id] ?? "").trim().length > 0),
    [values, block.slots],
  );

  const result = useMemo(() => {
    let out = block.template;
    for (const slot of block.slots) {
      const v = (values[slot.id] ?? "").trim();
      out = out.replaceAll(`{${slot.id}}`, v || `<${slot.label}>`);
    }
    return out;
  }, [values, block]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      if (!done) {
        setDone(true);
        onPass();
      }
    } catch {
      // 复制失败也算完成（手机端有时无权限）
      if (!done) {
        setDone(true);
        onPass();
      }
    }
  };

  return (
    <div className="card p-5 my-6 animate-fade-in">
      <div className="flex items-start gap-3 mb-2">
        <span className="chip bg-accent-500/10 border-accent-500/30 text-accent-400">
          提示词模板
        </span>
        <h3 className="text-white font-semibold leading-relaxed">{block.title}</h3>
      </div>
      <p className="text-sm text-slate-300 leading-6 mb-4">{block.description}</p>

      <div className="grid gap-3 sm:grid-cols-2">
        {block.slots.map((s) => (
          <label key={s.id} className="flex flex-col gap-1.5">
            <span className="text-xs text-slate-400">{s.label}</span>
            {s.options ? (
              <select
                value={values[s.id]}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [s.id]: e.target.value }))
                }
                className="px-3 py-2 rounded-lg bg-bg-elevated border border-bg-border text-sm text-slate-100 focus:outline-none focus:border-brand-500/60"
              >
                <option value="">— 请选择 —</option>
                {s.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                value={values[s.id]}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [s.id]: e.target.value }))
                }
                placeholder={s.placeholder}
                className="px-3 py-2 rounded-lg bg-bg-elevated border border-bg-border text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500/60"
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-5">
        <div className="text-xs text-slate-400 mb-1.5">生成的提示词：</div>
        <pre className="rounded-xl border border-bg-border bg-bg-base/70 px-4 py-3 text-[13px] leading-6 text-slate-200 whitespace-pre-wrap font-mono">
{result}
        </pre>
      </div>

      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!filled}
          className={
            filled
              ? "btn-primary"
              : "btn-secondary opacity-60 cursor-not-allowed"
          }
        >
          {copied ? "✓ 已复制" : "复制到剪贴板"}
        </button>
        {block.tips.length > 0 && (
          <ul className="text-xs text-slate-400 list-disc pl-5 space-y-1">
            {block.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
      {done && (
        <div className="mt-3 text-xs text-accent-400">
          ✓ 已经会拼一段合格的提示词，下次写真的提示词时记得套这个结构。
        </div>
      )}
    </div>
  );
}
