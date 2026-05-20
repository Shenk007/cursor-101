import { useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  curriculum,
  findLesson,
  nextLesson,
  prevLesson,
} from "@/data/curriculum";
import { useProgress } from "@/state/ProgressContext";
import LessonBlockRenderer from "@/components/LessonBlockRenderer";
import { classNames } from "@/lib/utils";

export default function LessonPage() {
  const { moduleId = "", lessonId = "" } = useParams();
  const navigate = useNavigate();
  const ref = findLesson(moduleId, lessonId);
  const {
    markVisit,
    getLessonProgress,
    markLessonComplete,
    toggleLessonComplete,
  } = useProgress();

  useEffect(() => {
    if (ref) {
      markVisit(moduleId, lessonId);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [moduleId, lessonId, ref, markVisit]);

  const interactiveBlocks = useMemo(
    () =>
      ref
        ? ref.lesson.blocks.filter(
            (b) => b.kind !== "md" && b.kind !== "callout",
          )
        : [],
    [ref],
  );

  if (!ref) {
    return (
      <div className="card p-8 text-center">
        <h2 className="text-white text-lg font-semibold">这一课没有找到</h2>
        <p className="text-slate-400 mt-2 text-sm">
          可能是链接错了，去看看其它课程吧。
        </p>
        <div className="mt-4">
          <Link to="/courses" className="btn-primary">
            返回目录
          </Link>
        </div>
      </div>
    );
  }

  const { module, lesson, lessonIndex } = ref;
  const lp = getLessonProgress(moduleId, lessonId);
  const interactiveDone = interactiveBlocks.filter((b) =>
    lp.doneBlocks.includes(b.id),
  ).length;

  const prev = prevLesson(moduleId, lessonId);
  const next = nextLesson(moduleId, lessonId);

  const handleComplete = () => {
    markLessonComplete(moduleId, lessonId, lp.quizScore);
    if (next) navigate(`/lesson/${next.module.id}/${next.lesson.id}`);
  };

  return (
    <div className="grid lg:grid-cols-[1fr_280px] gap-8 items-start">
      {/* 主内容 */}
      <article className="min-w-0">
        <nav className="text-xs text-slate-400 mb-3 flex items-center gap-2 flex-wrap">
          <Link to="/courses" className="hover:text-brand-300">
            课程目录
          </Link>
          <span>/</span>
          <span>{module.emoji}</span>
          <span>{module.title}</span>
          <span>/</span>
          <span className="text-slate-300">
            第 {lessonIndex + 1} 课
          </span>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
          {lesson.title}
        </h1>
        <p className="text-slate-400 mt-2 leading-7">{lesson.summary}</p>
        <div className="mt-3 flex items-center gap-2 flex-wrap text-xs text-slate-500">
          <span className="chip">{lesson.estMinutes} 分钟</span>
          {interactiveBlocks.length > 0 && (
            <span className="chip">
              交互 {interactiveDone}/{interactiveBlocks.length}
            </span>
          )}
          {lp.completed && (
            <span className="chip bg-accent-500/10 border-accent-500/40 text-accent-300">
              ✓ 已完成
            </span>
          )}
        </div>

        <div className="mt-6">
          {lesson.blocks.map((b) => (
            <LessonBlockRenderer
              key={b.id}
              moduleId={moduleId}
              lessonId={lessonId}
              block={b}
            />
          ))}
        </div>

        {/* 完成 / 上下一课 */}
        <div className="mt-10 border-t border-bg-border/60 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => toggleLessonComplete(moduleId, lessonId)}
            className={classNames(
              "btn",
              lp.completed
                ? "bg-bg-elevated text-accent-300 border border-accent-500/40"
                : "bg-bg-elevated text-slate-200 border border-bg-border hover:text-white",
            )}
          >
            {lp.completed ? "✓ 已完成 · 取消标记" : "标记为已完成"}
          </button>

          <div className="flex-1" />

          {prev && (
            <Link
              to={`/lesson/${prev.module.id}/${prev.lesson.id}`}
              className="btn-secondary"
              title={prev.lesson.title}
            >
              ← 上一课
            </Link>
          )}
          {next ? (
            <button
              type="button"
              onClick={handleComplete}
              className="btn-primary"
              title={next.lesson.title}
            >
              完成 & 下一课 →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                markLessonComplete(moduleId, lessonId, lp.quizScore);
                navigate("/courses");
              }}
              className="btn-primary"
            >
              完成全部课程 🎉
            </button>
          )}
        </div>
      </article>

      {/* 侧边栏 */}
      <aside className="lg:sticky lg:top-20 self-start">
        <div className="card p-4">
          <div className="text-xs text-slate-400 mb-3 flex items-center gap-2">
            <span className="text-base">{module.emoji}</span>
            <span className="font-medium text-slate-200">{module.title}</span>
          </div>
          <ul className="space-y-1.5">
            {module.lessons.map((l, i) => {
              const lpEach = getLessonProgress(moduleId, l.id);
              const active = l.id === lessonId;
              return (
                <li key={l.id}>
                  <Link
                    to={`/lesson/${moduleId}/${l.id}`}
                    className={classNames(
                      "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition",
                      active
                        ? "bg-bg-elevated border border-bg-border text-white"
                        : "text-slate-300 hover:bg-bg-elevated/60 hover:text-white",
                    )}
                  >
                    <span
                      className={classNames(
                        "w-5 h-5 rounded-full grid place-items-center text-[10px] font-mono flex-none",
                        lpEach.completed
                          ? "bg-accent-500/15 text-accent-300 border border-accent-500/40"
                          : active
                            ? "bg-brand-500/15 text-brand-300 border border-brand-500/40"
                            : "bg-bg-base text-slate-500 border border-bg-border",
                      )}
                    >
                      {lpEach.completed ? "✓" : i + 1}
                    </span>
                    <span className="flex-1 truncate">{l.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-4 card p-4 text-xs text-slate-400 leading-6">
          <div className="text-slate-300 font-medium mb-1">📌 学习小贴士</div>
          看完一节就标记完成；进度只存在你这台浏览器的本地存储里，刷新或下次再来都不会丢。
          {curriculum.indexOf(module) === 0 && lessonIndex === 0 && (
            <div className="mt-2">
              第一次来？建议按顺序学完模块 1 & 2，再挑感兴趣的章节深入。
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
