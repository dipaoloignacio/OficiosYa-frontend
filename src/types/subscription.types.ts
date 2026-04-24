export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  productLimit: number;
  isFeaturedEligible: boolean;
  isActive: boolean;
}

export interface CreateSubscriptionPlanDto {
  name: string;
  priceMonthly: number;
  productLimit: number;
  isFeaturedEligible: boolean;
}

export interface UpdateSubscriptionPlanDto {
  name?: string;
  priceMonthly?: number;
  productLimit?: number;
  isFeaturedEligible?: boolean;
  isActive?: boolean;
}

export interface VendorSubscription {
  id: string;
  vendorId: string;
  planId: string;
  status: "active" | "cancelled" | "past_due";
  startedAt: string;
  endsAt: string | null;
}

export interface SubscribeVendorDto {
  planId: string;
}

export interface ChangePlanDto {
  planId: string;
}
