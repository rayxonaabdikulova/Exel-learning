"use client";

import { RefreshCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

type SheetToolbarProps = {
  onReset: () => void;
};

export function SheetToolbar({ onReset }: SheetToolbarProps) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" onClick={onReset}>
        <RefreshCcw className="h-4 w-4" />
        Dars datasini qayta yuklash
      </Button>
    </div>
  );
}
