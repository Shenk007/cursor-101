import type { AppProgress, HistoryEvent } from "@/types";

const KEY_PROGRESS = "cursor101.progress.v1";
const KEY_HISTORY = "cursor101.history.v1";
const KEY_SETTINGS = "cursor101.settings.v1";

const MAX_HISTORY = 500;

export interface AppSettings {
  nickname?: string;
  startedAt?: number;
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 容忍存储失败（隐私模式等）
  }
}

export const storage = {
  loadProgress(): AppProgress {
    return safeRead<AppProgress>(KEY_PROGRESS, { lessons: {} });
  },
  saveProgress(p: AppProgress) {
    safeWrite(KEY_PROGRESS, p);
  },
  loadHistory(): HistoryEvent[] {
    return safeRead<HistoryEvent[]>(KEY_HISTORY, []);
  },
  saveHistory(h: HistoryEvent[]) {
    const trimmed = h.slice(0, MAX_HISTORY);
    safeWrite(KEY_HISTORY, trimmed);
  },
  loadSettings(): AppSettings {
    return safeRead<AppSettings>(KEY_SETTINGS, {});
  },
  saveSettings(s: AppSettings) {
    safeWrite(KEY_SETTINGS, s);
  },
  reset() {
    try {
      localStorage.removeItem(KEY_PROGRESS);
      localStorage.removeItem(KEY_HISTORY);
    } catch {
      // ignore
    }
  },
};

export const lessonKey = (moduleId: string, lessonId: string) =>
  `${moduleId}/${lessonId}`;
