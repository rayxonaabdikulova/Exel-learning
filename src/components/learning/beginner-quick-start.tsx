"use client";

import { ListOrdered } from "lucide-react";

type BeginnerQuickStartProps = {
  steps: string[];
};

export function BeginnerQuickStart({ steps }: BeginnerQuickStartProps) {
  if (steps.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-teal-500/30 bg-teal-500/10 p-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-950 dark:text-teal-100">
        <ListOrdered className="h-4 w-4 text-teal-600" />
        Boshlovchi uchun 3 qadam
      </p>
      <ol className="space-y-2">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-start gap-2.5 text-[14px] leading-relaxed text-foreground/90"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
              {index + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
