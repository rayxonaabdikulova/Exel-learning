"use client";

import { GripHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

type SheetDragHandleProps = {
  onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void;
  className?: string;
  label?: string;
};

export function SheetDragHandle({ onPointerDown, className, label }: SheetDragHandleProps) {
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      aria-label={label ?? "Jadval balandligini o'zgartirish"}
      onPointerDown={onPointerDown}
      className={cn(
        "group flex cursor-row-resize items-center justify-center",
        "bg-muted/50 hover:bg-primary/15 active:bg-primary/25",
        className,
      )}
    >
      <GripHorizontal className="h-4 w-4 text-muted-foreground opacity-80 group-hover:opacity-100" />
    </div>
  );
}
