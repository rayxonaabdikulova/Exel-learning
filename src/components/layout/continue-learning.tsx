"use client";

import { ClipboardCheck, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { allLessons } from "@/content/curriculum/modules";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import {
  getPendingCheckpoint,
  getResumeLessonId,
} from "@/lib/learning/checkpoint-utils";
import { useLessonStore } from "@/store/lesson-store";

export function ContinueLearning() {
  const storeHydrated = useStoreHydrated();
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const completedCheckpointIds = useLessonStore((state) => state.completedCheckpointIds);
  const setActiveLesson = useLessonStore((state) => state.setActiveLesson);
  const openCheckpoint = useLessonStore((state) => state.openCheckpoint);

  if (!storeHydrated) {
    return null;
  }

  const hasProgress =
    completedLessonIds.length > 0 || completedCheckpointIds.length > 0;

  if (!hasProgress) {
    return null;
  }

  const pendingCheckpoint = getPendingCheckpoint(
    completedLessonIds,
    completedCheckpointIds,
  );

  if (pendingCheckpoint) {
    return (
      <Button
        variant="outline"
        size="sm"
        className="h-auto w-full justify-start gap-2 py-2 text-left"
        onClick={() => openCheckpoint(pendingCheckpoint.id)}
      >
        <ClipboardCheck className="h-4 w-4 shrink-0 text-amber-600" />
        <span className="min-w-0">
          <span className="block text-[10px] text-muted-foreground">Davom etish</span>
          <span className="block truncate text-xs font-medium">
            Tekshiruv: {pendingCheckpoint.title}
          </span>
        </span>
      </Button>
    );
  }

  const resumeLessonId = getResumeLessonId(completedLessonIds, completedCheckpointIds);
  const resumeLesson = resumeLessonId
    ? allLessons.find((lesson) => lesson.id === resumeLessonId)
    : null;

  if (!resumeLesson) {
    return null;
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className="h-auto w-full justify-start gap-2 py-2 text-left"
      onClick={() => setActiveLesson(resumeLesson.id)}
    >
      <PlayCircle className="h-4 w-4 shrink-0 text-emerald-600" />
      <span className="min-w-0">
        <span className="block text-[10px] text-muted-foreground">Davom etish</span>
        <span className="block truncate text-xs font-medium">{resumeLesson.title}</span>
      </span>
    </Button>
  );
}
