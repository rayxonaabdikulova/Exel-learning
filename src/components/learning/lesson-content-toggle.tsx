"use client";

import { BookOpen, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLessonStore } from "@/store/lesson-store";

export function LessonContentToggle() {
  const mode = useLessonStore((state) => state.lessonContentMode);
  const setMode = useLessonStore((state) => state.setLessonContentMode);

  return (
    <div
      className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5"
      role="group"
      aria-label="Dars ko'rinishi"
    >
      <Button
        type="button"
        variant={mode === "fast" ? "default" : "ghost"}
        size="sm"
        className={cn("h-7 gap-1.5 px-2.5 text-xs", mode === "fast" && "shadow-sm")}
        onClick={() => setMode("fast")}
        aria-pressed={mode === "fast"}
        title="Vazifa, nazariya va asosiy tushuntirish"
      >
        <Zap className="h-3.5 w-3.5" />
        Tez
      </Button>
      <Button
        type="button"
        variant={mode === "full" ? "default" : "ghost"}
        size="sm"
        className={cn("h-7 gap-1.5 px-2.5 text-xs", mode === "full" && "shadow-sm")}
        onClick={() => setMode("full")}
        aria-pressed={mode === "full"}
        title="BI konteksti, xatolar va formula izohlari"
      >
        <BookOpen className="h-3.5 w-3.5" />
        To&apos;liq
      </Button>
    </div>
  );
}
