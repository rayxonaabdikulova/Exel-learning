import { Cell, CellMatrix, CellWithRowAndCol, Sheet } from "@fortune-sheet/core";

import { CellAddress, Lesson } from "@/types/lesson";

type CreateSheetOptions = {
  /** Kamroq bo'sh qator/ustun — tekshiruv va kichik oynalar uchun */
  compact?: boolean;
  /** Boshlang'ich tanlangan katak */
  focusCell?: CellAddress;
};

type CellValue = string | number | null;

function buildCellValue(value: string | number): Cell {
  const isNumber = typeof value === "number";

  return {
    v: value,
    m: String(value),
    ct: {
      fa: "General",
      t: isNumber ? "n" : "g",
    },
  };
}

function celldataToMatrix(
  celldata: CellWithRowAndCol[],
  rowCount: number,
  colCount: number,
): CellMatrix {
  const matrix: CellMatrix = Array.from({ length: rowCount }, () =>
    Array.from({ length: colCount }, () => null),
  );

  celldata.forEach(({ r, c, v }) => {
    if (v && r >= 0 && c >= 0 && r < rowCount && c < colCount) {
      matrix[r][c] = v;
    }
  });

  return matrix;
}

function matrixToCelldata(matrix: CellValue[][]): CellWithRowAndCol[] {
  const celldata: CellWithRowAndCol[] = [];

  matrix.forEach((row, rowIndex) => {
    row.forEach((value, columnIndex) => {
      if (value === null) {
        return;
      }

      celldata.push({
        r: rowIndex,
        c: columnIndex,
        v: buildCellValue(value),
      });
    });
  });

  return celldata;
}

function createSelection(
  row: number,
  col: number,
): Sheet["luckysheet_select_save"] {
  return [
    {
      row: [row, row],
      column: [col, col],
      row_focus: row,
      column_focus: col,
    },
  ];
}

export function createSheetFromLesson(
  lesson: Lesson,
  options?: CreateSheetOptions,
): Sheet[] {
  const matrix = lesson.mockSheet.matrix;
  const maxColumns = matrix.reduce((acc, row) => Math.max(acc, row.length), 0);
  const rowCount = options?.compact
    ? matrix.length + 4
    : Math.max(matrix.length + 8, 24);
  const colCount = options?.compact
    ? maxColumns + 1
    : Math.max(maxColumns + 4, 14);
  const celldata = matrixToCelldata(matrix);
  const data = celldataToMatrix(celldata, rowCount, colCount);

  const focus = options?.focusCell ?? { row: 0, col: 0 };

  return [
    {
      id: `sheet-${lesson.id}`,
      name: lesson.mockSheet.name,
      row: rowCount,
      column: colCount,
      celldata,
      data,
      defaultColWidth: 108,
      defaultRowHeight: 28,
      status: 1,
      order: 0,
      showGridLines: 1,
      luckysheet_select_save: createSelection(focus.row, focus.col),
    },
  ];
}

function getCellFromSheet(
  sheet: Sheet | undefined,
  row: number,
  col: number,
): Cell | null {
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

export function getFormulaFromCell(sheet: Sheet | undefined, row: number, col: number) {
  const cell = getCellFromSheet(sheet, row, col);
  const formula = cell?.f;
  return typeof formula === "string" ? formula.trim() : "";
}

export function getDisplayValueFromCell(
  sheet: Sheet | undefined,
  row: number,
  col: number,
) {
  const cell = getCellFromSheet(sheet, row, col);

  if (!cell) {
    return "";
  }

  if (cell.m !== undefined && cell.m !== null) {
    return String(cell.m).trim();
  }

  if (cell.v !== undefined && cell.v !== null) {
    return String(cell.v).trim();
  }

  return "";
}
