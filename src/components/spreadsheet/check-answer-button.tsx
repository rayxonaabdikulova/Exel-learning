"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

type CheckAnswerButtonProps = {
  onCheck: () => void;
  message: string;
  isSuccess: boolean;
  disabled?: boolean;
};

export function CheckAnswerButton({
  onCheck,
  message,
  isSuccess,
  disabled = false,
}: CheckAnswerButtonProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        onClick={onCheck}
        variant="default"
        size="default"
        disabled={disabled}
        title="Ctrl+Enter"
      >
        Javobni tekshirish
      </Button>

      {message ? (
        <div
          className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
            isSuccess
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <CircleAlert className="h-4 w-4" />
          )}
          <span>{message}</span>
        </div>
      ) : null}
    </div>
  );
}
