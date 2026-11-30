"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { hashPassword, verifyPassword } from "@/lib/auth/password";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

type AuthSession = {
  userId: string;
  isGuest: boolean;
};

type AuthStore = {
  users: AuthUser[];
  session: AuthSession | null;
  signUp: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<{ ok: true } | { ok: false; message: string }>;
  signIn: (input: {
    email: string;
    password: string;
  }) => Promise<{ ok: true } | { ok: false; message: string }>;
  continueAsGuest: () => void;
  signOut: () => void;
  getCurrentUser: () => AuthUser | null;
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `user-${Date.now()}`;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      users: [],
      session: null,
      signUp: async ({ name, email, password }) => {
        const cleanName = name.trim();
        const cleanEmail = normalizeEmail(email);

        if (cleanName.length < 2) {
          return { ok: false, message: "Ism kamida 2 ta belgidan iborat bo'lsin." };
        }
        if (!cleanEmail.includes("@") || cleanEmail.length < 5) {
          return { ok: false, message: "Email manzilini to'g'ri kiriting." };
        }
        if (password.length < 6) {
          return { ok: false, message: "Parol kamida 6 ta belgidan iborat bo'lsin." };
        }
        if (get().users.some((user) => user.email === cleanEmail)) {
          return { ok: false, message: "Bu email bilan akkaunt allaqachon bor." };
        }

        const passwordHash = await hashPassword(password);
        const user: AuthUser = {
          id: createId(),
          name: cleanName,
          email: cleanEmail,
          passwordHash,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          users: [...state.users, user],
          session: { userId: user.id, isGuest: false },
        }));

        return { ok: true };
      },
      signIn: async ({ email, password }) => {
        const cleanEmail = normalizeEmail(email);
        const user = get().users.find((item) => item.email === cleanEmail);

        if (!user) {
          return { ok: false, message: "Email yoki parol noto'g'ri." };
        }

        const matches = await verifyPassword(password, user.passwordHash);
        if (!matches) {
          return { ok: false, message: "Email yoki parol noto'g'ri." };
        }

        set({ session: { userId: user.id, isGuest: false } });
        return { ok: true };
      },
      continueAsGuest: () => {
        set({
          session: {
            userId: "guest",
            isGuest: true,
          },
        });
      },
      signOut: () => set({ session: null }),
      getCurrentUser: () => {
        const { session, users } = get();
        if (!session || session.isGuest) {
          return null;
        }
        return users.find((user) => user.id === session.userId) ?? null;
      },
    }),
    {
      name: "excel-bi-auth",
      skipHydration: true,
      partialize: (state) => ({
        users: state.users,
        session: state.session,
      }),
    },
  ),
);

export function getAuthScopeId() {
  const session = useAuthStore.getState().session;
  if (!session) {
    return "anonymous";
  }
  return session.isGuest ? "guest" : session.userId;
}
