"use client";

const LEGACY_KEY = "excel-bi-akademiya-progress";
const GUEST_KEY = "excel-bi-akademiya-progress:guest";

/** Eski (akkauntsiz) progressni mehmon kalitiga ko‘chiradi */
export function migrateLegacyProgress() {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (!legacy) {
      return;
    }
    if (!localStorage.getItem(GUEST_KEY)) {
      localStorage.setItem(GUEST_KEY, legacy);
    }
  } catch {
    // ignore quota / private mode
  }
}
