"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import * as ordersApi from "../lib/api/orders";
import * as productsApi from "../lib/api/products";
import * as subscriptionsApi from "../lib/api/subscriptions";
import * as vendorApi from "../lib/api/vendors";

export const useMyVendorQuery = () =>
  useQuery({
    queryKey: ["vendors", "me"],
    queryFn: vendorApi.getMyVendor,
  });

export const useCreateVendorMutation = () =>
  useMutation({
    mutationFn: vendorApi.createVendor,
  });

export const useUpdateVendorMutation = () =>
  useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Parameters<typeof vendorApi.updateVendor>[1] }) =>
      vendorApi.updateVendor(id, payload),
  });

export const useUploadVendorDocumentMutation = () =>
  useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Parameters<typeof vendorApi.uploadVendorDocument>[1] }) =>
      vendorApi.uploadVendorDocument(id, payload),
  });

export const useSubmitVendorOnboardingMutation = () =>
  useMutation({
    mutationFn: vendorApi.submitVendorOnboarding,
  });

export const useMyProductsQuery = () =>
  useQuery({
    queryKey: ["products", "my"],
    queryFn: productsApi.getMyProducts,
  });

export const useCreateProductMutation = () =>
  useMutation({
    mutationFn: productsApi.createProduct,
  });

export const useUpdateProductMutation = () =>
  useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Parameters<typeof productsApi.updateProduct>[1] }) =>
      productsApi.updateProduct(id, payload),
  });

export const useDeleteProductMutation = () =>
  useMutation({
    mutationFn: productsApi.deleteProduct,
  });

export const useUpdateProductStatusMutation = () =>
  useMutation({
    mutationFn: ({ id, status }: { id: string; status: Parameters<typeof productsApi.updateProductStatus>[1] }) =>
      productsApi.updateProductStatus(id, status),
  });

export const useUploadProductImageMutation = () =>
  useMutation({
    mutationFn: ({ id, file }: { id: string; file: FormData }) => productsApi.uploadProductImage(id, file),
  });

export const useSetPrimaryProductImageMutation = () =>
  useMutation({
    mutationFn: ({ id, imageId }: { id: string; imageId: string }) =>
      productsApi.setPrimaryProductImage(id, imageId),
  });

export const useDeleteProductImageMutation = () =>
  useMutation({
    mutationFn: ({ id, imageId }: { id: string; imageId: string }) =>
      productsApi.deleteProductImage(id, imageId),
  });

export const useVendorOrdersQuery = () =>
  useQuery({
    queryKey: ["orders", "vendor"],
    queryFn: ordersApi.getMyOrders,
  });

export const useSubscriptionPlansQuery = () =>
  useQuery({
    queryKey: ["subscriptions", "plans"],
    queryFn: subscriptionsApi.getSubscriptionPlans,
  });

export const useVendorSubscriptionQuery = (vendorId?: string) =>
  useQuery({
    queryKey: ["subscriptions", "vendor", vendorId],
    queryFn: () => subscriptionsApi.getVendorSubscription(vendorId as string),
    enabled: Boolean(vendorId),
  });

export const useSubscribeVendorMutation = () =>
  useMutation({
    mutationFn: ({ vendorId, planId }: { vendorId: string; planId: string }) =>
      subscriptionsApi.subscribeVendor(vendorId, planId),
  });

export const useChangeVendorPlanMutation = () =>
  useMutation({
    mutationFn: ({ vendorId, planId }: { vendorId: string; planId: string }) =>
      subscriptionsApi.changeVendorPlan(vendorId, { planId }),
  });

export const useFeatureVendorMutation = () =>
  useMutation({
    mutationFn: subscriptionsApi.featureVendor,
  });
