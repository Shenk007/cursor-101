import { useEffect, useState } from "react";
import type { ShortcutDrillBlock } from "@/types";
import { classNames, comboToLabel, matchesCombo } from "@/lib/utils";

interface Props {
  block: ShortcutDrillBlock;
  initiallyDone: boolean;
  onPass: () => void;
}

export default function ShortcutDrill({ block, initiallyDone, onPass }: Props) {
  const [done, setDone] = useState(initiallyDone);
  const [hovered, setHovered] = useState(false);
  const labels = comboToLabel(block.combo);

  useEffect(() => {
    if (done) return;
    const handler = (e: KeyboardEvent) => {
      if (matchesCombo(e, block.combo)) {
        // 阻止真的把命令面板等弹出
        e.preventDefault();
        e.stopPropagation();
        setDone(true);
        onPass();
      }
    };
    window.addEventListener("keydown", handler, { capture: true });
    return () => window.removeEventListener("keydown", handler, { capture: true } as never);
  }, [done, block.combo, onPass]);

  return (
    <div
      className={classNames(
        "card p-5 my-6 animate-fade-in transition-all",
        hovered && !done && "shadow-glow border-brand-500/50",
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
    >
      <div className="flex items-start gap-3 mb-3">
        <span className="chip bg-accent-500/10 border-accent-500/30 text-accent-400">
          快捷键演练
        </span>
        <h3 className="text-white font-semibold leading-relaxed">{block.title}</h3>
      </div>
      {block.description && (
        <p className="text-sm text-slate-300 leading-6 mb-4">{block.description}</p>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        {labels.map((k, i) => (
          <span key={i} className="flex items-center gap-2">
            <span
              className={classNames(
                "kbd text-base px-3 h-9 min-w-[2.5rem]",
                done && "border-accent-500/60 text-accent-300",
                !done && hovered && "border-brand-500/60 text-white animate-pulse-soft",
              )}
            >
              {k}
            </span>
            {i < labels.length - 1 && <span className="text-slate-500">+</span>}
          </span>
        ))}
      </div>

      <div className="mt-4 text-sm">
        {done ? (
          <span className="text-accent-400 font-medium">
            ✓ {block.successText ?? "完成！这个肌肉记忆请你以后天天用。"}
          </span>
        ) : (
          <span className="text-slate-400">
            把光标点进这张卡片，然后按下上面的组合键试试。
          </span>
        )}
      </div>
    </div>
  );
}
