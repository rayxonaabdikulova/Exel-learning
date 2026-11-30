"use client";

import dynamic from "next/dynamic";

import { CheckpointFlow } from "@/components/checkpoint/checkpoint-flow";
import { CurriculumResizer } from "@/components/layout/curriculum-resizer";
import { AppOnboarding } from "@/components/onboarding/app-onboarding";
import { SheetLoadingSkeleton } from "@/components/spreadsheet/sheet-loading";
import { useMounted } from "@/hooks/use-mounted";
import { DesktopLessonSheet } from "@/components/layout/desktop-lesson-sheet";
import { useLessonStore } from "@/store/lesson-store";

const SidebarCurriculum = dynamic(
  () =>
    import("@/components/layout/sidebar-curriculum").then(
      (moduleItem) => moduleItem.SidebarCurriculum,
    ),
  { ssr: false },
);

function DesktopDashboard() {
  const isCurriculumOpen = useLessonStore((state) => state.isCurriculumOpen);
  const curriculumWidth = useLessonStore((state) => state.curriculumWidth);
  const activeCheckpointId = useLessonStore((state) => state.activeCheckpointId);

  if (activeCheckpointId) {
    return (
      <div className="hidden h-full min-h-0 lg:flex">
        {isCurriculumOpen ? (
          <>
            <div
              className="min-h-0 shrink-0 overflow-hidden"
              style={{ width: curriculumWidth }}
            >
              <SidebarCurriculum />
            </div>
            <CurriculumResizer />
          </>
        ) : null}
        <div className="min-h-0 min-w-0 flex-1">
          <CheckpointFlow checkpointId={activeCheckpointId} />
        </div>
      </div>
    );
  }

  return (
    <div className="hidden h-full min-h-0 lg:flex">
      {isCurriculumOpen ? (
        <>
          <div
            className="min-h-0 shrink-0 overflow-hidden"
            style={{ width: curriculumWidth }}
          >
            <SidebarCurriculum />
          </div>
          <CurriculumResizer />
        </>
      ) : null}

      <DesktopLessonSheet />
    </div>
  );
}

const MobileDashboard = dynamic(
  () =>
    import("@/components/layout/mobile-dashboard").then(
      (moduleItem) => moduleItem.MobileDashboard,
    ),
  { ssr: false, loading: () => <SheetLoadingSkeleton /> },
);

export function AppShell() {
  const mounted = useMounted();

  if (!mounted) {
    return (
      <main className="flex h-screen w-full items-center justify-center bg-background p-6">
        <div className="w-full max-w-lg">
          <SheetLoadingSkeleton />
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen w-full overflow-hidden bg-background">
      <AppOnboarding />
      <DesktopDashboard />
      <MobileDashboard />
    </main>
  );
}
