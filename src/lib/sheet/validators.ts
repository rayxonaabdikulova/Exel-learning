import { Cell, Sheet } from "@fortune-sheet/core";
import { WorkbookInstance } from "@fortune-sheet/react";

import { cellAddressToA1 } from "@/lib/learning/cell-address";
import { getDetailedFailMessage } from "@/lib/learning/validation-feedback";
import { Lesson, LessonValidationRule } from "@/types/lesson";
import { getDisplayValueFromCell, getFormulaFromCell } from "@/lib/sheet/mock-data";

export type ValidationResult = {
  ok: boolean;
  message: string;
};

type CellSnapshot = {
  formula: string;
  displayValue: string;
};

export function getLessonValidationRules(lesson: Lesson): LessonValidationRule[] {
  if (lesson.validationSteps?.length) {
    return lesson.validationSteps;
  }
  return [lesson.validation];
}

function getCellFromSheet(sheet: Sheet | undefined, row: number, col: number): Cell | null {
  if (!sheet) {
    return null;
  }

  const fromData = sheet.data?.[row]?.[col];
  if (fromData && typeof fromData === "object") {
    return fromData;
  }

  const fromCelldata = sheet.celldata?.find((cell) => cell.r === row && cell.c === col);
  if (fromCelldata?.v && typeof fromCelldata.v === "object") {
    return fromCelldata.v;
  }

  return null;
}

