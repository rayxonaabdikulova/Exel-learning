"use client";

import { useMemo } from "react";

import { useLessonStore } from "@/store/lesson-store";

export function useActiveLesson() {
  const activeLessonId = useLessonStore((state) => state.activeLessonId);
  const lessons = useLessonStore((state) => state.lessons);

  const activeLesson = useMemo(
    () => lessons.find((lesson) => lesson.id === activeLessonId) ?? lessons[0],
    [activeLessonId, lessons],
  );

  return activeLesson;
}
