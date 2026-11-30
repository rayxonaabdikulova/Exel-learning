"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { userScopedStorage } from "@/lib/storage/user-scoped-storage";

import { allLessons, curriculum, defaultLessonId } from "@/content/curriculum/modules";
import {
  getFirstLessonIdAfterCheckpoint,
  getLessonLockInfo,
} from "@/lib/learning/checkpoint-utils";
import {
  clampLessonPanePercent,
  clampSheetHeight,
  DEFAULT_LESSON_PANE_PERCENT,
  DEFAULT_SHEET_HEIGHT,
  SheetSizeMode,
} from "@/lib/sheet/sheet-layout";
import { Lesson } from "@/types/lesson";

type LessonStore = {
  modules: typeof curriculum;
  lessons: Lesson[];
  activeLessonId: string;
  completedLessonIds: string[];
  setActiveLesson: (lessonId: string) => void;
  goToNextLesson: () => void;
  goToPreviousLesson: () => void;
  markLessonComplete: (lessonId: string) => void;
  markLessonIncomplete: (lessonId: string) => void;
  toggleLessonComplete: (lessonId: string) => void;
  getProgressPercent: () => number;
  getActiveLessonIndex: () => number;
  resetProgress: () => void;
  isCurriculumOpen: boolean;
  curriculumWidth: number;
  toggleCurriculum: () => void;
  setCurriculumOpen: (open: boolean) => void;
  setCurriculumWidth: (width: number) => void;
  sheetHeight: number;
  sheetSizeMode: SheetSizeMode;
  setSheetHeight: (height: number) => void;
  setSheetSizeMode: (mode: SheetSizeMode) => void;
  lessonPanePercent: number;
  setLessonPanePercent: (percent: number) => void;
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (seen: boolean) => void;
  formulaReadyByLesson: Record<string, boolean>;
  setFormulaReady: (lessonId: string, ready: boolean) => void;
  completedCheckpointIds: string[];
  activeCheckpointId: string | null;
  openCheckpoint: (checkpointId: string) => void;
  closeCheckpoint: () => void;
  markCheckpointComplete: (checkpointId: string) => void;
  lessonContentMode: "fast" | "full";
  setLessonContentMode: (mode: "fast" | "full") => void;
};

const MIN_CURRICULUM_WIDTH = 200;
const MAX_CURRICULUM_WIDTH = 420;
const DEFAULT_CURRICULUM_WIDTH = 248;

function clampCurriculumWidth(width: number) {
  return Math.min(MAX_CURRICULUM_WIDTH, Math.max(MIN_CURRICULUM_WIDTH, width));
}

function mergeCompletedLessonIds(current: string[], persisted: string[] | undefined) {
  return [...new Set([...current, ...(persisted ?? [])])];
}

