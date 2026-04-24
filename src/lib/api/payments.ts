import { apiClient } from "./client";
import type { PaymentStatusResponse } from "../../types/order.types";

export interface MercadoPagoPreferenceResponse {
  preferenceId: string;
  initPoint: string;
}

export const createMercadoPagoPreference = async (orderId: string) => {
  const { data } = await apiClient.post<MercadoPagoPreferenceResponse>(
    "/payments/mercadopago/create-preference",
    { orderId },
  );
  return data;
};

export const getPaymentStatus = async (orderId: string) => {
  const { data } = await apiClient.get<PaymentStatusResponse>(`/payments/${orderId}/status`);
  return data;
};
