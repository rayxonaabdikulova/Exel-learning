"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { SheetLoadingSkeleton } from "@/components/spreadsheet/sheet-loading";
import { useAuthStore } from "@/store/auth-store";
import { useLessonStore } from "@/store/lesson-store";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const session = useAuthStore((state) => state.session);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      if (!useAuthStore.persist.hasHydrated()) {
        await useAuthStore.persist.rehydrate();
      }

      const nextSession = useAuthStore.getState().session;
      if (!nextSession) {
        router.replace("/sign-in");
        return;
      }

      await useLessonStore.persist.rehydrate();
      if (!cancelled) {
        setReady(true);
      }
    };

    void boot();
    return () => {
      cancelled = true;
    };
  }, [router, session?.userId]);

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background p-6">
        <div className="w-full max-w-lg">
          <SheetLoadingSkeleton />
        </div>
      </main>
    );
  }

  return children;
}
