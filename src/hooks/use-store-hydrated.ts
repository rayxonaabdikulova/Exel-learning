"use client";

import { useSyncExternalStore } from "react";

import { useLessonStore } from "@/store/lesson-store";

export function useStoreHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useLessonStore.persist.onFinishHydration(onStoreChange),
    () => useLessonStore.persist.hasHydrated(),
    () => false,
  );
}
