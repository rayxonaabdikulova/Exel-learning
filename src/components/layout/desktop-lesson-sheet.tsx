"use client";

import { useRef } from "react";

import { LessonSheetResizer } from "@/components/layout/lesson-sheet-resizer";
import { LessonPanel } from "@/components/layout/lesson-panel";
import { SheetPanel } from "@/components/layout/sheet-panel";
import { useLessonStore } from "@/store/lesson-store";

export function DesktopLessonSheet() {
  const splitRef = useRef<HTMLDivElement>(null);
  const lessonPanePercent = useLessonStore((state) => state.lessonPanePercent);

  return (
    <div ref={splitRef} className="flex min-h-0 min-w-0 flex-1">
      <div
        className="min-h-0 min-w-0 shrink-0 border-r border-border"
        style={{ width: `${lessonPanePercent}%` }}
      >
        <LessonPanel />
      </div>
      <LessonSheetResizer containerRef={splitRef} />
      <div className="min-h-0 min-w-0 flex-1">
        <SheetPanel />
      </div>
    </div>
  );
}
