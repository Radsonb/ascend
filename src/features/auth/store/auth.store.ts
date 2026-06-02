import { create } from "zustand";
import { AuthUser } from "../types/auth.types";

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  setSession: (token, user) =>
    set({ token, user, isAuthenticated: true }),
  clearSession: () =>
    set({ token: null, user: null, isAuthenticated: false }),
}));