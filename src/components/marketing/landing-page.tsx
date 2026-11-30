"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenCheck,
  ChartColumnIncreasing,
  Keyboard,
  Sparkles,
  Table2,
} from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";

const features = [
  {
    icon: Table2,
    title: "Amaliy spreadsheet",
    text: "Formulani haqiqiy jadvalda yozasiz — nazariya va amaliyot bir ekranda.",
  },
  {
    icon: BookOpenCheck,
    title: "19 ta dars + checkpoint",
    text: "Modul yakunida bilim tekshiruvi. Progress akkauntingizga bog'lanadi.",
  },
  {
    icon: ChartColumnIncreasing,
    title: "BI va Data Science yo'li",
    text: "SUM dan VLOOKUP/IF gacha — hisobot uchun kerakli asoslar.",
  },
  {
    icon: Keyboard,
    title: "Tez ishlash",
    text: "Qisqa yo'llar, maslahatlar va bosqichma-bosqich vazifalar.",
  },
];

export function LandingPage() {
  const router = useRouter();
  const session = useAuthStore((state) => state.session);
  const continueAsGuest = useAuthStore((state) => state.continueAsGuest);

  const startGuest = () => {
    if (!session) {
      continueAsGuest();
    }
    router.push("/learn");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,#d1fae5_0%,transparent_42%),radial-gradient(circle_at_bottom_right,#ecfdf5_0%,transparent_40%),linear-gradient(180deg,#f8faf9_0%,#eef7f2_100%)] text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Sparkles className="size-4" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Excel BI Akademiya
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/sign-in"
            className={cn(buttonVariants({ variant: "ghost" }), "h-9 px-3")}
          >
            Kirish
          </Link>
          <Link
            href="/sign-up"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-9 bg-emerald-700 px-3 hover:bg-emerald-800",
            )}
          >
            Ro&apos;yxatdan o&apos;tish
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-8 md:pt-14">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-white/70 px-3 py-1 text-xs font-medium text-emerald-800 shadow-sm backdrop-blur">
              O&apos;zbek tilida · Interaktiv Excel/Sheets
            </p>
            <h1 className="font-display max-w-xl text-4xl leading-[1.05] font-semibold tracking-tight text-emerald-950 sm:text-5xl md:text-6xl">
              Excel BI Akademiya
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-emerald-950/70 sm:text-lg">
              Formulalarni faqat o&apos;qimaysiz — joyida yozib, tekshirib,
              progress bilan o&apos;rganasiz. BI va Data Science uchun asosiy
              Excel ko&apos;nikmalari.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/sign-up"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 bg-emerald-700 px-5 hover:bg-emerald-800",
                )}
              >
                Bepul boshlash
              </Link>
              <Button
                type="button"
                variant="outline"
                className="h-11 px-5 border-emerald-800/20 bg-white/70"
                onClick={startGuest}
              >
                Darhol mashq qilish
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-emerald-950/65">
              <span>19 amaliy dars</span>
              <span>Checkpoint tekshiruvlari</span>
              <span>Light / Dark rejim</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-emerald-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-emerald-900/10 bg-white/85 p-5 shadow-[0_30px_80px_-40px_rgba(6,78,59,0.55)] backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-emerald-950">Amaliy maydon</p>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
                  Live formula
                </span>
              </div>
              <div className="overflow-hidden rounded-xl border border-border">
                <div className="grid grid-cols-3 border-b border-border bg-emerald-50/80 text-xs font-medium text-emerald-900">
                  <span className="border-r border-border px-3 py-2">A</span>
                  <span className="border-r border-border px-3 py-2">B</span>
                  <span className="px-3 py-2">C</span>
                </div>
                {[
                  ["Hafta", "Sotuvlar", ""],
                  ["1-hafta", "80", ""],
                  ["2-hafta", "120", ""],
                  ["Jami", "=SUM(B2:B3)", "200"],
                ].map((row, index) => (
                  <div
                    key={row.join("-")}
                    className="grid grid-cols-3 border-b border-border text-sm last:border-b-0"
                  >
                    {row.map((cell, cellIndex) => (
                      <span
                        key={`${index}-${cellIndex}`}
                        className={`border-r border-border px-3 py-2.5 last:border-r-0 ${
                          cell.startsWith("=")
                            ? "bg-amber-50 font-mono text-amber-900"
                            : index === 0
                              ? "font-medium text-muted-foreground"
                              : ""
                        }`}
                      >
                        {cell || "\u00A0"}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Javobni tekshirganda formula va natija birga baholanadi —
                xato bo&apos;lsa, aniq maslahat olasiz.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-emerald-900/10 bg-white/75 p-5 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Icon className="size-4" />
                </span>
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.text}
                </p>
              </article>
            );
          })}
        </section>

        <section className="rounded-[1.75rem] border border-emerald-900/10 bg-emerald-950 px-6 py-10 text-emerald-50 shadow-xl sm:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Bugun birinchi formulangizni yozing
              </h2>
              <p className="text-sm leading-relaxed text-emerald-100/75">
                Akkaunt oching — progress saqlansin. Yoki mehmon sifatida
                darhol mashqni boshlang.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/sign-up"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 bg-white px-4 text-emerald-950 hover:bg-emerald-50",
                )}
              >
                Ro&apos;yxatdan o&apos;tish
              </Link>
              <Link
                href="/sign-in"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 border-emerald-100/30 bg-transparent px-4 text-emerald-50 hover:bg-emerald-900",
                )}
              >
                Kirish
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-emerald-900/10 bg-white/50 py-6 text-center text-xs text-muted-foreground backdrop-blur">
        Excel BI Akademiya · Excel va Google Sheets o&apos;quv platformasi
      </footer>
    </div>
  );
}
