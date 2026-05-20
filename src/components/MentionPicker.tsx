import { useState } from "react";
import type { MentionPickerBlock } from "@/types";
import { classNames } from "@/lib/utils";

interface Props {
  block: MentionPickerBlock;
  initiallyDone: boolean;
  onPass: () => void;
}

export default function MentionPicker({ block, initiallyDone, onPass }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(initiallyDone);
  const [passed, setPassed] = useState(initiallyDone);

  const toggle = (id: string) => {
    if (submitted && passed) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const submit = () => {
    setSubmitted(true);
    const correctSet = new Set(block.correct);
    const isCorrect =
      selected.size === correctSet.size &&
      [...selected].every((id) => correctSet.has(id));
    if (isCorrect) {
      setPassed(true);
      onPass();
    }
  };

  return (
    <div className="card p-5 my-6 animate-fade-in">
      <div className="flex items-start gap-3 mb-2">
        <span className="chip bg-brand-500/10 border-brand-500/30 text-brand-300">
          @ 引用练习
        </span>
        <h3 className="text-white font-semibold leading-relaxed">{block.title}</h3>
      </div>
      <p className="text-sm text-slate-300 leading-6 mb-4">{block.question}</p>

      <div className="flex flex-wrap gap-2">
        {block.candidates.map((c) => {
          const isSel = selected.has(c.id);
          const isAnswer = block.correct.includes(c.id);
          const showState = submitted;
          let cls = "";
          if (showState) {
            if (isAnswer) cls = "border-accent-500/70 bg-accent-500/10 text-white";
            else if (isSel) cls = "border-red-500/60 bg-red-500/10 text-white";
            else cls = "border-bg-border bg-bg-elevated/60 text-slate-400";
          } else {
            cls = isSel
              ? "border-brand-500/70 bg-brand-500/10 text-white"
              : "border-bg-border bg-bg-elevated/60 text-slate-200 hover:border-brand-500/40";
          }
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggle(c.id)}
              disabled={submitted && passed}
              className={classNames(
                "rounded-xl border px-3 py-2 text-left transition min-w-[160px] flex-1 sm:flex-none",
                cls,
              )}
            >
              <div className="font-mono text-sm font-semibold">{c.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{c.desc}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-3 flex-wrap">
        {!submitted && (
          <button
            type="button"
            disabled={selected.size === 0}
            onClick={submit}
            className={classNames(
              "btn-primary",
              selected.size === 0 && "opacity-50 cursor-not-allowed",
            )}
          >
            提交答案
          </button>
        )}
        {submitted && passed && (
          <span className="text-sm text-accent-400 font-medium">
            ✓ 答对了！{block.explanation}
          </span>
        )}
        {submitted && !passed && (
          <>
            <span className="text-sm text-amber-300">
              再想想 —— 提示：{block.explanation}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelected(new Set());
                setSubmitted(false);
              }}
              className="btn-secondary"
            >
              再试一次
            </button>
          </>
        )}
      </div>
    </div>
  );
}
