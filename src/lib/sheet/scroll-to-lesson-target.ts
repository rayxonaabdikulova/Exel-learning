import { WorkbookInstance } from "@fortune-sheet/react";

import { Lesson } from "@/types/lesson";

export function scrollWorkbookToLessonTarget(
  workbook: WorkbookInstance | null,
  _lesson: Lesson,
) {
  if (!workbook) {
    return;
  }

  try {
    workbook.scroll({ scrollTop: 0, scrollLeft: 0 });
  } catch {
    // Workbook may not be ready on the first paint tick.
  }
}
