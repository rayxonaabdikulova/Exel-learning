"use client";

import { AlertCircle, CheckCircle2, LoaderCircle, PenLine } from "lucide-react";

import { FormulaPreviewStatus } from "@/lib/learning/formula-preview";
import { cn } from "@/lib/utils";

const STATUS_COPY: Record<
  FormulaPreviewStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  empty: {
    label: "Maqsad katakka formulani yozing",
    className: "border-border bg-muted/40 text-muted-foreground",
    icon: PenLine,
  },
  typing: {
    label: "Formula yozilmoqda…",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200",
    icon: LoaderCircle,
  },
  almost: {
    label: "Yaxshi! Formulani to'liq yozing yoki «Javobni tekshirish» bosing",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200",
    icon: AlertCircle,
  },
  ready: {
    label: "Formula to'g'ri ko'rinadi — «Javobni tekshirish» bilan tasdiqlang",
    className: "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
    icon: CheckCircle2,
  },
};

export function LiveFormulaStatus({ status }: { status: FormulaPreviewStatus }) {
  const copy = STATUS_COPY[status];
  const Icon = copy.icon;

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md border px-3 py-2 text-sm",
        copy.className,
      )}
      role="status"
    >
      <Icon
        className={cn("h-4 w-4 shrink-0", status === "typing" && "animate-spin")}
      />
      <span>{copy.label}</span>
    </div>
  );
}
