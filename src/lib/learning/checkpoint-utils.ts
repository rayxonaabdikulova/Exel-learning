import { allCheckpoints } from "@/content/curriculum/checkpoints";
import { allLessons } from "@/content/curriculum/modules";
import { Checkpoint, CheckpointLockInfo } from "@/types/checkpoint";

const LESSON_ORDER = allLessons.map((lesson) => lesson.id);

function lessonIndex(lessonId: string) {
  return LESSON_ORDER.indexOf(lessonId);
}

function isCheckpointUnlocked(
  checkpoint: Checkpoint,
  completedLessonIds: string[],
): boolean {
  return checkpoint.requiredLessonIds.every((id) => completedLessonIds.includes(id));
}

export function getCheckpointById(checkpointId: string): Checkpoint | undefined {
  return allCheckpoints.find((item) => item.id === checkpointId);
}

/** Tekshiruvdan keyingi birinchi dars (masalan m1-l3 → m2-l1) */
export function getFirstLessonIdAfterCheckpoint(checkpointId: string): string | null {
  const checkpoint = getCheckpointById(checkpointId);
  if (!checkpoint) {
    return null;
  }

  const gateIndex = Math.max(
    ...checkpoint.requiredLessonIds.map((id) => lessonIndex(id)),
  );

  const nextIndex = gateIndex + 1;
  if (nextIndex >= 0 && nextIndex < LESSON_ORDER.length) {
    return LESSON_ORDER[nextIndex];
  }

  return null;
}

export function isModuleGateComplete(
  moduleId: string,
  _completedLessonIds: string[],
  completedCheckpointIds: string[],
): boolean {
  const moduleCheckpoints = allCheckpoints.filter((item) => item.moduleId === moduleId);
  if (moduleCheckpoints.length === 0) {
    return true;
  }

  return moduleCheckpoints.every((checkpoint) =>
    completedCheckpointIds.includes(checkpoint.id),
  );
}

/** Birinchi bajarilmagan, lekin shartlari bajarilgan tekshiruv */
/** Davom etish uchun birinchi ochiq (qulflanmagan) bajarilmagan dars */
export function getResumeLessonId(
  completedLessonIds: string[],
  completedCheckpointIds: string[],
): string | null {
  for (const lesson of allLessons) {
    if (completedLessonIds.includes(lesson.id)) {
      continue;
    }
    const lock = getLessonLockInfo(lesson.id, completedLessonIds, completedCheckpointIds);
    if (!lock.locked) {
      return lesson.id;
    }
  }

  const firstIncomplete = allLessons.find((lesson) => !completedLessonIds.includes(lesson.id));
  return firstIncomplete?.id ?? null;
}

export function getPendingCheckpoint(
  completedLessonIds: string[],
  completedCheckpointIds: string[],
): Checkpoint | null {
  for (const checkpoint of allCheckpoints) {
    if (completedCheckpointIds.includes(checkpoint.id)) {
      continue;
    }
    if (isCheckpointUnlocked(checkpoint, completedLessonIds)) {
      return checkpoint;
    }
  }
  return null;
}

/** Keyingi modul/dars blokiga o'tish uchun to'siq */
export function getLessonLockInfo(
  lessonId: string,
  completedLessonIds: string[],
  completedCheckpointIds: string[],
): CheckpointLockInfo {
  const targetIndex = lessonIndex(lessonId);
  if (targetIndex < 0) {
    return { locked: false };
  }

  for (const checkpoint of allCheckpoints) {
    if (completedCheckpointIds.includes(checkpoint.id)) {
      continue;
    }

    if (!isCheckpointUnlocked(checkpoint, completedLessonIds)) {
      continue;
    }

    const gateIndex = Math.max(
      ...checkpoint.requiredLessonIds.map((id) => lessonIndex(id)),
    );

    if (targetIndex > gateIndex) {
      return {
        locked: true,
        checkpointId: checkpoint.id,
        checkpointTitle: checkpoint.title,
      };
    }
  }

  return { locked: false };
}

export function scoreCheckpointQuiz(
  checkpoint: Checkpoint,
  answers: Record<string, number>,
): { correct: number; total: number; percent: number; passed: boolean } {
  const total = checkpoint.questions.length;
  const correct = checkpoint.questions.filter(
    (question) => answers[question.id] === question.correctIndex,
  ).length;
  const percent = total === 0 ? 100 : Math.round((correct / total) * 100);
  const passed = percent >= checkpoint.passScorePercent;

  return { correct, total, percent, passed };
}

export function practicalToLesson(
  checkpoint: Checkpoint,
): import("@/types/lesson").Lesson {
  const { practical } = checkpoint;
  return {
    id: `${checkpoint.id}-practice`,
    moduleId: checkpoint.moduleId,
    title: practical.title,
    difficulty: "Ortacha",
    objective: practical.title,
    theory: [],
    formulas: [],
    shortcuts: [],
    tasks: practical.instructions,
    checkHint: practical.checkHint,
    mockSheet: practical.mockSheet,
    validation: practical.validation,
    validationSteps: practical.validationSteps,
  };
}
