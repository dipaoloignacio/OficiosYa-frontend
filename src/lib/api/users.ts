import { apiClient } from "./client";
import type { AuthUser } from "../../types/auth.types";

export interface UpdateMeDto {
  fullName?: string;
  email?: string;
}

export interface UpdatePasswordDto {
  currentPassword: string;
  newPassword: string;
}

export const getMyProfile = async () => {
  const { data } = await apiClient.get<AuthUser>("/users/me");
  return data;
};

export const updateMyProfile = async (payload: UpdateMeDto) => {
  const { data } = await apiClient.patch<AuthUser>("/users/me", payload);
  return data;
};

export const updateMyPassword = async (payload: UpdatePasswordDto) => {
  const { data } = await apiClient.patch<{ success: true }>("/users/me/password", payload);
  return data;
};

export const getUsers = async () => {
  const { data } = await apiClient.get<AuthUser[]>("/users");
  return data;
};

export const getUserById = async (id: string) => {
  const { data } = await apiClient.get<AuthUser>(`/users/${id}`);
  return data;
};
