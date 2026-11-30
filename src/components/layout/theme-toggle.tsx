"use client";

import { Moon, Sun } from "lucide-react";

import { useMounted } from "@/hooks/use-mounted";
import { useThemeToggle } from "@/hooks/use-theme-toggle";
import { Switch } from "@/components/ui/switch";

export function ThemeToggle() {
  const mounted = useMounted();
  const { isDark, toggleTheme } = useThemeToggle();

  if (!mounted) {
    return (
      <div
        className="h-9 w-[88px] rounded-md border border-border bg-card"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2">
      <Sun className="h-4 w-4 text-amber-500" />
      <Switch
        checked={isDark}
        onCheckedChange={toggleTheme}
        aria-label="Mavzuni almashtirish"
      />
      <Moon className="h-4 w-4 text-indigo-500" />
    </div>
  );
}
