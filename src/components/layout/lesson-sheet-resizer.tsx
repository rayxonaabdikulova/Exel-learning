"use client";

import { GripVertical } from "lucide-react";

import { useLessonPaneResize } from "@/hooks/use-lesson-pane-resize";
import { cn } from "@/lib/utils";

type LessonSheetResizerProps = {
  containerRef: React.RefObject<HTMLElement | null>;
};

export function LessonSheetResizer({ containerRef }: LessonSheetResizerProps) {
  const { onPointerDown } = useLessonPaneResize(containerRef);

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Dars va Excel o'rtasidagi kenglikni o'zgartirish"
      onPointerDown={onPointerDown}
      className={cn(
        "group relative z-10 flex w-1.5 shrink-0 cursor-col-resize items-center justify-center",
        "bg-border/60 hover:bg-primary/30 active:bg-primary/40",
      )}
    >
      <GripVertical className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
