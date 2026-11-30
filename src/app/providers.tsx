"use client";

import { ThemeProvider } from "next-themes";
import { useLayoutEffect } from "react";
import { Toaster } from "sonner";

import { TooltipProvider } from "@/components/ui/tooltip";
import { migrateLegacyProgress } from "@/lib/storage/migrate-legacy-progress";
import { useAuthStore } from "@/store/auth-store";
import { useLessonStore } from "@/store/lesson-store";

export function Providers({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    const boot = async () => {
      migrateLegacyProgress();
      if (!useAuthStore.persist.hasHydrated()) {
        await useAuthStore.persist.rehydrate();
      }
      if (!useLessonStore.persist.hasHydrated()) {
        await useLessonStore.persist.rehydrate();
      }
    };
    void boot();
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <TooltipProvider>
        {children}
        <Toaster richColors closeButton position="top-right" />
      </TooltipProvider>
    </ThemeProvider>
  );
}
