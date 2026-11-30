"use client";

import { AlertCircle, ClipboardCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getPendingCheckpoint } from "@/lib/learning/checkpoint-utils";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { useLessonStore } from "@/store/lesson-store";

export function CheckpointBanner() {
  const storeHydrated = useStoreHydrated();
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const completedCheckpointIds = useLessonStore((state) => state.completedCheckpointIds);
  const activeCheckpointId = useLessonStore((state) => state.activeCheckpointId);
  const openCheckpoint = useLessonStore((state) => state.openCheckpoint);

  if (!storeHydrated || activeCheckpointId) {
    return null;
  }

  const pending = getPendingCheckpoint(completedLessonIds, completedCheckpointIds);
  if (!pending) {
    return null;
  }

  return (
    <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-amber-900 dark:text-amber-100">
          Modul tekshiruvi tayyor
        </p>
        <p className="text-[11px] leading-snug text-muted-foreground">{pending.title}</p>
        <Button
          size="sm"
          className="mt-2 h-7 w-full text-xs"
          onClick={() => openCheckpoint(pending.id)}
        >
          <ClipboardCheck className="h-3.5 w-3.5" />
          Tekshiruvni boshlash
        </Button>
      </div>
    </div>
  );
}
