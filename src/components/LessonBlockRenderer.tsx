import type { LessonBlock } from "@/types";
import Markdown from "./Markdown";
import Callout from "./Callout";
import Quiz from "./Quiz";
import ShortcutDrill from "./ShortcutDrill";
import CmdKDemo from "./CmdKDemo";
import MentionPicker from "./MentionPicker";
import PromptBuilder from "./PromptBuilder";
import { useProgress } from "@/state/ProgressContext";

interface Props {
  moduleId: string;
  lessonId: string;
  block: LessonBlock;
}

export default function LessonBlockRenderer({ moduleId, lessonId, block }: Props) {
  const { getLessonProgress, markBlockDone, recordQuiz } = useProgress();
  const lp = getLessonProgress(moduleId, lessonId);
  const isDone = lp.doneBlocks.includes(block.id);

  switch (block.kind) {
    case "md":
      return <Markdown source={block.content} />;
    case "callout":
      return <Callout block={block} />;
    case "quiz":
      return (
        <Quiz
          block={block}
          initiallyDone={isDone}
          onPass={(score) => {
            if (score >= 0.6) markBlockDone(moduleId, lessonId, block.id);
            recordQuiz(moduleId, lessonId, block.id, score);
          }}
        />
      );
    case "shortcut":
      return (
        <ShortcutDrill
          block={block}
          initiallyDone={isDone}
          onPass={() => markBlockDone(moduleId, lessonId, block.id)}
        />
      );
    case "cmdk":
      return (
        <CmdKDemo
          block={block}
          initiallyDone={isDone}
          onPass={() => markBlockDone(moduleId, lessonId, block.id)}
        />
      );
    case "mention":
      return (
        <MentionPicker
          block={block}
          initiallyDone={isDone}
          onPass={() => markBlockDone(moduleId, lessonId, block.id)}
        />
      );
    case "prompt":
      return (
        <PromptBuilder
          block={block}
          initiallyDone={isDone}
          onPass={() => markBlockDone(moduleId, lessonId, block.id)}
        />
      );
    default:
      return null;
  }
}
