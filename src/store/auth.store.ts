import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthTokens, AuthUser } from "../types/auth.types";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  pendingTwoFactorToken: string | null;
  pendingTwoFactorUser: AuthUser | null;
  setSession: (payload: { user: AuthUser; tokens: AuthTokens }) => void;
  setPendingTwoFactor: (payload: { user: AuthUser; twoFactorToken: string }) => void;
  setTokens: (tokens: AuthTokens) => void;
  clearSession: () => void;
}

const setAccessTokenCookie = (accessToken: string | null) => {
  if (typeof document === "undefined") return;
  if (!accessToken) {
    document.cookie = "accessToken=; Path=/; Max-Age=0; SameSite=Lax";
    return;
  }
  document.cookie = `accessToken=${accessToken}; Path=/; SameSite=Lax`;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      pendingTwoFactorToken: null,
      pendingTwoFactorUser: null,
      setSession: ({ user, tokens }) => {
        setAccessTokenCookie(tokens.accessToken);
        set({
          user,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          pendingTwoFactorToken: null,
          pendingTwoFactorUser: null,
        });
      },
      setPendingTwoFactor: ({ user, twoFactorToken }) =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          pendingTwoFactorToken: twoFactorToken,
          pendingTwoFactorUser: user,
        }),
      setTokens: (tokens) => {
        setAccessTokenCookie(tokens.accessToken);
        set({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        });
      },
      clearSession: () => {
        setAccessTokenCookie(null);
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          pendingTwoFactorToken: null,
          pendingTwoFactorUser: null,
        });
      },
    }),
    {
      name: "marketplace-auth",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    },
  ),
);
