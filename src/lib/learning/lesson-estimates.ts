/** Taxminiy dars vaqti (daqiqa) — faqat reja uchun */
export const lessonEstimatedMinutes: Record<string, number> = {
  "m1-l1": 6,
  "m1-l2": 8,
  "m1-l3": 6,
  "m2-l1": 7,
  "m2-l2": 9,
  "m2-l3": 8,
  "m3-l1": 7,
  "m3-l2": 7,
  "m3-l3": 6,
  "m3-l4": 8,
  "m4-l1": 8,
  "m4-l2": 7,
  "m4-l3": 7,
  "m4-l4": 9,
  "m5-l1": 7,
  "m5-l2": 8,
  "m5-l3": 9,
  "m5-l4": 8,
  "m5-l5": 7,
};

export function getLessonEstimatedMinutes(lessonId: string): number {
  return lessonEstimatedMinutes[lessonId] ?? 7;
}
