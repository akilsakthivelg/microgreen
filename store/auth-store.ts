import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  rememberMe: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  setRememberMe: (value: boolean) => void;
}

const ADMIN_USER: User = {
  id: "user-admin",
  username: "admin",
  name: "Akash Verma",
  role: "admin",
  franchiseId: "fr-admin",
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      rememberMe: false,
      login: async (username: string, password: string) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1200));
        const success = username === "admin" && password === "123";
        if (success) {
          set({ user: ADMIN_USER, isAuthenticated: true, isLoading: false });
        } else {
          set({ isLoading: false });
        }
        return success;
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      setRememberMe: (value) => set({ rememberMe: value }),
    }),
    {
      name: "microgreen-auth",
      partialize: (state) =>
        state.rememberMe
          ? { user: state.user, isAuthenticated: state.isAuthenticated, rememberMe: state.rememberMe }
          : { rememberMe: state.rememberMe },
    }
  )
);
