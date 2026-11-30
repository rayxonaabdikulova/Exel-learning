"use client";

import { Check, CircleHelp, Clock, Keyboard, Sigma, Target } from "lucide-react";

import { CurriculumToggle } from "@/components/layout/curriculum-toggle";
import { LessonNavigation } from "@/components/layout/lesson-navigation";
import { BeginnerQuickStart } from "@/components/learning/beginner-quick-start";
import { LessonContentToggle } from "@/components/learning/lesson-content-toggle";
import { TaskStepTracker } from "@/components/learning/task-step-tracker";
import { useLessonStore } from "@/store/lesson-store";
import { useActiveLesson } from "@/hooks/use-active-lesson";
import { getLessonEstimatedMinutes } from "@/lib/learning/lesson-estimates";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

function FormulaList({
  formulas,
  notes,
  compact,
}: {
  formulas: string[];
  notes?: Record<string, string>;
  compact?: boolean;
}) {
  const hasNotes = notes && Object.keys(notes).length > 0;

  return (
    <div className="rounded-lg border border-violet-500/25 bg-violet-500/5 p-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Sigma className="h-4 w-4 text-violet-600" />
        Formulalar
      </p>
      {compact ? (
        <div className="flex flex-wrap gap-2 font-mono text-[12px] leading-snug">
          {formulas.map((formula) => (
            <span
              key={formula}
              className="rounded bg-background/80 px-2 py-1 text-foreground"
            >
              {formula}
            </span>
          ))}
        </div>
      ) : hasNotes ? (
        <ul className="space-y-2.5">
          {formulas.map((formula) => (
            <li key={formula} className="rounded bg-background/80 px-2 py-2">
              <p className="font-mono text-[13px] leading-snug">{formula}</p>
              {notes[formula] ? (
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  {notes[formula]}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="space-y-1.5 font-mono text-[13px] leading-snug">
          {formulas.map((formula) => (
            <li key={formula} className="rounded bg-background/80 px-2 py-1">
              {formula}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TheoryList({ items }: { items: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-background/80 p-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <CircleHelp className="h-4 w-4 text-sky-500" />
        Nazariya
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[15px] leading-relaxed">
            <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 text-[14px] leading-relaxed text-foreground/90"
        >
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ExtraLearningSection({
  deepDive,
  fullDetails,
  collapsed,
}: {
  deepDive: string[];
  fullDetails: string[];
  collapsed: boolean;
}) {
  const hasDeep = deepDive.length > 0;
  const hasFull = fullDetails.length > 0;

  if (!hasDeep && !hasFull) {
    return null;
  }

  const body = (
    <div className="space-y-4">
      {hasDeep ? (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Muhim eslatmalar va xatolar
          </p>
          <BulletList items={deepDive} />
        </div>
      ) : null}
      {hasFull ? (
        <div className={hasDeep ? "border-t border-border/60 pt-4" : undefined}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            BI va amaliyot
          </p>
          <BulletList items={fullDetails} />
        </div>
      ) : null}
    </div>
  );

  if (collapsed) {
    return (
      <details className="rounded-lg border border-border bg-muted/20 open:pb-1">
        <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          Qo&apos;shimcha tushuntirish ({deepDive.length + fullDetails.length} ta)
        </summary>
        <div className="border-t border-border/60 px-4 py-3">{body}</div>
      </details>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-muted/20 p-4">
      <p className="mb-3 text-sm font-semibold">Qo&apos;shimcha tushuntirish</p>
      {body}
    </div>
  );
}

function ShortcutsList({ shortcuts }: { shortcuts: string[] }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-muted/30 p-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Keyboard className="h-4 w-4 text-amber-500" />
        Shortcutlar
      </p>
      <ul className="space-y-1.5 text-[14px] leading-snug text-muted-foreground">
        {shortcuts.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function LessonPanel() {
  const lesson = useActiveLesson();
  const isCurriculumOpen = useLessonStore((state) => state.isCurriculumOpen);
  const contentMode = useLessonStore((state) => state.lessonContentMode);

  if (!lesson) {
    return null;
  }

  const minutes = getLessonEstimatedMinutes(lesson.id);
  const isFull = contentMode === "full";
  const guideText = lesson.plainGuide?.trim() ?? "";
  const scenarioText = lesson.scenario?.trim() ?? "";
  const deepDive = lesson.deepDive ?? [];
  const fullDetails = lesson.fullDetails ?? [];
  const extraCount = deepDive.length + fullDetails.length;

  return (
    <section className="flex h-full min-h-0 flex-col bg-muted/20 p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <LessonContentToggle />
        {!isCurriculumOpen ? <CurriculumToggle /> : null}
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{lesson.moduleId.replace("-", " ").toUpperCase()}</Badge>
          <Badge variant="outline">{lesson.difficulty}</Badge>
          <Badge variant="outline" className="gap-1 tabular-nums">
            <Clock className="h-3 w-3" />~{minutes} daqiqa
          </Badge>
        </div>
        <h1 className="text-2xl font-bold leading-tight tracking-tight">{lesson.title}</h1>
        <p className="text-base leading-relaxed text-muted-foreground">{lesson.objective}</p>
      </div>

      <ScrollArea
        key={`${lesson.id}-${contentMode}`}
        className="mt-4 min-h-0 flex-1 rounded-xl border border-border bg-card shadow-sm"
      >
        <div className="space-y-3 p-4">
          <Card size="sm" className="border-sky-500/25 bg-sky-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-sky-900 dark:text-sky-100">
                <Target className="h-5 w-5 text-sky-600" />
                Nima qilamiz?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-[15px] leading-relaxed">
              {scenarioText ? (
                <p className="font-medium text-foreground/95">{scenarioText}</p>
              ) : null}
              {guideText ? (
                <p className="text-foreground/90">{guideText}</p>
              ) : (
                <p className="text-muted-foreground">
                  Pastdagi topshiriqlarni bajaring va o&apos;ngdagi jadvalda formulani yozing.
                </p>
              )}
            </CardContent>
          </Card>

          <TheoryList items={lesson.theory} />
          <FormulaList
            formulas={lesson.formulas}
            notes={isFull ? lesson.formulaNotes : undefined}
            compact={!isFull}
          />
          <BeginnerQuickStart steps={lesson.quickStartSteps ?? []} />
          <TaskStepTracker lesson={lesson} />
          <ShortcutsList shortcuts={lesson.shortcuts} />

          <div className="rounded-lg border border-dashed border-emerald-500/40 bg-emerald-500/5 px-3 py-2.5">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
              Tekshiruvdan oldin
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
              {lesson.checkHint}
            </p>
          </div>

          {isFull ? (
            <ExtraLearningSection
              deepDive={deepDive}
              fullDetails={fullDetails}
              collapsed={false}
            />
          ) : (
            <>
              {deepDive.length > 0 ? (
                <ExtraLearningSection
                  deepDive={deepDive}
                  fullDetails={[]}
                  collapsed
                />
              ) : null}
              {fullDetails.length > 0 ? (
                <p className="text-center text-xs text-muted-foreground">
                  + {fullDetails.length} ta BI mavzusi — «To&apos;liq» rejimda
                </p>
              ) : null}
            </>
          )}
        </div>
      </ScrollArea>

      <div className="mt-4">
        <LessonNavigation />
      </div>
    </section>
  );
}
