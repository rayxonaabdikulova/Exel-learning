export type LessonModuleId =
  | "module-1"
  | "module-2"
  | "module-3"
  | "module-4"
  | "module-5";

export type ValidationType = "formula" | "value" | "text" | "formulaOrValue";

export type CellAddress = {
  row: number;
  col: number;
};

export type LessonValidationRule = {
  type: ValidationType;
  targetCell: CellAddress;
  expectedFormula?: string;
  expectedValue?: string | number;
  successMessage: string;
  failMessage: string;
};

export type LessonMockSheet = {
  name: string;
  matrix: (string | number | null)[][];
};

export type Lesson = {
  id: string;
  moduleId: LessonModuleId;
  title: string;
  difficulty: "Boshlang'ich" | "Ortacha" | "Ilgor";
  objective: string;
  /** 1–2 jumlalik amaliy vaziyat */
  scenario?: string;
  /** Sodda, tushunarsiz tushuntirish — har doim o‘qiladi */
  plainGuide?: string;
  /** Batafsil: xatolar, farqlar, ish hayotidagi misollar */
  deepDive?: string[];
  /** Faqat To'liq rejimda: BI konteksti, amaliyot, kengaytirilgan maslahatlar */
  fullDetails?: string[];
  /** Faqat To'liq rejimda: formula bo'yicha qisqa izoh */
  formulaNotes?: Record<string, string>;
  /** Har darsda: o'ngdagi jadvalda nima qilish — 3 ta sodda qadam */
  quickStartSteps?: string[];
  theory: string[];
  formulas: string[];
  shortcuts: string[];
  tasks: string[];
  checkHint: string;
  mockSheet: LessonMockSheet;
  /** Asosiy tekshiruv (formula preview va eski darslar uchun) */
  validation: LessonValidationRule;
  /** Bir nechta katak/formula — barchasi to‘g‘ri bo‘lishi kerak */
  validationSteps?: LessonValidationRule[];
};

export type CourseModule = {
  id: LessonModuleId;
  title: string;
  description: string;
  lessons: Lesson[];
};
