import { apiClient } from "./client";
import type {
  ChangePlanDto,
  CreateSubscriptionPlanDto,
  SubscriptionPlan,
  UpdateSubscriptionPlanDto,
  VendorSubscription,
} from "../../types/subscription.types";

export const getSubscriptionPlans = async () => {
  const { data } = await apiClient.get<SubscriptionPlan[]>("/subscriptions/plans");
  return data;
};

export const createSubscriptionPlan = async (payload: CreateSubscriptionPlanDto) => {
  const { data } = await apiClient.post<SubscriptionPlan>("/subscriptions/plans", payload);
  return data;
};

export const updateSubscriptionPlan = async (id: string, payload: UpdateSubscriptionPlanDto) => {
  const { data } = await apiClient.patch<SubscriptionPlan>(`/subscriptions/plans/${id}`, payload);
  return data;
};

export const subscribeVendor = async (vendorId: string, planId: string) => {
  const { data } = await apiClient.post<VendorSubscription>(
    `/subscriptions/vendor/${vendorId}/subscribe`,
    { planId },
  );
  return data;
};

export const changeVendorPlan = async (vendorId: string, payload: ChangePlanDto) => {
  const { data } = await apiClient.patch<VendorSubscription>(
    `/subscriptions/vendor/${vendorId}/change-plan`,
    payload,
  );
  return data;
};

export const getVendorSubscription = async (vendorId: string) => {
  const { data } = await apiClient.get<VendorSubscription>(`/subscriptions/vendor/${vendorId}`);
  return data;
};

export const featureVendor = async (vendorId: string) => {
  const { data } = await apiClient.post<VendorSubscription>(
    `/subscriptions/vendor/${vendorId}/featured`,
  );
  return data;
};
