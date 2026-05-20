import type { CalloutBlock } from "@/types";
import { classNames } from "@/lib/utils";

const STYLES: Record<
  CalloutBlock["tone"],
  { wrap: string; icon: string; label: string }
> = {
  tip: {
    wrap: "border-accent-500/40 bg-accent-500/5",
    icon: "text-accent-400",
    label: "TIP",
  },
  info: {
    wrap: "border-brand-500/40 bg-brand-500/5",
    icon: "text-brand-300",
    label: "INFO",
  },
  warn: {
    wrap: "border-amber-500/40 bg-amber-500/5",
    icon: "text-amber-300",
    label: "注意",
  },
};

export default function Callout({ block }: { block: CalloutBlock }) {
  const s = STYLES[block.tone];
  return (
    <div
      className={classNames(
        "my-5 rounded-2xl border px-4 sm:px-5 py-4 animate-fade-in",
        s.wrap,
      )}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span
          className={classNames(
            "font-mono text-[11px] tracking-wider px-1.5 py-0.5 rounded border border-current/30",
            s.icon,
          )}
        >
          {s.label}
        </span>
        <h4 className="font-semibold text-white text-sm">{block.title}</h4>
      </div>
      <p className="text-sm text-slate-300 leading-6">{block.body}</p>
    </div>
  );
}
