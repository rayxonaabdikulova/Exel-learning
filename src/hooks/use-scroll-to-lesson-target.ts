"use client";

import { WorkbookInstance } from "@fortune-sheet/react";
import { useEffect } from "react";

import { scrollWorkbookToLessonTarget } from "@/lib/sheet/scroll-to-lesson-target";
import { Lesson } from "@/types/lesson";

export function useScrollToLessonTarget(
  workbookRef: React.RefObject<WorkbookInstance | null>,
  lesson: Lesson,
  deps: unknown[] = [],
) {
  useEffect(() => {
    let cancelled = false;
    let attempt = 0;

    const tryScroll = () => {
      if (cancelled) {
        return;
      }

      attempt += 1;
      scrollWorkbookToLessonTarget(workbookRef.current, lesson);

      if (attempt < 10) {
        window.setTimeout(tryScroll, 120 * attempt);
      }
    };

    const frame = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      window.setTimeout(tryScroll, 80);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- extra layout deps passed via `deps`
  }, [lesson, workbookRef, ...deps]);
}
