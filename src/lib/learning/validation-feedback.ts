import { cellAddressToA1 } from "@/lib/learning/cell-address";
import { getLessonValidationRules } from "@/lib/sheet/validators";
import { Lesson } from "@/types/lesson";

type CellSnapshot = {
  formula: string;
  displayValue: string;
};

function normalizeFormula(formula: string): string {
  const cleaned = formula
    .replace(/\s+/g, "")
    .replace(/[×✕∗]/g, "*")
    .replace(/"/g, "'")
    .toUpperCase();
  return cleaned.startsWith("=") ? cleaned : `=${cleaned}`;
}

export function getProgressiveHint(lesson: Lesson, attempt: number): string {
  const rules = getLessonValidationRules(lesson);
  const cell = cellAddressToA1(lesson.validation.targetCell);
  const expectedFormula = lesson.validation.expectedFormula;

  if (attempt <= 1) {
    if (rules.length > 1) {
      const cells = rules.map((rule) => cellAddressToA1(rule.targetCell)).join(", ");
      return `Barcha kerakli kataklar: ${cells}. Har biriga formulani yozing.`;
    }
    return `${cell} katakka o'ting va formulani shu yerga yozing.`;
  }

  if (attempt === 2) {
    return "Formula har doim '=' belgisi bilan boshlanadi.";
  }

  if (attempt === 3 && expectedFormula) {
    return `Masalan: ${expectedFormula}`;
  }

  return lesson.checkHint;
}

export function getDetailedFailMessage(lesson: Lesson, snapshot: CellSnapshot): string {
  const cell = cellAddressToA1(lesson.validation.targetCell);
  const formula = normalizeFormula(snapshot.formula);
  const expected = lesson.validation.expectedFormula
    ? normalizeFormula(lesson.validation.expectedFormula)
    : "";

  if (!snapshot.formula && !snapshot.displayValue) {
    return `${cell} katak bo'sh. Yozish joyi: pastdagi Excel oynasi (yuqoridagi jadvalga emas). ${cell} ni bosing va formula yoki natija kiriting.`;
  }

  if (
    lesson.validation.type !== "formulaOrValue" &&
    !snapshot.formula &&
    snapshot.displayValue
  ) {
    return `${cell} da qiymat bor, lekin formula ko'rinmayapti. Formulani yozing (= bilan).`;
  }

  if (lesson.validation.type === "formulaOrValue") {
    const expectedNumber =
      typeof lesson.validation.expectedValue === "number"
        ? lesson.validation.expectedValue
        : Number(lesson.validation.expectedValue);
    const read = snapshot.displayValue || "(bo'sh)";
    const readFormula = snapshot.formula || "(yo'q)";
    return `${cell} da hozir: ${read}. Formula: ${readFormula}. Kutilgan natija ${expectedNumber} yoki formula ${lesson.validation.expectedFormula ?? ""}. Enter bosganingizdan keyin «Javobni tekshirish» bosing.`;
  }

  if (formula && !formula.startsWith("=")) {
    return "Formula '=' belgisi bilan boshlanishi kerak.";
  }

  if (expected && formula.includes("E1") && expected.includes("E2")) {
    return "Kurs E2 katakda. E1 faqat 'Kurs' sarlavhasi — $E$2 ishlating.";
  }

  if (expected && formula.includes("*E2") && !formula.includes("$E$")) {
    return "Kursni absolyut qiling: $E$2 — aks holda pastga tortganda kurs ham siljiydi.";
  }

  return lesson.validation.failMessage;
}
