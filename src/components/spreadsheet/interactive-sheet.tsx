"use client";

import dynamic from "next/dynamic";
import { WorkbookInstance } from "@fortune-sheet/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

import { LiveFormulaStatus } from "@/components/learning/live-formula-status";
import { LessonSuccessBanner } from "@/components/learning/lesson-success-banner";
import { SheetLoadingSkeleton } from "@/components/spreadsheet/sheet-loading";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";
import { useMounted } from "@/hooks/use-mounted";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import {
  FormulaPreviewStatus,
  getFormulaPreviewStatus,
} from "@/lib/learning/formula-preview";
import { getPendingCheckpoint } from "@/lib/learning/checkpoint-utils";
import { getProgressiveHint } from "@/lib/learning/validation-feedback";
import { createSheetFromLesson } from "@/lib/sheet/mock-data";
import { useScrollToLessonTarget } from "@/hooks/use-scroll-to-lesson-target";
import { useSheetWheelScroll } from "@/hooks/use-sheet-wheel-scroll";
import { getLessonValidationRules } from "@/lib/sheet/validators";
import { sheetUiConfig } from "@/lib/sheet/sheet-config";
import { LESSON_SHEET_MIN_HEIGHT } from "@/lib/sheet/sheet-layout";
import { validateLessonAnswer } from "@/lib/sheet/validators";
import { cn } from "@/lib/utils";
import { useLessonStore } from "@/store/lesson-store";
import { Lesson } from "@/types/lesson";
import { SheetData, SheetFeedback } from "@/types/sheet";

import { CheckAnswerButton } from "./check-answer-button";
import { SheetDragHandle } from "./sheet-drag-handle";
import { SheetToolbar } from "./sheet-toolbar";
import { useSheetResize } from "@/hooks/use-sheet-resize";

const Workbook = dynamic(
  () =>
    import("@fortune-sheet/react").then((moduleItem) => {
      return moduleItem.Workbook;
    }),
  {
    ssr: false,
    loading: () => <SheetLoadingSkeleton />,
  },
);

