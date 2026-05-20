import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { storage, lessonKey, type AppSettings } from "@/lib/storage";
import type {
  AppProgress,
  HistoryEvent,
  HistoryEventType,
  LessonProgress,
} from "@/types";
import { curriculum, findLesson, totalLessons } from "@/data/curriculum";
import { uid } from "@/lib/utils";

interface ProgressContextValue {
  progress: AppProgress;
  history: HistoryEvent[];
  settings: AppSettings;
  /* —— derived —— */
  totalLessonsCount: number;
  completedLessonsCount: number;
  overallPercent: number;
  /* —— actions —— */
  getLessonProgress: (moduleId: string, lessonId: string) => LessonProgress;
  markVisit: (moduleId: string, lessonId: string) => void;
  markBlockDone: (moduleId: string, lessonId: string, blockId: string, meta?: Record<string, unknown>) => void;
  markLessonComplete: (moduleId: string, lessonId: string, quizScore?: number) => void;
  toggleLessonComplete: (moduleId: string, lessonId: string) => void;
  recordQuiz: (moduleId: string, lessonId: string, blockId: string, score: number) => void;
  saveSettings: (s: AppSettings) => void;
  resetAll: () => void;
  /** 模块完成率（0~1） */
  moduleCompletionRate: (moduleId: string) => number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<AppProgress>(() => storage.loadProgress());
  const [history, setHistory] = useState<HistoryEvent[]>(() => storage.loadHistory());
  const [settings, setSettings] = useState<AppSettings>(() => {
    const s = storage.loadSettings();
    if (!s.startedAt) {
      const next = { ...s, startedAt: Date.now() };
      storage.saveSettings(next);
      return next;
    }
    return s;
  });

  // 节流写回 localStorage（每次 state 改完合并写）
  useEffect(() => {
    storage.saveProgress(progress);
  }, [progress]);
  useEffect(() => {
    storage.saveHistory(history);
  }, [history]);
  useEffect(() => {
    storage.saveSettings(settings);
  }, [settings]);

  // 防止同一课时短时间内重复写 history（如重新渲染触发）
  const recentVisitRef = useRef<Map<string, number>>(new Map());

  const pushHistory = useCallback(
    (type: HistoryEventType, payload: Omit<Partial<HistoryEvent>, "type">) => {
      const event: HistoryEvent = {
        id: uid(),
        type,
        at: Date.now(),
        ...payload,
      };
      setHistory((prev) => [event, ...prev].slice(0, 500));
    },
    [],
  );

  const getLessonProgress = useCallback(
    (moduleId: string, lessonId: string): LessonProgress => {
      const k = lessonKey(moduleId, lessonId);
      return (
        progress.lessons[k] ?? {
          completed: false,
          doneBlocks: [],
          lastVisitedAt: 0,
        }
      );
    },
    [progress],
  );

  const markVisit = useCallback(
    (moduleId: string, lessonId: string) => {
      const k = lessonKey(moduleId, lessonId);
      const now = Date.now();
      const last = recentVisitRef.current.get(k) ?? 0;
      const shouldRecord = now - last > 5000; // 5s 内重复访问不重复写历史
      recentVisitRef.current.set(k, now);

      setProgress((prev) => {
        const existing = prev.lessons[k] ?? {
          completed: false,
          doneBlocks: [],
          lastVisitedAt: 0,
        };
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [k]: { ...existing, lastVisitedAt: now },
          },
          lastLocation: { moduleId, lessonId, at: now },
        };
      });

