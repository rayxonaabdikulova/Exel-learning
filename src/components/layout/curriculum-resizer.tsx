"use client";

import { GripVertical } from "lucide-react";

import { useCurriculumResize } from "@/hooks/use-curriculum-resize";
import { cn } from "@/lib/utils";

export function CurriculumResizer() {
  const { onPointerDown } = useCurriculumResize();

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Mundarija kengligini o'zgartirish"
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
