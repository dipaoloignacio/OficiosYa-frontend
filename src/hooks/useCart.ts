"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import * as ordersApi from "../lib/api/orders";
import * as paymentsApi from "../lib/api/payments";
import { useCartStore } from "../store/cart.store";

export const useCartQuery = () => {
  const setCart = useCartStore((state) => state.setCart);
  return useQuery({
    queryKey: ["orders", "cart"],
    queryFn: async () => {
      const cart = await ordersApi.getCart();
      setCart(cart);
      return cart;
    },
  });
};

export const useAddCartItemMutation = () => {
  const setCart = useCartStore((state) => state.setCart);
  return useMutation({
    mutationFn: ordersApi.addCartItem,
    onSuccess: (cart) => setCart(cart),
  });
};

export const useUpdateCartItemMutation = () => {
  const setCart = useCartStore((state) => state.setCart);
  return useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      ordersApi.updateCartItem(id, { quantity }),
    onSuccess: (cart) => setCart(cart),
  });
};

export const useRemoveCartItemMutation = () => {
  const setCart = useCartStore((state) => state.setCart);
  return useMutation({
    mutationFn: ordersApi.removeCartItem,
    onSuccess: (cart) => setCart(cart),
  });
};

export const useCheckoutMutation = () => {
  const clearCart = useCartStore((state) => state.clearCart);
  return useMutation({
    mutationFn: ordersApi.checkout,
    onSuccess: () => clearCart(),
  });
};

export const useMyOrdersQuery = () =>
  useQuery({
    queryKey: ["orders", "my"],
    queryFn: ordersApi.getMyOrders,
  });

export const useOrderByIdQuery = (id: string) =>
  useQuery({
    queryKey: ["orders", id],
    queryFn: () => ordersApi.getOrderById(id),
    enabled: Boolean(id),
  });

export const useCreateMercadoPagoPreferenceMutation = () =>
  useMutation({
    mutationFn: paymentsApi.createMercadoPagoPreference,
  });

export const usePaymentStatusQuery = (orderId: string) =>
  useQuery({
    queryKey: ["payments", "status", orderId],
    queryFn: () => paymentsApi.getPaymentStatus(orderId),
    enabled: Boolean(orderId),
    refetchInterval: 10000,
  });