      if (shouldRecord) {
        const ref = findLesson(moduleId, lessonId);
        pushHistory("lesson_open", {
          moduleId,
          lessonId,
          label: ref ? `打开课时：${ref.lesson.title}` : "打开课时",
        });
      }
    },
    [pushHistory],
  );

  const markBlockDone = useCallback(
    (moduleId: string, lessonId: string, blockId: string, meta?: Record<string, unknown>) => {
      const k = lessonKey(moduleId, lessonId);
      let changed = false;
      setProgress((prev) => {
        const existing = prev.lessons[k] ?? {
          completed: false,
          doneBlocks: [],
          lastVisitedAt: Date.now(),
        };
        if (existing.doneBlocks.includes(blockId)) return prev;
        changed = true;
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [k]: {
              ...existing,
              doneBlocks: [...existing.doneBlocks, blockId],
              lastVisitedAt: Date.now(),
            },
          },
        };
      });
      if (changed) {
        pushHistory("block_complete", {
          moduleId,
          lessonId,
          blockId,
          meta,
          label: "完成一个互动",
        });
      }
    },
    [pushHistory],
  );

  const markLessonComplete = useCallback(
    (moduleId: string, lessonId: string, quizScore?: number) => {
      const k = lessonKey(moduleId, lessonId);
      let firstTime = false;
      setProgress((prev) => {
        const existing = prev.lessons[k] ?? {
          completed: false,
          doneBlocks: [],
          lastVisitedAt: Date.now(),
        };
        if (!existing.completed) firstTime = true;
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [k]: {
              ...existing,
              completed: true,
              quizScore: quizScore ?? existing.quizScore,
              lastVisitedAt: Date.now(),
            },
          },
        };
      });
      if (firstTime) {
        const ref = findLesson(moduleId, lessonId);
        pushHistory("lesson_complete", {
          moduleId,
          lessonId,
          label: ref ? `完成课时：${ref.lesson.title}` : "完成课时",
        });
      }
    },
    [pushHistory],
  );

  const toggleLessonComplete = useCallback(
    (moduleId: string, lessonId: string) => {
      const k = lessonKey(moduleId, lessonId);
      setProgress((prev) => {
        const existing = prev.lessons[k] ?? {
          completed: false,
          doneBlocks: [],
          lastVisitedAt: Date.now(),
        };
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [k]: {
              ...existing,
              completed: !existing.completed,
              lastVisitedAt: Date.now(),
            },
          },
        };
      });
    },
    [],
  );

  const recordQuiz = useCallback(
    (moduleId: string, lessonId: string, blockId: string, score: number) => {
      const k = lessonKey(moduleId, lessonId);
      setProgress((prev) => {
        const existing = prev.lessons[k] ?? {
          completed: false,
          doneBlocks: [],
          lastVisitedAt: Date.now(),
        };
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [k]: {
              ...existing,
              quizScore: Math.max(existing.quizScore ?? 0, score),
            },
          },
        };
      });
      pushHistory(score >= 0.6 ? "quiz_pass" : "quiz_fail", {
        moduleId,
        lessonId,
        blockId,
        meta: { score },
        label: `小测得分 ${Math.round(score * 100)}%`,
      });
    },
    [pushHistory],
  );

  const saveSettings = useCallback((s: AppSettings) => {
    setSettings((prev) => ({ ...prev, ...s }));
  }, []);

  const resetAll = useCallback(() => {
    setProgress({ lessons: {} });
    setHistory([
      {
        id: uid(),
        type: "reset",
        at: Date.now(),
        label: "已重置全部进度",
      },
    ]);
  }, []);

  const moduleCompletionRate = useCallback(
    (moduleId: string) => {
      const m = curriculum.find((x) => x.id === moduleId);
      if (!m) return 0;
      const total = m.lessons.length;
      if (total === 0) return 0;
      const done = m.lessons.filter(
        (l) => progress.lessons[lessonKey(moduleId, l.id)]?.completed,
      ).length;
      return done / total;
    },
    [progress],
  );

  const totalLessonsCount = useMemo(() => totalLessons(), []);
  const completedLessonsCount = useMemo(
    () => Object.values(progress.lessons).filter((l) => l.completed).length,
    [progress],
  );
  const overallPercent = useMemo(
    () =>
      totalLessonsCount === 0
        ? 0
        : Math.round((completedLessonsCount / totalLessonsCount) * 100),
    [completedLessonsCount, totalLessonsCount],
  );

  const value: ProgressContextValue = {
    progress,
    history,
    settings,
    totalLessonsCount,
    completedLessonsCount,
    overallPercent,
    getLessonProgress,
    markVisit,
    markBlockDone,
    markLessonComplete,
    toggleLessonComplete,
    recordQuiz,
    saveSettings,
    resetAll,
    moduleCompletionRate,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress 必须在 ProgressProvider 内使用");
  return ctx;
}
