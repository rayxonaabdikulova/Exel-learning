import { Sheet } from "@fortune-sheet/core";
import { WorkbookInstance } from "@fortune-sheet/react";

import {
  getLessonValidationRules,
  validateLessonAnswer,
} from "@/lib/sheet/validators";
import { Lesson } from "@/types/lesson";
import { SheetData } from "@/types/sheet";

export type FormulaPreviewStatus = "empty" | "typing" | "almost" | "ready";

function getStatusForTarget(
  lesson: Lesson,
  sheets: Sheet[] | SheetData,
  workbook?: WorkbookInstance | null,
  targetRow?: number,
  targetCol?: number,
): FormulaPreviewStatus {
  const sheetList = Array.isArray(sheets) ? sheets : sheets;
  const target = {
    row: targetRow ?? lesson.validation.targetCell.row,
    col: targetCol ?? lesson.validation.targetCell.col,
  };
  const sheet = sheetList[0];
  const cell = sheet?.data?.[target.row]?.[target.col];
  const formula =
    cell && typeof cell === "object" && typeof cell.f === "string" ? cell.f.trim() : "";

  if (!formula) {
    const display =
      cell && typeof cell === "object" && cell.v !== undefined && cell.v !== null
        ? String(cell.v)
        : "";
    if (display) {
      return "almost";
    }
    return "empty";
  }

  if (formula === "=" || formula.length < 3) {
    return "typing";
  }

  return "almost";
}

export function getFormulaPreviewStatus(
  lesson: Lesson,
  sheets: Sheet[] | SheetData,
  workbook?: WorkbookInstance | null,
): FormulaPreviewStatus {
  const sheetList = Array.isArray(sheets) ? sheets : sheets;
  const rules = getLessonValidationRules(lesson);

  for (const rule of rules) {
    const partialLesson: Lesson = {
      ...lesson,
      validation: rule,
      validationSteps: [rule],
    };
    const evaluation = validateLessonAnswer(partialLesson, sheetList, workbook);
    if (!evaluation.ok) {
      return getStatusForTarget(
        lesson,
        sheetList,
        workbook,
        rule.targetCell.row,
        rule.targetCell.col,
      );
    }
  }

  return "ready";
}
