"use client";

import { BookOpen, CheckCircle2, TableProperties, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useStoreHydrated } from "@/hooks/use-store-hydrated";
import { useLessonStore } from "@/store/lesson-store";

const STEPS = [
  {
    icon: BookOpen,
    title: "1. Mundarija va dars",
    text: "Chapda darslar, o'rtada tushuntirish: Tez — asosiy material, To'liq — chuqur BI va amaliyot.",
  },
  {
    icon: TableProperties,
    title: "2. Spreadsheetda bajaring",
    text: "O'ngda jadvalda formulani o'zingiz yozasiz — haqiqiy Excel tajribasi.",
  },
  {
    icon: CheckCircle2,
    title: "3. Javobni tekshirish",
    text: "Tayyor bo'lganda tekshiring (Ctrl+Enter). To'g'ri bo'lsa o'quv progressi yangilanadi.",
  },
];

export function AppOnboarding() {
  const storeHydrated = useStoreHydrated();
  const hasSeenOnboarding = useLessonStore((state) => state.hasSeenOnboarding);
  const setHasSeenOnboarding = useLessonStore((state) => state.setHasSeenOnboarding);

  if (!storeHydrated || hasSeenOnboarding) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-lg shadow-xl">
        <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
          <div>
            <CardTitle className="text-lg">Excel BI Akademiyaga xush kelibsiz</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              30 soniyada platformani tushunasiz — keyin birinchi darsni boshlang.
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Yopish"
            onClick={() => setHasSeenOnboarding(true)}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="flex gap-3 rounded-lg border border-border bg-muted/30 p-3"
            >
              <step.icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold">{step.title}</p>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
            </div>
          ))}
          <Button className="w-full" onClick={() => setHasSeenOnboarding(true)}>
            Boshlash
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
