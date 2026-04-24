import { apiClient } from "./client";
import type {
  AddCartItemDto,
  Cart,
  CheckoutDto,
  Order,
  UpdateCartItemDto,
} from "../../types/order.types";

export const getCart = async () => {
  const { data } = await apiClient.get<Cart>("/orders/cart");
  return data;
};

export const addCartItem = async (payload: AddCartItemDto) => {
  const { data } = await apiClient.post<Cart>("/orders/cart/items", payload);
  return data;
};

export const updateCartItem = async (id: string, payload: UpdateCartItemDto) => {
  const { data } = await apiClient.patch<Cart>(`/orders/cart/items/${id}`, payload);
  return data;
};

export const removeCartItem = async (id: string) => {
  const { data } = await apiClient.delete<Cart>(`/orders/cart/items/${id}`);
  return data;
};

export const checkout = async (payload: CheckoutDto) => {
  const { data } = await apiClient.post<Order>("/orders/checkout", payload);
  return data;
};

export const getMyOrders = async () => {
  const { data } = await apiClient.get<Order[]>("/orders/my");
  return data;
};

export const getOrderById = async (id: string) => {
  const { data } = await apiClient.get<Order>(`/orders/${id}`);
  return data;
};

export const cancelOrder = async (id: string) => {
  const { data } = await apiClient.patch<Order>(`/orders/${id}/cancel`);
  return data;
};
