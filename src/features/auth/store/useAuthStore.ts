"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getSessionUser } from "@/lib/session";
import type { SessionUser } from "@/types/domain";
interface AuthState {
  user: SessionUser | null;
  accessToken: string | null;
  revision: number;
  hydrated: boolean;
  setAuth: (user: SessionUser, token: string) => void;
  setAccessToken: (token: string) => void;
  setUsername: (username: string) => void;
  logout: () => void;
  setHydrated: () => void;
}
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      revision: 0,
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
      setAuth: (user, token) =>
        set({
          user: { ...getSessionUser(token), username: user.username },
          accessToken: token,
          revision: get().revision + 1,
        }),
      setAccessToken: (token) =>
        set({ user: getSessionUser(token, get().user), accessToken: token }),
      setUsername: (username) => {
        const user = get().user;
        if (user) set({ user: { ...user, username } });
      },
      logout: () => {
        for (const key of [
          "accessToken",
          "roleId",
          "accountId",
          "username",
          "auth-storage",
        ])
          window.localStorage.removeItem(key);
        set({ user: null, accessToken: null, revision: get().revision + 1 });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
      }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
