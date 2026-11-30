"use client";

import { useState } from "react";

import { CheckpointFlow } from "@/components/checkpoint/checkpoint-flow";
import { LessonPanel } from "@/components/layout/lesson-panel";
import { SheetPanel } from "@/components/layout/sheet-panel";
import { SidebarCurriculum } from "@/components/layout/sidebar-curriculum";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLessonStore } from "@/store/lesson-store";

type MobileTab = "curriculum" | "lesson" | "sheet";

export function MobileDashboard() {
  const [mobileTab, setMobileTab] = useState<MobileTab>("sheet");
  const isCurriculumOpen = useLessonStore((state) => state.isCurriculumOpen);
  const activeCheckpointId = useLessonStore((state) => state.activeCheckpointId);

  const activeTab: MobileTab =
    !isCurriculumOpen && mobileTab === "curriculum" ? "sheet" : mobileTab;

  if (activeCheckpointId) {
    return (
      <div className="flex h-full flex-col lg:hidden">
        <CheckpointFlow checkpointId={activeCheckpointId} />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col lg:hidden">
      <Tabs
        value={activeTab}
        onValueChange={(value) => setMobileTab(value as MobileTab)}
        className="flex h-full flex-col gap-0"
      >
        <TabsList className="mx-4 mt-3 h-10 w-auto shrink-0 text-base">
          {isCurriculumOpen ? <TabsTrigger value="curriculum">Mundarija</TabsTrigger> : null}
          <TabsTrigger value="lesson">Dars</TabsTrigger>
          <TabsTrigger value="sheet">Amaliyot</TabsTrigger>
        </TabsList>

        {isCurriculumOpen ? (
          <TabsContent value="curriculum" className="min-h-0 flex-1 overflow-hidden">
            <SidebarCurriculum />
          </TabsContent>
        ) : null}

        <TabsContent value="lesson" className="min-h-0 flex-1 overflow-hidden">
          <LessonPanel />
        </TabsContent>

        <TabsContent value="sheet" className="min-h-0 flex-1 overflow-hidden">
          <SheetPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
