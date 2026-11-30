"use client";

import { useEffect, RefObject } from "react";

/** Jadval ustida g‘ildirak — ichki vertikal scroll */
export function useSheetWheelScroll(hostRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !enabled) {
      return;
    }

    const onWheel = (event: WheelEvent) => {
      const scrollY = host.querySelector<HTMLDivElement>(".luckysheet-scrollbar-y");
      if (!scrollY) {
        return;
      }

      const maxScroll = scrollY.scrollHeight - scrollY.clientHeight;
      if (maxScroll <= 0) {
        return;
      }

      event.preventDefault();
      scrollY.scrollTop = Math.min(
        maxScroll,
        Math.max(0, scrollY.scrollTop + event.deltaY),
      );
    };

    host.addEventListener("wheel", onWheel, { passive: false });
    return () => host.removeEventListener("wheel", onWheel);
  }, [hostRef, enabled]);
}
