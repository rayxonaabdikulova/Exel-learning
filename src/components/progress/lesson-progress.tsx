"use client";

import { CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { cn } from "@/lib/utils";
import { useLessonStore } from "@/store/lesson-store";

function ProgressBar({ value }: { value: number }) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className="relative h-1 w-full overflow-hidden rounded-full bg-muted"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
      aria-label={`Bajarildi: ${safeValue} foiz`}
    >
      <div
        className="h-full bg-primary transition-all duration-300"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

export function LessonProgress() {
  const mounted = useMounted();
  const storeHydrated = useStoreHydrated();
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const lessons = useLessonStore((state) => state.lessons);
  const resetProgress = useLessonStore((state) => state.resetProgress);

  const isReady = mounted && storeHydrated;
  const completedCount = completedLessonIds.length;
  const totalCount = lessons.length;
  const percent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const displayCount = isReady ? completedCount : null;
  const displayPercent = isReady ? percent : null;

  return (
    <div className="space-y-2 rounded-lg border border-border bg-background/80 p-2.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold">O&apos;quv progress</h3>
        <span
          className={cn(
            "text-[11px] text-muted-foreground tabular-nums",
            !isReady && "animate-pulse",
          )}
        >
          {isReady ? `${displayCount}/${totalCount}` : "…"}
        </span>
      </div>

      <ProgressBar value={isReady ? percent : 0} />
      <p className="text-[11px] text-muted-foreground tabular-nums">
        {isReady ? `Bajarildi: ${displayPercent}%` : "Progress yuklanmoqda…"}
      </p>

      <div className="flex items-center gap-1.5 text-[11px] leading-snug text-muted-foreground">
        {isReady && percent >= 100 ? (
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
        ) : (
          <Circle className="h-3.5 w-3.5 shrink-0" />
        )}
        {isReady && percent >= 100
          ? "Tabriklaymiz! Barcha darslar bajarildi."
          : "«Javobni tekshirish» muvaffaqiyatli bo'lganda progress yangilanadi."}
      </div>

      {isReady && completedCount > 0 ? (
        <Button
          variant="outline"
          size="sm"
          className="h-7 w-full text-xs"
          onClick={() => {
            resetProgress();
            toast.message("Progress qayta boshlandi.");
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Progressni tozalash
        </Button>
      ) : null}
    </div>
  );
}
