/** Dars jadvalida bir vaqtda ko‘rinadigan qatorlar */
export const LESSON_SHEET_VISIBLE_ROWS = 8;
export const LESSON_SHEET_ROW_HEIGHT = 28;
/** Toolbar + formula bar + ustun sarlavhasi + tortish chizig‘i (tabs yo‘q) */
export const LESSON_SHEET_CHROME_HEIGHT = 124;

export const LESSON_SHEET_MIN_HEIGHT =
  LESSON_SHEET_CHROME_HEIGHT + LESSON_SHEET_VISIBLE_ROWS * LESSON_SHEET_ROW_HEIGHT;

export const MIN_SHEET_HEIGHT = LESSON_SHEET_MIN_HEIGHT;
export const MAX_SHEET_HEIGHT = 1200;
export const DEFAULT_SHEET_HEIGHT = LESSON_SHEET_MIN_HEIGHT;

export type SheetSizeMode = "fill" | "fixed";

export function clampSheetHeight(height: number) {
  return Math.min(MAX_SHEET_HEIGHT, Math.max(MIN_SHEET_HEIGHT, height));
}

export const MIN_LESSON_PANE_PERCENT = 28;
export const MAX_LESSON_PANE_PERCENT = 58;
export const DEFAULT_LESSON_PANE_PERCENT = 40;

export function clampLessonPanePercent(percent: number) {
  return Math.min(MAX_LESSON_PANE_PERCENT, Math.max(MIN_LESSON_PANE_PERCENT, percent));
}
