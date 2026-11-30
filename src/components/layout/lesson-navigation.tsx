"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLessonLock } from "@/hooks/use-lesson-lock";
import { useLessonStore } from "@/store/lesson-store";

export function LessonNavigation() {
  const lessons = useLessonStore((state) => state.lessons);
  const activeLessonId = useLessonStore((state) => state.activeLessonId);
  const goToNextLesson = useLessonStore((state) => state.goToNextLesson);
  const goToPreviousLesson = useLessonStore((state) => state.goToPreviousLesson);
  const openCheckpoint = useLessonStore((state) => state.openCheckpoint);

  const currentIndex = lessons.findIndex((lesson) => lesson.id === activeLessonId);
  const hasPrevious = currentIndex > 0;
  const nextLesson =
    currentIndex >= 0 && currentIndex < lessons.length - 1
      ? lessons[currentIndex + 1]
      : undefined;
  const nextLock = useLessonLock(nextLesson?.id ?? "");

  return (
    <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
      <Button
        variant="outline"
        size="sm"
        onClick={goToPreviousLesson}
        disabled={!hasPrevious}
      >
        <ChevronLeft className="h-4 w-4" />
        Oldingi
      </Button>

      <span className="text-sm text-muted-foreground tabular-nums">
        {currentIndex + 1} / {lessons.length}
      </span>

      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          if (nextLock.locked && nextLock.checkpointId) {
            openCheckpoint(nextLock.checkpointId);
            return;
          }
          goToNextLesson();
        }}
        disabled={currentIndex < 0 || currentIndex >= lessons.length - 1}
        title={
          nextLock.locked ? "Avval modul tekshiruvini yakunlang" : "Keyingi dars"
        }
      >
        {nextLock.locked ? "Tekshiruv" : "Keyingi"}
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
