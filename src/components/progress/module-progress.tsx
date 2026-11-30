"use client";

import { useMemo } from "react";

import { curriculum } from "@/content/curriculum/modules";
import { useMounted } from "@/hooks/use-mounted";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { cn } from "@/lib/utils";
import { useLessonStore } from "@/store/lesson-store";

export function ModuleProgress({ moduleId }: { moduleId: string }) {
  const mounted = useMounted();
  const storeHydrated = useStoreHydrated();
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);

  const { completedCount, totalCount, percent } = useMemo(() => {
    const moduleItem = curriculum.find((item) => item.id === moduleId);
    const total = moduleItem?.lessons.length ?? 0;

    if (!mounted || !storeHydrated) {
      return { completedCount: 0, totalCount: total, percent: 0 };
    }

    const done = (moduleItem?.lessons ?? []).filter((lesson) =>
      completedLessonIds.includes(lesson.id),
    ).length;

    const modulePercent = total === 0 ? 0 : Math.round((done / total) * 100);

    return {
      completedCount: done,
      totalCount: total,
      percent: modulePercent,
    };
  }, [completedLessonIds, moduleId, mounted, storeHydrated]);

  const isReady = mounted && storeHydrated;

  return (
    <div
      className={cn("flex shrink-0 flex-col items-end gap-0.5", !isReady && "opacity-60")}
      title={isReady ? `${percent}% bajarildi` : "Progress yuklanmoqda"}
    >
      <span className="text-[10px] text-muted-foreground tabular-nums">
        {isReady ? `${completedCount}/${totalCount}` : "…"}
      </span>
      <div className="h-1 w-12 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
