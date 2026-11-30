"use client";

import { getLessonLockInfo } from "@/lib/learning/checkpoint-utils";
import { useLessonStore } from "@/store/lesson-store";

export function useLessonLock(lessonId: string) {
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const completedCheckpointIds = useLessonStore((state) => state.completedCheckpointIds);

  return getLessonLockInfo(lessonId, completedLessonIds, completedCheckpointIds);
}
