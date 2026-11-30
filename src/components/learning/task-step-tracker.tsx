"use client";

import { CheckCircle2, Circle, CircleDot } from "lucide-react";

import { useLessonStore } from "@/store/lesson-store";
import { Lesson } from "@/types/lesson";
import { cn } from "@/lib/utils";

type TaskStepTrackerProps = {
  lesson: Lesson;
};

export function TaskStepTracker({ lesson }: TaskStepTrackerProps) {
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const formulaReadyByLesson = useLessonStore((state) => state.formulaReadyByLesson);

  const isLessonDone = completedLessonIds.includes(lesson.id);
  const formulaReady = formulaReadyByLesson[lesson.id] ?? false;
  const tasks = lesson.tasks;

  const completedThroughIndex = (() => {
    if (isLessonDone) {
      return tasks.length - 1;
    }
    if (formulaReady) {
      return Math.max(0, tasks.length - 2);
    }
    return -1;
  })();

  const currentIndex = isLessonDone
    ? -1
    : formulaReady
      ? tasks.length - 1
      : Math.min(completedThroughIndex + 1, tasks.length - 1);

  return (
    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-200">
        Keyingi qadamlar
      </p>
      <ol className="space-y-2">
        {tasks.map((task, index) => {
          const isDone = index <= completedThroughIndex || isLessonDone;
          const isCurrent = index === currentIndex && !isLessonDone;

          return (
            <li
              key={task}
              className={cn(
                "flex items-start gap-2 text-sm leading-snug",
                isDone && "text-muted-foreground line-through decoration-emerald-500/50",
                isCurrent && "font-medium text-foreground",
              )}
            >
              {isDone ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              ) : isCurrent ? (
                <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              )}
              <span>
                <span className="mr-1.5 text-xs text-muted-foreground">{index + 1}.</span>
                {task}
              </span>
            </li>
          );
        })}
        {!isLessonDone ? (
          <li className="flex items-start gap-2 text-sm font-medium text-foreground">
            <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              <span className="mr-1.5 text-xs text-muted-foreground">{tasks.length + 1}.</span>
              «Javobni tekshirish» bosing (Ctrl+Enter)
            </span>
          </li>
        ) : null}
      </ol>
    </div>
  );
}
