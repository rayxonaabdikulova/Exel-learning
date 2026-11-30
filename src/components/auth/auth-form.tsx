"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/auth-store";
import { useLessonStore } from "@/store/lesson-store";

type AuthMode = "sign-in" | "sign-up";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const signIn = useAuthStore((state) => state.signIn);
  const signUp = useAuthStore((state) => state.signUp);
  const continueAsGuest = useAuthStore((state) => state.continueAsGuest);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const boot = async () => {
      await Promise.resolve(useAuthStore.persist.rehydrate());
      if (useAuthStore.getState().session) {
        router.replace("/learn");
      }
    };
    void boot();
  }, [router]);

  const goToLearn = async () => {
    await useLessonStore.persist.rehydrate();
    router.push("/learn");
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      const result =
        mode === "sign-up"
          ? await signUp({ name, email, password })
          : await signIn({ email, password });

      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success(mode === "sign-up" ? "Akkaunt yaratildi!" : "Xush kelibsiz!");
      await goToLearn();
    } finally {
      setLoading(false);
    }
  };

  const onGuest = async () => {
    continueAsGuest();
    toast.message("Mehmon sifatida davom etyapsiz.");
    await goToLearn();
  };

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-2 text-center sm:text-left">
        <p className="text-sm font-semibold tracking-[0.18em] text-emerald-700 uppercase">
          Excel BI Akademiya
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
          {mode === "sign-up" ? "Ro'yxatdan o'tish" : "Kirish"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {mode === "sign-up"
            ? "Progressingiz shu qurilmada akkauntingizga bog'lanadi."
            : "Davom etish uchun email va parolingizni kiriting."}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm">
        {mode === "sign-up" ? (
          <div className="space-y-2">
            <Label htmlFor="name">Ism</Label>
            <Input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Masalan: Rayxona"
              required
            />
          </div>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="email@example.com"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Parol</Label>
          <Input
            id="password"
            type="password"
            autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Kamida 6 ta belgi"
            required
            minLength={6}
          />
        </div>

        <Button type="submit" className="h-10 w-full" disabled={loading}>
          {loading
            ? "Kutilmoqda..."
            : mode === "sign-up"
              ? "Akkaunt yaratish"
              : "Kirish"}
        </Button>
      </form>

      <div className="space-y-3 text-center text-sm">
        <Button type="button" variant="outline" className="h-10 w-full" onClick={onGuest}>
          Mehmon sifatida davom etish
        </Button>
        <p className="text-muted-foreground">
          {mode === "sign-up" ? (
            <>
              Allaqachon akkauntingiz bormi?{" "}
              <Link href="/sign-in" className="font-medium text-emerald-700 hover:underline">
                Kirish
              </Link>
            </>
          ) : (
            <>
              Yangimisiz?{" "}
              <Link href="/sign-up" className="font-medium text-emerald-700 hover:underline">
                Ro&apos;yxatdan o&apos;tish
              </Link>
            </>
          )}
        </p>
        <Link href="/" className="inline-block text-muted-foreground hover:text-foreground">
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
