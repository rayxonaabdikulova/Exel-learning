"use client";

import { StateStorage } from "zustand/middleware";

import { getAuthScopeId } from "@/store/auth-store";

export const userScopedStorage: StateStorage = {
  getItem: (name) => {
    if (typeof window === "undefined") {
      return null;
    }
    return localStorage.getItem(`${name}:${getAuthScopeId()}`);
  },
  setItem: (name, value) => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(`${name}:${getAuthScopeId()}`, value);
  },
  removeItem: (name) => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.removeItem(`${name}:${getAuthScopeId()}`);
  },
};
