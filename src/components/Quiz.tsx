import { useMemo, useState } from "react";
import type { QuizBlock } from "@/types";
import { classNames } from "@/lib/utils";

interface Props {
  block: QuizBlock;
  initiallyDone: boolean;
  onPass: (score: number) => void;
}

export default function Quiz({ block, initiallyDone, onPass }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(initiallyDone);
  const [passed, setPassed] = useState(initiallyDone);

  const correctIds = useMemo(
    () => new Set(block.options.filter((o) => o.correct).map((o) => o.id)),
    [block],
  );

  const toggle = (id: string) => {
    if (submitted && passed) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (block.multi) {
        if (next.has(id)) next.delete(id);
        else next.add(id);
      } else {
        next.clear();
        next.add(id);
      }
      return next;
    });
  };

  const submit = () => {
    setSubmitted(true);
    const allCorrect =
      selected.size === correctIds.size &&
      [...selected].every((id) => correctIds.has(id));
    // 计算得分（部分对部分错时按比例）
    let score = 0;
    if (correctIds.size > 0) {
      const matched = [...selected].filter((id) => correctIds.has(id)).length;
      const wrong = [...selected].filter((id) => !correctIds.has(id)).length;
      score = Math.max(0, (matched - wrong) / correctIds.size);
    }
    if (allCorrect) {
      setPassed(true);
      onPass(1);
    } else {
      onPass(score);
    }
  };

  const reset = () => {
    setSelected(new Set());
    setSubmitted(false);
    setPassed(false);
  };

  return (
    <div className="card p-5 my-6 animate-fade-in">
      <div className="flex items-start gap-3 mb-3">
        <span className="chip bg-brand-500/10 border-brand-500/30 text-brand-300">
          小测
        </span>
        <h3 className="text-white font-semibold leading-relaxed">
          {block.question}
        </h3>
      </div>
      {block.multi && (
        <p className="text-xs text-slate-400 mb-3">支持多选</p>
      )}

      <div className="space-y-2">
        {block.options.map((opt, idx) => {
          const isSelected = selected.has(opt.id);
          const isCorrect = correctIds.has(opt.id);
          const showResult = submitted;
          let stateClasses = "";
          if (showResult) {
            if (isCorrect) {
              stateClasses =
                "border-accent-500/60 bg-accent-500/10 text-white";
            } else if (isSelected && !isCorrect) {
              stateClasses = "border-red-500/60 bg-red-500/10 text-white";
            } else {
              stateClasses = "border-bg-border bg-bg-elevated/50 text-slate-300";
            }
          } else {
            stateClasses = isSelected
              ? "border-brand-500/70 bg-brand-500/10 text-white"
              : "border-bg-border bg-bg-elevated/50 text-slate-200 hover:border-brand-500/40";
          }

          return (
            <button
              type="button"
              key={opt.id}
              onClick={() => toggle(opt.id)}
              disabled={submitted && passed}
              className={classNames(
                "w-full text-left rounded-xl border px-4 py-3 transition flex items-start gap-3",
                stateClasses,
              )}
            >
              <span
                className={classNames(
                  "mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs flex-none",
                  isSelected
                    ? "bg-brand-500 text-white border border-brand-500"
                    : "bg-bg-base/60 text-slate-400 border border-bg-border",
                )}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 leading-6 text-sm">
                {opt.text}
                {showResult && opt.explanation && (
                  <span className="block mt-1 text-xs text-slate-400">
                    {opt.explanation}
                  </span>
                )}
              </span>
              {showResult && isCorrect && (
                <span className="text-accent-400 text-xs font-medium">正确</span>
              )}
              {showResult && isSelected && !isCorrect && (
                <span className="text-red-400 text-xs font-medium">错</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 mt-5">
        {!submitted && (
          <button
            type="button"
            onClick={submit}
            disabled={selected.size === 0}
            className={classNames(
              "btn-primary",
              selected.size === 0 && "opacity-50 cursor-not-allowed",
            )}
          >
            提交答案
          </button>
        )}
        {submitted && !passed && (
          <>
            <span className="text-sm text-amber-300">
              再仔细看看，答案就在上面。
            </span>
            <button type="button" onClick={reset} className="btn-secondary">
              再试一次
            </button>
          </>
        )}
        {submitted && passed && (
          <span className="text-sm text-accent-400 font-medium">
            ✓ 正确！这一小节算你过了。
          </span>
        )}
      </div>
    </div>
  );
}
