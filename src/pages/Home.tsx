import { Link } from "react-router-dom";
import { curriculum, firstLesson } from "@/data/curriculum";
import { useProgress } from "@/state/ProgressContext";
import ProgressRing from "@/components/ProgressRing";
import { formatRelativeTime, modKeyLabel } from "@/lib/utils";

export default function Home() {
  const {
    progress,
    overallPercent,
    completedLessonsCount,
    totalLessonsCount,
    moduleCompletionRate,
    history,
  } = useProgress();

  const last = progress.lastLocation;
  const resumeTarget = last
    ? `/lesson/${last.moduleId}/${last.lessonId}`
    : (() => {
        const f = firstLesson();
        return `/lesson/${f.module.id}/${f.lesson.id}`;
      })();
  const resumeLabel = last
    ? (() => {
        const mod = curriculum.find((m) => m.id === last.moduleId);
        const les = mod?.lessons.find((l) => l.id === last.lessonId);
        return les ? `继续：${les.title}` : "继续学习";
      })()
    : "从第一课开始";

  const lastVisitText = last ? formatRelativeTime(last.at) : "尚未开始";
  const recentEvents = history.slice(0, 5);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="card p-6 sm:p-10 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-accent-500/15 blur-3xl"
        />
        <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="chip">面向小白</span>
              <span className="chip">交互式</span>
              <span className="chip">自动记录进度</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              5 个模块、{totalLessonsCount} 课时，
              <br />
              让你从「不会 Cursor」变成「离不开 Cursor」。
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl leading-7">
              专门为没用过 AI 编程工具的人设计的体系化教程：每节课都附带
              <strong className="text-white"> 交互演练</strong>、
              <strong className="text-white"> 即时小测</strong>，
              进度自动保存在浏览器里，下次再来从你停下的地方继续。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to={resumeTarget} className="btn-primary">
                ▶ {resumeLabel}
              </Link>
              <Link to="/courses" className="btn-secondary">
                浏览全部课程
              </Link>
              <span className="text-xs text-slate-500 ml-1">
                上次访问：{lastVisitText}
              </span>
            </div>
            <div className="mt-6 text-xs text-slate-500 flex items-center gap-3 flex-wrap">
              <span>
                小贴士：在任何页面按
                <span className="kbd ml-1">{modKeyLabel()}</span> +
                <span className="kbd ml-1">K</span> 在真正的 Cursor 里都是核心快捷键。
              </span>
            </div>
          </div>
          <div className="lg:pl-6 flex items-center gap-6">
            <ProgressRing percent={overallPercent} size={120} stroke={10} label="总进度" />
            <div className="space-y-2">
              <Stat label="已完成课时" value={`${completedLessonsCount} / ${totalLessonsCount}`} />
              <Stat label="完成模块" value={`${curriculum.filter((m) => moduleCompletionRate(m.id) >= 1).length} / ${curriculum.length}`} />
              <Stat label="历史事件" value={`${history.length}`} />
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-white">课程模块</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              建议按顺序学；任何一节都可以单独跳进去。
            </p>
          </div>
          <Link to="/courses" className="text-sm text-brand-300 hover:underline">
            查看完整目录 →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {curriculum.map((m) => {
            const rate = moduleCompletionRate(m.id);
            const percent = Math.round(rate * 100);
            const firstUndone =
              m.lessons.find(
                (l) =>
                  !progress.lessons[`${m.id}/${l.id}`]?.completed,
              ) ?? m.lessons[0];
            return (
              <Link
                key={m.id}
                to={`/lesson/${m.id}/${firstUndone.id}`}
                className="card card-hover p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between">
                  <div className="text-3xl leading-none">{m.emoji}</div>
                  <span className="chip">{m.difficulty}</span>
                </div>
                <div>
                  <div className="text-white font-semibold">{m.title}</div>
                  <div className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {m.subtitle}
                  </div>
                </div>
                <div className="mt-auto">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                    <span>{m.lessons.length} 课时</span>
                    <span className="font-mono tabular-nums">{percent}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-bg-elevated overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-accent-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-white">最近的学习活动</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              所有事件保存在你本地浏览器，可随时去
              <Link to="/history" className="text-brand-300 hover:underline ml-1">
                学习历史
              </Link>
              查看完整记录。
            </p>
          </div>
        </div>
        <div className="card divide-y divide-bg-border/60">
          {recentEvents.length === 0 && (
            <div className="p-5 text-sm text-slate-400">
              还没有学习记录，点上方「{resumeLabel}」开始吧。
            </div>
          )}
          {recentEvents.map((e) => (
            <div key={e.id} className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <EventDot type={e.type} />
                <div className="min-w-0">
                  <div className="text-sm text-white truncate">
                    {e.label ?? e.type}
                  </div>
                  {e.moduleId && e.lessonId && (
                    <Link
                      to={`/lesson/${e.moduleId}/${e.lessonId}`}
                      className="text-xs text-slate-400 hover:text-brand-300 truncate block"
                    >
                      跳到这节课 →
                    </Link>
                  )}
                </div>
              </div>
              <div className="text-xs text-slate-500 whitespace-nowrap">
                {formatRelativeTime(e.at)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[120px]">
      <div className="text-xs text-slate-400">{label}</div>
      <div className="font-semibold text-white text-base tabular-nums">{value}</div>
    </div>
  );
}

function EventDot({ type }: { type: string }) {
  const color =
    type === "lesson_complete"
      ? "bg-accent-500"
      : type === "quiz_pass"
        ? "bg-brand-400"
        : type === "quiz_fail"
          ? "bg-amber-400"
          : type === "reset"
            ? "bg-red-400"
            : "bg-slate-500";
  return <span className={`w-2 h-2 rounded-full flex-none ${color}`} />;
}