export const useLessonStore = create<LessonStore>()(
  persist(
    (set, get) => ({
      modules: curriculum,
      lessons: allLessons,
      activeLessonId: defaultLessonId,
      completedLessonIds: [],
      isCurriculumOpen: true,
      curriculumWidth: DEFAULT_CURRICULUM_WIDTH,
      sheetHeight: DEFAULT_SHEET_HEIGHT,
      sheetSizeMode: "fill",
      lessonPanePercent: DEFAULT_LESSON_PANE_PERCENT,
      hasSeenOnboarding: false,
      formulaReadyByLesson: {},
      completedCheckpointIds: [],
      activeCheckpointId: null,
      lessonContentMode: "fast",
      setLessonContentMode: (mode) => set({ lessonContentMode: mode }),
      setActiveLesson: (lessonId) => set({ activeLessonId: lessonId }),
      setHasSeenOnboarding: (seen) => set({ hasSeenOnboarding: seen }),
      setFormulaReady: (lessonId, ready) =>
        set((state) => ({
          formulaReadyByLesson: {
            ...state.formulaReadyByLesson,
            [lessonId]: ready,
          },
        })),
      openCheckpoint: (checkpointId) => set({ activeCheckpointId: checkpointId }),
      closeCheckpoint: () => set({ activeCheckpointId: null }),
      markCheckpointComplete: (checkpointId) => {
        const nextLessonId = getFirstLessonIdAfterCheckpoint(checkpointId);
        set((state) => ({
          completedCheckpointIds: state.completedCheckpointIds.includes(checkpointId)
            ? state.completedCheckpointIds
            : [...state.completedCheckpointIds, checkpointId],
          activeCheckpointId: null,
          activeLessonId: nextLessonId ?? state.activeLessonId,
        }));
      },
      toggleCurriculum: () =>
        set((state) => ({ isCurriculumOpen: !state.isCurriculumOpen })),
      setCurriculumOpen: (open) => set({ isCurriculumOpen: open }),
      setCurriculumWidth: (width) =>
        set({ curriculumWidth: clampCurriculumWidth(width) }),
      setSheetHeight: (height) =>
        set({ sheetHeight: clampSheetHeight(height), sheetSizeMode: "fixed" }),
      setSheetSizeMode: (mode) => set({ sheetSizeMode: mode }),
      setLessonPanePercent: (percent) =>
        set({ lessonPanePercent: clampLessonPanePercent(percent) }),
      goToNextLesson: () => {
        const { lessons, activeLessonId, completedLessonIds, completedCheckpointIds } =
          get();
        const currentIndex = lessons.findIndex((lesson) => lesson.id === activeLessonId);

        for (let index = currentIndex + 1; index < lessons.length; index += 1) {
          const candidate = lessons[index];
          const lock = getLessonLockInfo(
            candidate.id,
            completedLessonIds,
            completedCheckpointIds,
          );
          if (!lock.locked) {
            set({ activeLessonId: candidate.id });
            return;
          }
        }
      },
      goToPreviousLesson: () => {
        const { lessons, activeLessonId } = get();
        const currentIndex = lessons.findIndex((lesson) => lesson.id === activeLessonId);
        if (currentIndex > 0) {
          set({ activeLessonId: lessons[currentIndex - 1].id });
        }
      },
      markLessonComplete: (lessonId) =>
        set((state) => ({
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId],
        })),
      markLessonIncomplete: (lessonId) =>
        set((state) => ({
          completedLessonIds: state.completedLessonIds.filter((id) => id !== lessonId),
        })),
      toggleLessonComplete: (lessonId) =>
        set((state) => ({
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds.filter((id) => id !== lessonId)
            : [...state.completedLessonIds, lessonId],
        })),
      getProgressPercent: () => {
        const total = get().lessons.length;
        const completed = get().completedLessonIds.length;
        if (total === 0) {
          return 0;
        }
        return Math.round((completed / total) * 100);
      },
      getActiveLessonIndex: () => {
        const { lessons, activeLessonId } = get();
        return lessons.findIndex((lesson) => lesson.id === activeLessonId);
      },
      resetProgress: () =>
        set({
          activeLessonId: defaultLessonId,
          completedLessonIds: [],
          completedCheckpointIds: [],
          activeCheckpointId: null,
        }),
    }),
    {
      name: "excel-bi-akademiya-progress",
      storage: createJSONStorage(() => userScopedStorage),
      skipHydration: true,
      merge: (persisted, current) => {
        const saved = persisted as Partial<LessonStore> | undefined;
        if (!saved) {
          return current;
        }

        return {
          ...current,
          ...saved,
          completedLessonIds: mergeCompletedLessonIds(
            current.completedLessonIds,
            saved.completedLessonIds,
          ),
          completedCheckpointIds: mergeCompletedLessonIds(
            current.completedCheckpointIds ?? [],
            saved.completedCheckpointIds,
          ),
          curriculumWidth: clampCurriculumWidth(
            saved.curriculumWidth ?? current.curriculumWidth,
          ),
          sheetHeight: clampSheetHeight(saved.sheetHeight ?? current.sheetHeight),
          sheetSizeMode: saved.sheetSizeMode ?? current.sheetSizeMode,
          lessonPanePercent: clampLessonPanePercent(
            saved.lessonPanePercent ?? current.lessonPanePercent,
          ),
        };
      },
      partialize: (state) => ({
        activeLessonId: state.activeLessonId,
        completedLessonIds: state.completedLessonIds,
        isCurriculumOpen: state.isCurriculumOpen,
        curriculumWidth: state.curriculumWidth,
        sheetHeight: state.sheetHeight,
        sheetSizeMode: state.sheetSizeMode,
        lessonPanePercent: state.lessonPanePercent,
        hasSeenOnboarding: state.hasSeenOnboarding,
        completedCheckpointIds: state.completedCheckpointIds,
        lessonContentMode: state.lessonContentMode,
      }),
    },
  ),
);
