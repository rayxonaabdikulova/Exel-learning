"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLessonStore } from "@/store/lesson-store";

type CurriculumToggleProps = {
  compact?: boolean;
};

export function CurriculumToggle({ compact = false }: CurriculumToggleProps) {
  const isCurriculumOpen = useLessonStore((state) => state.isCurriculumOpen);
  const toggleCurriculum = useLessonStore((state) => state.toggleCurriculum);

  const label = isCurriculumOpen ? "Mundarijani yashirish" : "Mundarijani ko'rsatish";
  const Icon = isCurriculumOpen ? PanelLeftClose : PanelLeftOpen;

  if (compact) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="outline"
              size="icon-sm"
              onClick={toggleCurriculum}
              aria-label={label}
              aria-pressed={isCurriculumOpen}
            >
              <Icon className="h-4 w-4" />
            </Button>
          }
        />
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleCurriculum}
      aria-label={label}
      aria-pressed={isCurriculumOpen}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Button>
  );
}
