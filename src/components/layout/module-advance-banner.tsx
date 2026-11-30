"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { curriculum } from "@/content/curriculum/modules";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { isModuleGateComplete } from "@/lib/learning/checkpoint-utils";
import { useLessonStore } from "@/store/lesson-store";

export function ModuleAdvanceBanner() {
  const storeHydrated = useStoreHydrated();
  const activeLessonId = useLessonStore((state) => state.activeLessonId);
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const completedCheckpointIds = useLessonStore((state) => state.completedCheckpointIds);
  const setActiveLesson = useLessonStore((state) => state.setActiveLesson);
  const lessons = useLessonStore((state) => state.lessons);

  if (!storeHydrated) {
    return null;
  }

  const activeLesson = lessons.find((lesson) => lesson.id === activeLessonId);
  if (!activeLesson) {
    return null;
  }

  const moduleIndex = curriculum.findIndex((item) => item.id === activeLesson.moduleId);
  if (moduleIndex < 0 || moduleIndex >= curriculum.length - 1) {
    return null;
  }

  const currentModule = curriculum[moduleIndex];
  const nextModule = curriculum[moduleIndex + 1];
  const nextLesson = nextModule.lessons[0];

  if (!nextLesson) {
    return null;
  }

  const gateDone = isModuleGateComplete(
    currentModule.id,
    completedLessonIds,
    completedCheckpointIds,
  );

  if (!gateDone || activeLesson.moduleId === nextModule.id) {
    return null;
  }

  return (
    <Button
      variant="default"
      size="sm"
      className="h-auto w-full justify-start gap-2 py-2.5 text-left"
      onClick={() => setActiveLesson(nextLesson.id)}
    >
      <ArrowRight className="h-4 w-4 shrink-0" />
      <span className="min-w-0">
        <span className="block text-[10px] opacity-90">{currentModule.title} tugadi</span>
        <span className="block truncate text-xs font-semibold">{nextModule.title}ni boshlash</span>
      </span>
    </Button>
  );
}
