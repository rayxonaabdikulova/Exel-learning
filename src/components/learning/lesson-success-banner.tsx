"use client";

import { ArrowRight, ClipboardCheck, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLessonLock } from "@/hooks/use-lesson-lock";
import { getPendingCheckpoint } from "@/lib/learning/checkpoint-utils";
import { useLessonStore } from "@/store/lesson-store";

type LessonSuccessBannerProps = {
  lessonId: string;
  message: string;
  onPracticeAgain: () => void;
};

export function LessonSuccessBanner({
  lessonId,
  message,
  onPracticeAgain,
}: LessonSuccessBannerProps) {
  const lessons = useLessonStore((state) => state.lessons);
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const completedCheckpointIds = useLessonStore((state) => state.completedCheckpointIds);
  const goToNextLesson = useLessonStore((state) => state.goToNextLesson);
  const openCheckpoint = useLessonStore((state) => state.openCheckpoint);

  const currentIndex = lessons.findIndex((lesson) => lesson.id === lessonId);
  const nextLesson =
    currentIndex >= 0 && currentIndex < lessons.length - 1
      ? lessons[currentIndex + 1]
      : null;
  const nextLock = useLessonLock(nextLesson?.id ?? "");
  const pendingCheckpoint = getPendingCheckpoint(
    completedLessonIds,
    completedCheckpointIds,
  );

  const handleContinue = () => {
    if (nextLock.locked && nextLock.checkpointId) {
      openCheckpoint(nextLock.checkpointId);
      return;
    }
    if (pendingCheckpoint) {
      openCheckpoint(pendingCheckpoint.id);
      return;
    }
    goToNextLesson();
  };

  const continueLabel = (() => {
    if (nextLock.locked && nextLock.checkpointTitle) {
      return `Modul tekshiruvi: ${nextLock.checkpointTitle}`;
    }
    if (pendingCheckpoint) {
      return `Modul tekshiruvi: ${pendingCheckpoint.title}`;
    }
    if (nextLesson) {
      return `Keyingi dars: ${nextLesson.title}`;
    }
    return null;
  })();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3">
      <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">{message}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={onPracticeAgain}>
          <RotateCcw className="h-3.5 w-3.5" />
          Yana mashq
        </Button>
        {continueLabel ? (
          <Button size="sm" onClick={handleContinue}>
            {nextLock.locked || pendingCheckpoint ? (
              <ClipboardCheck className="h-3.5 w-3.5" />
            ) : (
              <ArrowRight className="h-3.5 w-3.5" />
            )}
            <span className="max-w-[220px] truncate">{continueLabel}</span>
          </Button>
        ) : (
          <span className="self-center text-xs text-muted-foreground">
            Kurs yakunlandi — tabriklaymiz!
          </span>
        )}
      </div>
    </div>
  );
}
