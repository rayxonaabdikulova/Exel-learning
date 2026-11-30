"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useLessonStore } from "@/store/lesson-store";

export function UserMenu() {
  const router = useRouter();
  const session = useAuthStore((state) => state.session);
  const users = useAuthStore((state) => state.users);
  const signOut = useAuthStore((state) => state.signOut);

  if (!session) {
    return null;
  }

  const user = session.isGuest
    ? null
    : (users.find((item) => item.id === session.userId) ?? null);

  const onSignOut = async () => {
    signOut();
    await useLessonStore.persist.rehydrate();
    router.push("/");
  };

  return (
    <div className="flex items-center gap-2">
      <div className="hidden items-center gap-2 rounded-full border border-border bg-background px-2.5 py-1 text-xs sm:flex">
        <UserRound className="size-3.5 text-emerald-700" />
        <span className="max-w-[140px] truncate font-medium">
          {user ? user.name : "Mehmon"}
        </span>
      </div>
      {session.isGuest ? (
        <Link
          href="/sign-up"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8")}
        >
          Akkaunt ochish
        </Link>
      ) : (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="h-8"
          onClick={onSignOut}
          aria-label="Chiqish"
        >
          <LogOut className="size-3.5" />
          Chiqish
        </Button>
      )}
    </div>
  );
}
