"use client";

import dynamic from "next/dynamic";
import { FileSpreadsheet } from "lucide-react";

import { SheetLoadingSkeleton } from "@/components/spreadsheet/sheet-loading";
import { useActiveLesson } from "@/hooks/use-active-lesson";
import { CurriculumToggle } from "@/components/layout/curriculum-toggle";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";

const InteractiveSheet = dynamic(
  () =>
    import("@/components/spreadsheet/interactive-sheet").then(
      (moduleItem) => moduleItem.InteractiveSheet,
    ),
  {
    ssr: false,
    loading: () => <SheetLoadingSkeleton />,
  },
);

export function SheetPanel() {
  const lesson = useActiveLesson();

  return (
    <section className="flex h-full min-h-0 flex-col bg-background">
      <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
          <h2 className="text-base font-semibold">Amaliy spreadsheet maydoni</h2>
        </div>
        <div className="flex items-center gap-2">
          <UserMenu />
          <CurriculumToggle compact />
          <ThemeToggle />
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <InteractiveSheet key={lesson.id} lesson={lesson} />
      </div>
    </section>
  );
}
