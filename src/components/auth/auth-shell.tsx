import Link from "next/link";
import { Sparkles } from "lucide-react";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,#d1fae5_0%,transparent_45%),linear-gradient(180deg,#f7faf8_0%,#e8f5ee_100%)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-10 lg:grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12">
        <div className="mb-10 hidden max-w-md space-y-4 lg:mb-0 lg:block">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Sparkles className="size-4" />
            </span>
            <span className="font-display text-xl font-semibold">Excel BI Akademiya</span>
          </Link>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-emerald-950">
            O&apos;rganishni saqlab qoling
          </h2>
          <p className="text-sm leading-relaxed text-emerald-950/70">
            Kirish yoki ro&apos;yxatdan o&apos;tish orqali dars progressi shu
            qurilmada akkauntingizga bog&apos;lanadi. Keyinroq cloud auth
            (Clerk/Supabase) ga oson ulanadi.
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