function normalizeFormula(formula: string): string {
  const cleaned = formula
    .replace(/\s+/g, "")
    .replace(/[×✕∗]/g, "*")
    .replace(/"/g, "'")
    .toUpperCase();
  return cleaned.startsWith("=") ? cleaned : `=${cleaned}`;
}

function normalizeFormulaLoose(formula: string): string {
  return normalizeFormula(formula).replace(/\$/g, "");
}

function formulasMatch(actual: string, expected: string): boolean {
  const a = normalizeFormula(actual);
  const e = normalizeFormula(expected);

  if (!a || !e) {
    return false;
  }

  if (a === e) {
    return true;
  }

  return normalizeFormulaLoose(a) === normalizeFormulaLoose(e);
}

function extractFormulaFromCell(cell: Cell | null): string {
  if (!cell) {
    return "";
  }

  if (typeof cell.f === "string" && cell.f.trim().length > 0) {
    const raw = cell.f.trim();
    return raw.startsWith("=") ? raw : `=${raw}`;
  }

  if (typeof cell.m === "string" && cell.m.trim().startsWith("=")) {
    return cell.m.trim();
  }

  return "";
}

function compareAsNumber(expected: number, actualRaw: string): boolean {
  const actual = Number(actualRaw.replace(/,/g, ""));
  return Number.isFinite(actual) && actual === expected;
}

function readCellFromSheets(sheets: Sheet[], row: number, col: number): CellSnapshot {
  const activeSheet = sheets[0];
  const cell = getCellFromSheet(activeSheet, row, col);

  return {
    formula: extractFormulaFromCell(cell) || getFormulaFromCell(activeSheet, row, col),
    displayValue: getDisplayValueFromCell(activeSheet, row, col),
  };
}

function readCellFromWorkbook(
  workbook: WorkbookInstance,
  row: number,
  col: number,
): CellSnapshot {
  try {
    const sheets = workbook.getAllSheets();
    const fromSheets = readCellFromSheets(sheets, row, col);

    let formula = fromSheets.formula;
    let displayValue = fromSheets.displayValue;

    if (!formula) {
      const formulaFromApi = workbook.getCellValue(row, col, { type: "f" });
      if (typeof formulaFromApi === "string" && formulaFromApi.trim().startsWith("=")) {
        formula = formulaFromApi.trim();
      }
    }

    if (!displayValue) {
      const m = workbook.getCellValue(row, col, { type: "m" });
      const v = workbook.getCellValue(row, col, { type: "v" });
      displayValue =
        m !== null && m !== undefined
          ? String(m).trim()
          : v !== null && v !== undefined
            ? String(v).trim()
            : "";
    }

    return { formula, displayValue };
  } catch {
    return { formula: "", displayValue: "" };
  }
}

function resolveCellSnapshotForRule(
  rule: LessonValidationRule,
  sheets: Sheet[],
  workbook?: WorkbookInstance | null,
): CellSnapshot {
  const { row, col } = rule.targetCell;
  const fromSheets = readCellFromSheets(sheets, row, col);

  if (!workbook) {
    return fromSheets;
  }

  const fromWorkbook = readCellFromWorkbook(workbook, row, col);

  return {
    formula: fromWorkbook.formula || fromSheets.formula,
    displayValue: fromWorkbook.displayValue || fromSheets.displayValue,
  };
}

function validateSingleRule(
  lesson: Lesson,
  rule: LessonValidationRule,
  sheets: Sheet[],
  workbook?: WorkbookInstance | null,
): ValidationResult {
  const snapshot = resolveCellSnapshotForRule(rule, sheets, workbook);
  const lessonWithRule: Lesson = { ...lesson, validation: rule };
  const cell = cellAddressToA1(rule.targetCell);

  if (rule.type === "formulaOrValue") {
    const expectedFormula = rule.expectedFormula ?? "";
    const formulaMatches =
      expectedFormula.length > 0 && formulasMatch(snapshot.formula, expectedFormula);

    const expectedNumber =
      typeof rule.expectedValue === "number"
        ? rule.expectedValue
        : Number(rule.expectedValue);
    const valueMatches =
      Number.isFinite(expectedNumber) &&
      compareAsNumber(expectedNumber, snapshot.displayValue);

    if (formulaMatches || valueMatches) {
      return { ok: true, message: rule.successMessage };
    }

    const detail = getDetailedFailMessage(lessonWithRule, snapshot);
    return {
      ok: false,
      message: `${cell}: ${detail}`,
    };
  }

  if (rule.type === "formula") {
    const expectedFormula = rule.expectedFormula ?? "";

    if (formulasMatch(snapshot.formula, expectedFormula)) {
      return { ok: true, message: rule.successMessage };
    }

    const detail = getDetailedFailMessage(lessonWithRule, snapshot);
    return {
      ok: false,
      message: `${cell}: ${detail}`,
    };
  }

  const expectedValue = rule.expectedValue;

  if (typeof expectedValue === "number") {
    if (compareAsNumber(expectedValue, snapshot.displayValue)) {
      return { ok: true, message: rule.successMessage };
    }

    return { ok: false, message: `${cell}: ${rule.failMessage}` };
  }

  if (
    (expectedValue ?? "").toString().trim().toLowerCase() ===
    snapshot.displayValue.toLowerCase()
  ) {
    return { ok: true, message: rule.successMessage };
  }

  return { ok: false, message: `${cell}: ${rule.failMessage}` };
}

export function getCellAnswerSnapshot(
  lesson: Lesson,
  sheets: Sheet[],
  workbook?: WorkbookInstance | null,
) {
  return resolveCellSnapshotForRule(lesson.validation, sheets, workbook);
}

export function validateLessonAnswer(
  lesson: Lesson,
  sheets: Sheet[],
  workbook?: WorkbookInstance | null,
): ValidationResult {
  const rules = getLessonValidationRules(lesson);
  let lastSuccess = rules[0]?.successMessage ?? "To'g'ri!";

  for (const rule of rules) {
    const result = validateSingleRule(lesson, rule, sheets, workbook);
    if (!result.ok) {
      return result;
    }
    lastSuccess = result.message;
  }

  if (rules.length > 1) {
    return {
      ok: true,
      message: `${lastSuccess} Barcha kerakli kataklar to'g'ri.`,
    };
  }

  return { ok: true, message: lastSuccess };
}
