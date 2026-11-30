import { LessonModuleId, LessonMockSheet, LessonValidationRule } from "@/types/lesson";

export type CheckpointQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type CheckpointPractical = {
  title: string;
  scenario?: string;
  expectedFormat?: string[];
  termNotes?: string[];
  instructions: string[];
  mockSheet: LessonMockSheet;
  validation: LessonValidationRule;
  validationSteps?: LessonValidationRule[];
  checkHint: string;
};

export type Checkpoint = {
  id: string;
  moduleId: LessonModuleId;
  title: string;
  subtitle: string;
  /** Shu darslar tugagach tekshiruv ochiladi */
  requiredLessonIds: string[];
  questions: CheckpointQuestion[];
  practical: CheckpointPractical;
  /** Minimum to'g'ri javob foizi (0–100) */
  passScorePercent: number;
};

export type CheckpointLockInfo = {
  locked: boolean;
  checkpointId?: string;
  checkpointTitle?: string;
};
