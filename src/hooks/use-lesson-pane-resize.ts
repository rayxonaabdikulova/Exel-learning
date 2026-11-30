"use client";

import { useCallback, useEffect, useRef } from "react";

import {
  clampLessonPanePercent,
  MAX_LESSON_PANE_PERCENT,
  MIN_LESSON_PANE_PERCENT,
} from "@/lib/sheet/sheet-layout";
import { useLessonStore } from "@/store/lesson-store";

export function useLessonPaneResize(containerRef: React.RefObject<HTMLElement | null>) {
  const setLessonPanePercent = useLessonStore((state) => state.setLessonPanePercent);
  const draggingRef = useRef(false);

  const onPointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (!draggingRef.current || !containerRef.current) {
        return;
      }
      const rect = containerRef.current.getBoundingClientRect();
      const relativeX = event.clientX - rect.left;
      const percent = (relativeX / rect.width) * 100;
      setLessonPanePercent(percent);
    };

    const endDrag = () => {
      if (!draggingRef.current) {
        return;
      }
      draggingRef.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [containerRef, setLessonPanePercent]);

  return {
    onPointerDown,
    minPercent: MIN_LESSON_PANE_PERCENT,
    maxPercent: MAX_LESSON_PANE_PERCENT,
  };
}
