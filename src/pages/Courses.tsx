import { Link } from "react-router-dom";
import { curriculum } from "@/data/curriculum";
import { useProgress } from "@/state/ProgressContext";
import { classNames, formatRelativeTime } from "@/lib/utils";

export default function Courses() {
  const { progress, moduleCompletionRate, getLessonProgress } = useProgress();

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">课程目录</h1>
          <p className="text-sm text-slate-400 mt-1">
            点击任意课时即可开始学习，已完成的会有 ✓ 标记。
          </p>
        </div>
      </header>

      <div className="space-y-6">
        {curriculum.map((m) => {
          const percent = Math.round(moduleCompletionRate(m.id) * 100);
          return (
            <section key={m.id} className="card overflow-hidden">
              <div className="flex items-center gap-4 px-5 sm:px-6 py-4 border-b border-bg-border/60 bg-bg-elevated/30">
                <div className="text-3xl leading-none">{m.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-white font-semibold">{m.title}</h2>
                    <span className="chip">{m.difficulty}</span>
                    <span className="chip">{m.lessons.length} 课时</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{m.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="hidden sm:block w-24 h-1.5 rounded-full bg-bg-base overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-accent-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-300 tabular-nums">
                    {percent}%
                  </span>
                </div>
              </div>

              <ul className="divide-y divide-bg-border/60">
                {m.lessons.map((l, idx) => {
                  const lp = getLessonProgress(m.id, l.id);
                  const isLast = progress.lastLocation?.lessonId === l.id;
                  return (
                    <li key={l.id}>
                      <Link
                        to={`/lesson/${m.id}/${l.id}`}
                        className={classNames(
                          "flex items-center gap-4 px-5 sm:px-6 py-4 group hover:bg-bg-elevated/40 transition",
                        )}
                      >
                        <div
                          className={classNames(
                            "w-7 h-7 rounded-full grid place-items-center text-xs font-mono flex-none",
                            lp.completed
                              ? "bg-accent-500/15 text-accent-300 border border-accent-500/40"
                              : "bg-bg-elevated text-slate-400 border border-bg-border",
                          )}
                        >
                          {lp.completed ? "✓" : idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-white font-medium group-hover:text-brand-300 transition">
                              {l.title}
                            </span>
                            {isLast && (
                              <span className="chip bg-brand-500/10 border-brand-500/40 text-brand-300">
                                上次访问
                              </span>
                            )}
                            {typeof lp.quizScore === "number" && lp.quizScore > 0 && (
                              <span className="chip">
                                小测 {Math.round(lp.quizScore * 100)}%
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                            {l.summary}
                          </div>
                        </div>
                        <div className="hidden sm:block text-xs text-slate-500 whitespace-nowrap">
                          {l.estMinutes} 分钟
                          {lp.lastVisitedAt > 0 && (
                            <span className="ml-3 text-slate-600">
                              {formatRelativeTime(lp.lastVisitedAt)}
                            </span>
                          )}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
