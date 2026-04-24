"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import * as categoriesApi from "../lib/api/categories";
import * as usersApi from "../lib/api/users";
import * as vendorsApi from "../lib/api/vendors";

export const useAdminUsersQuery = () =>
  useQuery({
    queryKey: ["admin", "users"],
    queryFn: usersApi.getUsers,
  });

export const useAdminUserByIdQuery = (id?: string) =>
  useQuery({
    queryKey: ["admin", "users", id],
    queryFn: () => usersApi.getUserById(id as string),
    enabled: Boolean(id),
  });

export const useApproveVendorMutation = () =>
  useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => vendorsApi.approveVendor(id, { notes }),
  });

export const useRejectVendorMutation = () =>
  useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => vendorsApi.rejectVendor(id, { reason }),
  });

export const useAdminCategoriesQuery = () =>
  useQuery({
    queryKey: ["admin", "categories"],
    queryFn: categoriesApi.getCategories,
  });

export const useCreateCategoryMutation = () =>
  useMutation({
    mutationFn: categoriesApi.createCategory,
  });

export const useUpdateCategoryMutation = () =>
  useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) => categoriesApi.updateCategory(id, { name }),
  });

export const useDeleteCategoryMutation = () =>
  useMutation({
    mutationFn: categoriesApi.deleteCategory,
  });
