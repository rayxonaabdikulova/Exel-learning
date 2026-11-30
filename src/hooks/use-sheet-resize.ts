"use client";

import { RefObject, useCallback, useEffect, useRef } from "react";

import {
  DEFAULT_SHEET_HEIGHT,
  MAX_SHEET_HEIGHT,
  MIN_SHEET_HEIGHT,
} from "@/lib/sheet/sheet-layout";
import { useLessonStore } from "@/store/lesson-store";

export function useSheetResize(sheetHostRef?: RefObject<HTMLElement | null>) {
  const setSheetHeight = useLessonStore((state) => state.setSheetHeight);
  const startYRef = useRef(0);
  const startHeightRef = useRef(DEFAULT_SHEET_HEIGHT);
  const draggingRef = useRef(false);

  const resolveStartHeight = useCallback(() => {
    const state = useLessonStore.getState();
    if (state.sheetSizeMode === "fill" && sheetHostRef?.current) {
      return Math.round(sheetHostRef.current.getBoundingClientRect().height);
    }
    return state.sheetHeight;
  }, [sheetHostRef]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      draggingRef.current = true;
      startYRef.current = event.clientY;

      const startHeight = resolveStartHeight();
      startHeightRef.current = startHeight;
      setSheetHeight(startHeight);

      event.currentTarget.setPointerCapture(event.pointerId);
      document.body.style.cursor = "row-resize";
      document.body.style.userSelect = "none";
    },
    [resolveStartHeight, setSheetHeight],
  );

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (!draggingRef.current) {
        return;
      }
      const delta = event.clientY - startYRef.current;
      const nextHeight = Math.min(
        MAX_SHEET_HEIGHT,
        Math.max(MIN_SHEET_HEIGHT, startHeightRef.current - delta),
      );
      setSheetHeight(nextHeight);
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
  }, [setSheetHeight]);

  return { onPointerDown, minHeight: MIN_SHEET_HEIGHT, maxHeight: MAX_SHEET_HEIGHT };
}
