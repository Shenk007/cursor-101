export type Difficulty = "入门" | "进阶" | "高级";

export interface QuizOption {
  id: string;
  text: string;
  correct?: boolean;
  explanation?: string;
}

export interface QuizBlock {
  kind: "quiz";
  id: string;
  question: string;
  multi?: boolean;
  options: QuizOption[];
  hint?: string;
}

export interface ShortcutDrillBlock {
  kind: "shortcut";
  id: string;
  title: string;
  description?: string;
  /** 按下后认为成功的键名组合，对 macOS 与其它平台都生效（统一用 mod 代表 Cmd/Ctrl） */
  combo: string; // 例如 "mod+k", "mod+l", "tab"
  successText?: string;
}

export interface CmdKDemoBlock {
  kind: "cmdk";
  id: string;
  title: string;
  /** 给学习者的示例提示词建议 */
  examplePrompts: string[];
  /** 一段示例代码，让用户体验"被修改" */
  initialCode: string;
  /** 不同提示词 -> 模拟的"AI 改写后"代码 */
  responses: { match: string; result: string; note?: string }[];
}

export interface MentionPickerBlock {
  kind: "mention";
  id: string;
  title: string;
  question: string;
  /** 候选项 */
  candidates: { id: string; label: string; desc: string }[];
  /** 正确答案的 id 列表 */
  correct: string[];
  explanation: string;
}

export interface PromptBuilderBlock {
  kind: "prompt";
  id: string;
  title: string;
  description: string;
  /** 提示词的几个槽位 */
  slots: { id: string; label: string; placeholder: string; options?: string[] }[];
  /** 拼装公式，使用 {slotId} 占位符 */
  template: string;
  tips: string[];
}

export interface CalloutBlock {
  kind: "callout";
  id: string;
  tone: "tip" | "warn" | "info";
  title: string;
  body: string;
}

export interface MarkdownBlock {
  kind: "md";
  id: string;
  content: string;
}

export type LessonBlock =
  | MarkdownBlock
  | CalloutBlock
  | QuizBlock
  | ShortcutDrillBlock
  | CmdKDemoBlock
  | MentionPickerBlock
  | PromptBuilderBlock;

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  estMinutes: number;
  blocks: LessonBlock[];
}

export interface Module {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  difficulty: Difficulty;
  lessons: Lesson[];
}

/* —— 进度与历史 —— */

export interface LessonProgress {
  completed: boolean;
  /** 块级完成状态：quiz/shortcut/mention 等被标记完成的 blockId */
  doneBlocks: string[];
  /** 该课时的小测得分（0~1） */
  quizScore?: number;
  lastVisitedAt: number;
}

export interface AppProgress {
  /** 路径：modules[mid].lessons[lid] */
  lessons: Record<string, LessonProgress>;
  /** 最近一次访问的课时 (moduleId/lessonId)，用于"继续学习" */
  lastLocation?: { moduleId: string; lessonId: string; at: number };
}

export type HistoryEventType =
  | "lesson_open"
  | "lesson_complete"
  | "quiz_pass"
  | "quiz_fail"
  | "block_complete"
  | "reset";

export interface HistoryEvent {
  id: string;
  type: HistoryEventType;
  at: number;
  moduleId?: string;
  lessonId?: string;
  blockId?: string;
  meta?: Record<string, unknown>;
  label?: string;
}
