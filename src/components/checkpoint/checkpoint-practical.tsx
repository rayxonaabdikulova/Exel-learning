"use client";

import dynamic from "next/dynamic";
import { WorkbookInstance } from "@fortune-sheet/react";
import { AlertTriangle, HelpCircle } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { LiveFormulaStatus } from "@/components/learning/live-formula-status";
import { CheckAnswerButton } from "@/components/spreadsheet/check-answer-button";
import { SheetLoadingSkeleton } from "@/components/spreadsheet/sheet-loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";
import { cellAddressToA1 } from "@/lib/learning/cell-address";
import { practicalToLesson } from "@/lib/learning/checkpoint-utils";
import { getFormulaPreviewStatus } from "@/lib/learning/formula-preview";
import { createSheetFromLesson } from "@/lib/sheet/mock-data";
import {
  getCellAnswerSnapshot,
  validateLessonAnswer,
} from "@/lib/sheet/validators";
import { Checkpoint } from "@/types/checkpoint";
import { SheetData, SheetFeedback } from "@/types/sheet";

const Workbook = dynamic(
  () => import("@fortune-sheet/react").then((m) => m.Workbook),
  { ssr: false, loading: () => <SheetLoadingSkeleton /> },
);

const checkpointSheetConfig = {
  showToolbar: true,
  showFormulaBar: true,
  showSheetTabs: false,
  lang: "en" as const,
};

type CheckpointPracticalProps = {
  checkpoint: Checkpoint;
  onPassed: () => void;
};

