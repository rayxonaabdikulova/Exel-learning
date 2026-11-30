"use client";

import { BookOpenCheck, CheckCircle2, Circle, ListChecks, Lock } from "lucide-react";
import { toast } from "sonner";

import { CheckpointBanner } from "@/components/checkpoint/checkpoint-banner";
import { ModuleAdvanceBanner } from "@/components/layout/module-advance-banner";
import { ContinueLearning } from "@/components/layout/continue-learning";
import { CurriculumToggle } from "@/components/layout/curriculum-toggle";
import { useLessonLock } from "@/hooks/use-lesson-lock";
import { ModuleProgress } from "@/components/progress/module-progress";
import { LessonProgress } from "@/components/progress/lesson-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useLessonStore } from "@/store/lesson-store";

export function SidebarCurriculum() {
  const modules = useLessonStore((state) => state.modules);
  const activeLessonId = useLessonStore((state) => state.activeLessonId);
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const setActiveLesson = useLessonStore((state) => state.setActiveLesson);
  const openCheckpoint = useLessonStore((state) => state.openCheckpoint);

  return (
    <aside className="flex h-full min-h-0 flex-col gap-2.5 border-r border-border bg-card p-2.5 text-sm">
      <div className="space-y-0.5">
        <div className="flex items-start justify-between gap-1.5">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold leading-tight">
            <BookOpenCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="truncate">Excel BI Akademiya</span>
          </h2>
          <CurriculumToggle compact />
        </div>
        <p className="text-xs leading-snug text-muted-foreground">
          Darslarni ketma-ket yakunlang. Kenglikni o&apos;ng chetdan tortib o&apos;zgartiring.
        </p>
      </div>

      <LessonProgress />

      <ContinueLearning />

      <CheckpointBanner />

      <ModuleAdvanceBanner />

      <Separator className="my-0.5" />

      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <ListChecks className="h-3.5 w-3.5" />
        O&apos;quv dasturi
      </div>

      <ScrollArea className="min-h-0 flex-1 rounded-md border border-border bg-background/60">
        <div className="space-y-3 p-2">
          {modules.map((moduleItem) => (
            <div key={moduleItem.id} className="space-y-1.5">
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold leading-snug">{moduleItem.title}</p>
                  <ModuleProgress moduleId={moduleItem.id} />
                </div>
                <p className="line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                  {moduleItem.description}
                </p>
              </div>

              <div className="space-y-0.5">
                {moduleItem.lessons.map((lesson) => {
                  const isActive = lesson.id === activeLessonId;
                  const isDone = completedLessonIds.includes(lesson.id);

                  return (
                    <LessonSidebarItem
                      key={lesson.id}
                      lessonId={lesson.id}
                      isActive={isActive}
                      isDone={isDone}
                      title={lesson.title}
                      difficulty={lesson.difficulty}
                      onSelect={() => setActiveLesson(lesson.id)}
                      onOpenCheckpoint={openCheckpoint}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}

function LessonSidebarItem({
  lessonId,
  isActive,
  isDone,
  title,
  difficulty,
  onSelect,
  onOpenCheckpoint,
}: {
  lessonId: string;
  isActive: boolean;
  isDone: boolean;
  title: string;
  difficulty: string;
  onSelect: () => void;
  onOpenCheckpoint: (checkpointId: string) => void;
}) {
  const lock = useLessonLock(lessonId);

  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      size="sm"
      className="h-auto w-full justify-start px-1.5 py-1.5 text-left"
      onClick={() => {
        if (lock.locked && lock.checkpointId) {
          onOpenCheckpoint(lock.checkpointId);
          toast.message("Avval modul tekshiruvini yakunlang.", {
            description: lock.checkpointTitle,
          });
          return;
        }
        onSelect();
      }}
    >
      <div className="flex w-full items-start gap-1.5">
        {lock.locked ? (
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
        ) : isDone ? (
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
        ) : (
          <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs leading-snug">{title}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1">
            <Badge variant="outline" className="h-4 px-1 text-[10px] font-normal">
              {difficulty}
            </Badge>
            {isActive ? (
              <Badge className="h-4 px-1 text-[10px] font-normal">Aktiv</Badge>
            ) : null}
            {lock.locked ? (
              <Badge
                variant="outline"
                className="h-4 border-amber-500/50 px-1 text-[10px] font-normal text-amber-700"
              >
                Tekshiruv
              </Badge>
            ) : null}
          </div>
        </div>
      </div>
    </Button>
  );
}
