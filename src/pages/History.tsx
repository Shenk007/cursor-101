import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "@/state/ProgressContext";
import { curriculum } from "@/data/curriculum";
import { formatDateTime, formatRelativeTime } from "@/lib/utils";
import type { HistoryEventType } from "@/types";

const TYPE_LABELS: Record<HistoryEventType, string> = {
  lesson_open: "打开课时",
  lesson_complete: "完成课时",
  quiz_pass: "小测通过",
  quiz_fail: "小测未通过",
  block_complete: "完成互动",
  reset: "重置进度",
};

const TYPE_COLORS: Record<HistoryEventType, string> = {
  lesson_open: "bg-slate-500",
  lesson_complete: "bg-accent-500",
  quiz_pass: "bg-brand-400",
  quiz_fail: "bg-amber-400",
  block_complete: "bg-brand-300",
  reset: "bg-red-400",
};

export default function HistoryPage() {
  const { history, resetAll, completedLessonsCount, totalLessonsCount, overallPercent, settings } =
    useProgress();
  const [filter, setFilter] = useState<"all" | HistoryEventType>("all");

  const filtered = useMemo(
    () => (filter === "all" ? history : history.filter((h) => h.type === filter)),
    [history, filter],
  );

  // 按日期分组
  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const e of filtered) {
      const d = new Date(e.at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0",
      )}-${String(d.getDate()).padStart(2, "0")}`;
      const arr = map.get(key) ?? [];
      arr.push(e);
      map.set(key, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">学习历史</h1>
          <p className="text-sm text-slate-400 mt-1">
            所有事件都保存在你这台浏览器的 localStorage 里，最多保留最近 500 条。
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (
              confirm(
                "确定要清空所有学习进度和历史吗？这一步不可恢复（不过课程内容不会受影响）。",
              )
            ) {
              resetAll();
            }
          }}
          className="btn-secondary text-red-300 hover:border-red-500/40"
        >
          重置全部进度
        </button>
      </header>

      <section className="grid sm:grid-cols-3 gap-4">
        <StatCard
          title="总进度"
          value={`${overallPercent}%`}
          desc={`${completedLessonsCount} / ${totalLessonsCount} 课时`}
        />
        <StatCard
          title="事件总数"
          value={`${history.length}`}
          desc={
            history.length > 0
              ? `最近一次 ${formatRelativeTime(history[0].at)}`
              : "尚无记录"
          }
        />
        <StatCard
          title="开始学习于"
          value={settings.startedAt ? formatDateTime(settings.startedAt) : "—"}
          desc="第一次打开本站的时间"
        />
      </section>

      <div className="flex items-center gap-2 flex-wrap">
        <FilterBtn current={filter} setCurrent={setFilter} value="all">
          全部
        </FilterBtn>
        {(Object.keys(TYPE_LABELS) as HistoryEventType[]).map((k) => (
          <FilterBtn key={k} current={filter} setCurrent={setFilter} value={k}>
            {TYPE_LABELS[k]}
          </FilterBtn>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-8 text-center text-sm text-slate-400">
          这里还没有任何记录。
          <Link to="/courses" className="text-brand-300 hover:underline ml-1">
            去开始第一课 →
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([day, events]) => (
            <section key={day}>
              <div className="text-xs font-mono text-slate-400 mb-2">{day}</div>
              <div className="card divide-y divide-bg-border/60">
                {events.map((e) => {
                  const mod = e.moduleId
                    ? curriculum.find((m) => m.id === e.moduleId)
                    : null;
                  const les = mod?.lessons.find((l) => l.id === e.lessonId);
                  return (
                    <div
                      key={e.id}
                      className="p-4 flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`mt-1.5 w-2 h-2 rounded-full flex-none ${
                            TYPE_COLORS[e.type] ?? "bg-slate-500"
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm text-white">
                              {e.label ?? TYPE_LABELS[e.type]}
                            </span>
                            <span className="chip">{TYPE_LABELS[e.type]}</span>
                          </div>
                          {mod && les && (
                            <Link
                              to={`/lesson/${mod.id}/${les.id}`}
                              className="text-xs text-slate-400 hover:text-brand-300 truncate block mt-0.5"
                            >
                              {mod.emoji} {mod.title} · {les.title} →
                            </Link>
                          )}
                          {typeof e.meta?.score === "number" && (
                            <div className="text-xs text-slate-500 mt-0.5">
                              得分 {Math.round((e.meta.score as number) * 100)}%
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-slate-500 whitespace-nowrap">
                        {formatDateTime(e.at)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterBtn({
  current,
  setCurrent,
  value,
  children,
}: {
  current: string;
  setCurrent: (v: never) => void;
  value: string;
  children: React.ReactNode;
}) {
  const active = current === value;
  return (
    <button
      type="button"
      onClick={() => setCurrent(value as never)}
      className={
        active
          ? "px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-500 text-white shadow-glow"
          : "px-3 py-1.5 rounded-lg text-xs text-slate-300 bg-bg-elevated border border-bg-border hover:text-white"
      }
    >
      {children}
    </button>
  );
}

function StatCard({
  title,
  value,
  desc,
}: {
  title: string;
  value: string;
  desc: string;
}) {
  return (
    <div className="card p-4">
      <div className="text-xs text-slate-400">{title}</div>
      <div className="text-2xl font-semibold text-white mt-1 tabular-nums">
        {value}
      </div>
      <div className="text-xs text-slate-500 mt-1">{desc}</div>
    </div>
  );
}