export function CheckpointPractical({ checkpoint, onPassed }: CheckpointPracticalProps) {
  const mounted = useMounted();
  const practiceLesson = practicalToLesson(checkpoint);
  const target = checkpoint.practical.validation.targetCell;
  const targetCell = cellAddressToA1(target);

  const workbookRef = useRef<WorkbookInstance | null>(null);
  const [sheetData, setSheetData] = useState<SheetData>(() =>
    createSheetFromLesson(practiceLesson, { compact: true, focusCell: target }),
  );
  const [feedback, setFeedback] = useState<SheetFeedback>({ message: "", isSuccess: false });
  const [showHint, setShowHint] = useState(false);
  const [previewStatus, setPreviewStatus] = useState<
    ReturnType<typeof getFormulaPreviewStatus>
  >("empty");

  const refreshPreview = useCallback(
    (data: SheetData) => {
      const workbook = workbookRef.current;
      const sheets = workbook?.getAllSheets() ?? data;
      setPreviewStatus(getFormulaPreviewStatus(practiceLesson, sheets, workbook));
    },
    [practiceLesson],
  );

  const handleCheck = useCallback(() => {
    const workbook = workbookRef.current;

    if (workbook) {
      try {
        workbook.calculateFormula();
      } catch {
        // ignore
      }
    }

    const liveSheets = workbook?.getAllSheets() ?? sheetData;

    const fromWorkbook = validateLessonAnswer(practiceLesson, liveSheets, workbook);
    const fromState = validateLessonAnswer(practiceLesson, sheetData, null);
    const result = fromWorkbook.ok ? fromWorkbook : fromState.ok ? fromState : fromWorkbook;

    setFeedback({ message: result.message, isSuccess: result.ok });
    refreshPreview(liveSheets);

    if (!result.ok) {
      const snapshot = getCellAnswerSnapshot(practiceLesson, liveSheets, workbook);
      if (!snapshot.displayValue && !snapshot.formula) {
        setFeedback({
          isSuccess: false,
          message: `${targetCell} hali bo'sh. Pastdagi Excel oynasida ${targetCell} ni bosing va yozing (yuqoriga emas).`,
        });
      }
    }

    if (result.ok) {
      onPassed();
    }
  }, [practiceLesson, sheetData, onPassed, refreshPreview, targetCell]);

  if (!mounted) {
    return <SheetLoadingSkeleton />;
  }

  const taskLines = checkpoint.practical.instructions.filter(
    (line) => !line.toLowerCase().includes("natija") && !line.includes("="),
  );
  const expectedFormatLines = checkpoint.practical.expectedFormat ?? [];

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3">
        <p className="flex items-start gap-2 text-sm font-medium text-amber-950 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          Bu tekshiruv — javob oldindan ko&apos;rsatilmaydi. O&apos;zingiz hisoblang va pastdagi
          Excel oynasiga yozing.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <p className="text-sm font-semibold">Topshiriq</p>
        {checkpoint.practical.scenario ? (
          <p className="mt-2 rounded-md border border-sky-500/25 bg-sky-500/10 p-3 text-sm text-sky-950 dark:text-sky-100">
            <strong>Biznes scenario:</strong> {checkpoint.practical.scenario}
          </p>
        ) : null}
        {checkpoint.practical.expectedFormat?.length ? (
          <div className="mt-2 rounded-md border border-indigo-500/25 bg-indigo-500/10 p-3">
            <p className="text-sm font-semibold text-indigo-950 dark:text-indigo-100">
              Kutilgan natija formati
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-indigo-900/90 dark:text-indigo-100/90">
              {expectedFormatLines.map((line) => {
                const parts = line.split(":");
                const rawLabel = parts.length > 1 ? parts[0].trim() : "";
                const description =
                  parts.length > 1 ? parts.slice(1).join(":").trim() : line;
                const isKpi = rawLabel.toUpperCase().startsWith("KPI");
                const numberMatch = rawLabel.match(/\d+/);
                const index = numberMatch?.[0];
                const badgeLabel = isKpi
                  ? `KPI${index ? ` ${index}` : ""}`
                  : `Result${index ? ` ${index}` : ""}`;

                return (
                  <li key={line} className="flex items-start gap-2">
                    <Badge
                      variant="outline"
                      className={
                        isKpi
                          ? "border-indigo-400 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-200"
                          : "border-sky-400 bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-200"
                      }
                    >
                      {badgeLabel}
                    </Badge>
                    <span className="pt-0.5">{description}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
        {checkpoint.practical.termNotes?.length ? (
          <div className="mt-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 p-3">
            <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-100">
              Termin izohi
            </p>
            <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-emerald-900/90 dark:text-emerald-100/90">
              {checkpoint.practical.termNotes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
          {taskLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
          <li>
            <strong className="text-foreground">{targetCell}</strong> katakda jami natijani
            ko&apos;rsating (formula yoki to&apos;g&apos;ri son).
          </li>
          <li>Enter bosib, keyin «Javobni tekshirish» tugmasini bosing.</li>
        </ul>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={() => setShowHint((value) => !value)}
        >
          <HelpCircle className="h-4 w-4" />
          {showHint ? "Yordamni yashirish" : "Yordam kerakmi?"}
        </Button>
        {showHint ? (
          <p className="mt-2 rounded-md bg-muted/50 p-3 text-sm text-muted-foreground">
            {checkpoint.practical.checkHint}
          </p>
        ) : null}
      </div>

      <div className="checkpoint-sheet-host h-[min(55vh,560px)] min-h-[340px] overflow-hidden rounded-xl border-2 border-primary/40 bg-card shadow-md">
        <p className="border-b border-border bg-primary/5 px-3 py-2 text-center text-xs font-medium text-primary">
          Excel maydoni — shu yerga yozasiz ({targetCell})
        </p>
        <Workbook
          ref={workbookRef}
          data={sheetData}
          onChange={(next) => {
            setSheetData(next);
            refreshPreview(next);
          }}
          showToolbar={checkpointSheetConfig.showToolbar}
          showFormulaBar={checkpointSheetConfig.showFormulaBar}
          showSheetTabs={checkpointSheetConfig.showSheetTabs}
          lang={checkpointSheetConfig.lang}
        />
      </div>

      <LiveFormulaStatus status={previewStatus} />

      <CheckAnswerButton
        onCheck={handleCheck}
        message={feedback.message}
        isSuccess={feedback.isSuccess}
      />
    </div>
  );
}