export function InteractiveSheet({ lesson }: { lesson: Lesson }) {
  const mounted = useMounted();
  const storeHydrated = useStoreHydrated();
  const markLessonComplete = useLessonStore((state) => state.markLessonComplete);
  const markLessonIncomplete = useLessonStore((state) => state.markLessonIncomplete);
  const setFormulaReady = useLessonStore((state) => state.setFormulaReady);
  const completedLessonIds = useLessonStore((state) => state.completedLessonIds);
  const completedCheckpointIds = useLessonStore((state) => state.completedCheckpointIds);
  const openCheckpoint = useLessonStore((state) => state.openCheckpoint);
  const sheetHeight = useLessonStore((state) => state.sheetHeight);
  const sheetSizeMode = useLessonStore((state) => state.sheetSizeMode);
  const workbookRef = useRef<WorkbookInstance | null>(null);
  const sheetHostRef = useRef<HTMLDivElement | null>(null);

  const primaryTarget =
    getLessonValidationRules(lesson)[0]?.targetCell ?? lesson.validation.targetCell;

  const [sheetData, setSheetData] = useState<SheetData>(() =>
    createSheetFromLesson(lesson, { compact: true, focusCell: primaryTarget }),
  );
  const [feedback, setFeedback] = useState<SheetFeedback>({
    message: "",
    isSuccess: false,
  });
  const [failCount, setFailCount] = useState(0);
  const [previewStatus, setPreviewStatus] = useState<FormulaPreviewStatus>("empty");
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  const isLessonDone = completedLessonIds.includes(lesson.id);
  const showSuccessUi = showSuccessBanner && feedback.isSuccess;

  const refreshPreview = useCallback(
    (data: SheetData) => {
      const workbook = workbookRef.current;
      const sheets = workbook?.getAllSheets() ?? data;
      const status = getFormulaPreviewStatus(lesson, sheets, workbook);
      setPreviewStatus(status);
      setFormulaReady(lesson.id, status === "ready");
    },
    [lesson, setFormulaReady],
  );

  const handleCheckAnswer = useCallback(() => {
    if (!storeHydrated) {
      toast.message("Progress yuklanmoqda, bir oz kuting.");
      return;
    }

    const workbook = workbookRef.current;

    if (workbook) {
      try {
        workbook.calculateFormula();
      } catch {
        // Formula engine may not be ready on the first tick; validation still runs.
      }
    }

    const liveSheets = workbook?.getAllSheets() ?? sheetData;
    const evaluation = validateLessonAnswer(lesson, liveSheets, workbook);

    if (evaluation.ok) {
      markLessonComplete(lesson.id);
      setFailCount(0);
      setShowSuccessBanner(true);
      const nextCompleted = [...completedLessonIds, lesson.id];
      const pendingCheckpoint = getPendingCheckpoint(nextCompleted, completedCheckpointIds);
      if (pendingCheckpoint) {
        openCheckpoint(pendingCheckpoint.id);
        toast.success(evaluation.message, {
          description: `${pendingCheckpoint.title} — bilimingizni tekshiring.`,
        });
      }
    } else {
      markLessonIncomplete(lesson.id);
      const nextFail = failCount + 1;
      setFailCount(nextFail);
      const progressiveHint = getProgressiveHint(lesson, nextFail);
      toast.error(evaluation.message, {
        description: progressiveHint,
      });
    }

    setFeedback({ message: evaluation.message, isSuccess: evaluation.ok });
    refreshPreview(liveSheets);
  }, [
    lesson,
    markLessonComplete,
    markLessonIncomplete,
    sheetData,
    storeHydrated,
    failCount,
    refreshPreview,
    completedLessonIds,
    completedCheckpointIds,
    openCheckpoint,
  ]);

  useKeyboardShortcut("Enter", handleCheckAnswer, {
    ctrl: true,
    enabled: mounted && storeHydrated,
  });

  const handleResetSheet = useCallback(() => {
    const freshData = createSheetFromLesson(lesson, {
      compact: true,
      focusCell: primaryTarget,
    });
    setSheetData(freshData);
    workbookRef.current?.updateSheet(freshData);
    setFeedback({ message: "", isSuccess: false });
    setFailCount(0);
    setShowSuccessBanner(false);
    markLessonIncomplete(lesson.id);
    refreshPreview(freshData);
    toast.message("Amaliy jadval qayta yuklandi.");
  }, [lesson, markLessonIncomplete, refreshPreview]);

  const handlePracticeAgain = useCallback(() => {
    setShowSuccessBanner(false);
    setFeedback({ message: "", isSuccess: false });
  }, []);

  const handleSheetChange = useCallback(
    (nextData: SheetData) => {
      setSheetData(nextData);
      refreshPreview(nextData);
    },
    [refreshPreview],
  );

  useScrollToLessonTarget(workbookRef, lesson, [lesson.id]);
  useSheetWheelScroll(sheetHostRef, mounted);
  const { onPointerDown: onSheetResizePointerDown } = useSheetResize(sheetHostRef);

  if (!mounted) {
    return (
      <div className="flex h-full min-h-0 flex-col bg-background p-4">
        <SheetLoadingSkeleton />
      </div>
    );
  }

  const sheetFillsPane = sheetSizeMode === "fill";

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 overflow-hidden bg-background p-4">
      <div className="flex shrink-0 flex-col gap-3">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-base font-semibold">{lesson.title}</p>
          <p className="text-sm text-muted-foreground">
            Mashq jadvali: {lesson.mockSheet.name}
          </p>
        </div>
        <CheckAnswerButton
          onCheck={handleCheckAnswer}
          message={showSuccessUi ? "" : feedback.message}
          isSuccess={feedback.isSuccess}
          disabled={!storeHydrated}
        />
      </div>

      {showSuccessUi ? (
        <div className="shrink-0">
          <LessonSuccessBanner
            lessonId={lesson.id}
            message={feedback.message}
            onPracticeAgain={handlePracticeAgain}
          />
        </div>
      ) : !isLessonDone ? (
        <div className="shrink-0">
          <LiveFormulaStatus status={previewStatus} />
        </div>
      ) : null}

      <div className="flex shrink-0 items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Tekshirish: <kbd className="rounded border px-1">Ctrl</kbd> +{" "}
          <kbd className="rounded border px-1">Enter</kbd>
        </p>
        <SheetToolbar onReset={handleResetSheet} />
      </div>
      </div>

      <div
        ref={sheetHostRef}
        className={cn(
          "lesson-sheet-host flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm [&_.fortune-toolbar]:shrink-0",
          !sheetFillsPane && "shrink-0",
        )}
        style={
          sheetFillsPane
            ? { minHeight: LESSON_SHEET_MIN_HEIGHT }
            : { height: Math.max(sheetHeight, LESSON_SHEET_MIN_HEIGHT) }
        }
      >
        <SheetDragHandle
          onPointerDown={onSheetResizePointerDown}
          className="h-4 shrink-0 rounded-t-xl border-b border-border/70"
          label="Jadval maydonini yuqoriga kengaytirish"
        />
        <div className="min-h-0 flex-1">
          <Workbook
            key={lesson.id}
            ref={workbookRef}
            data={sheetData}
            onChange={handleSheetChange}
            showToolbar={sheetUiConfig.showToolbar}
            showFormulaBar={sheetUiConfig.showFormulaBar}
            showSheetTabs={sheetUiConfig.showSheetTabs}
            lang={sheetUiConfig.lang}
          />
        </div>
      </div>
    </div>
  );
}
