"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as authApi from "../lib/api/auth";
import * as ordersApi from "../lib/api/orders";
import { useAuthStore } from "../store/auth.store";
import { useCartStore } from "../store/cart.store";

export const useMeQuery = () =>
  useQuery({
    queryKey: ["auth", "me"],
    queryFn: authApi.getMe,
  });

export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);
  const setPendingTwoFactor = useAuthStore((state) => state.setPendingTwoFactor);
  const setCart = useCartStore((state) => state.setCart);

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: async (data) => {
      if (data.requires2FA && data.twoFactorToken) {
        setPendingTwoFactor({ user: data.user, twoFactorToken: data.twoFactorToken });
        return;
      }

      if (data.tokens) {
        setSession({ user: data.user, tokens: data.tokens });
        const cart = await ordersApi.getCart();
        setCart(cart);
        queryClient.invalidateQueries({ queryKey: ["auth"] });
      }
    },
  });
};

export const useRegisterMutation = () => {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      setSession(data);
    },
  });
};

export const useVerify2FALoginMutation = () => {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);
  const setCart = useCartStore((state) => state.setCart);

  return useMutation({
    mutationFn: authApi.verify2FALogin,
    onSuccess: async (data) => {
      if (!data.tokens) return;
      setSession({ user: data.user, tokens: data.tokens });
      const cart = await ordersApi.getCart();
      setCart(cart);
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
  });
};

export const useSetup2FAMutation = () =>
  useMutation({
    mutationFn: authApi.setup2FA,
  });

export const useVerify2FAMutation = () =>
  useMutation({
    mutationFn: authApi.verify2FA,
  });

export const useDisable2FAMutation = () =>
  useMutation({
    mutationFn: authApi.disable2FA,
  });

export const useLogoutMutation = () => {
  const clearSession = useAuthStore((state) => state.clearSession);
  const clearCart = useCartStore((state) => state.clearCart);

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      clearSession();
      clearCart();
    },
  });
};
