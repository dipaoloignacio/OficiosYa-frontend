import { apiClient } from "./client";
import type {
  AuthUser,
  Disable2FADto,
  LoginDto,
  LoginResponse,
  RefreshDto,
  RefreshResponse,
  RegisterDto,
  RegisterResponse,
  Setup2FAResponse,
  Verify2FADto,
  Verify2FALoginDto,
} from "../../types/auth.types";

export const register = async (payload: RegisterDto) => {
  const { data } = await apiClient.post<RegisterResponse>("/auth/register", payload);
  return data;
};

export const login = async (payload: LoginDto) => {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", payload);
  return data;
};

export const refresh = async (payload: RefreshDto) => {
  const { data } = await apiClient.post<RefreshResponse>("/auth/refresh", payload);
  return data;
};

export const getMe = async () => {
  const { data } = await apiClient.get<AuthUser>("/auth/me");
  return data;
};

export const logout = async () => {
  await apiClient.post("/auth/logout");
};

export const verify2FALogin = async (payload: Verify2FALoginDto) => {
  const { data } = await apiClient.post<LoginResponse>("/auth/2fa/login-verify", payload);
  return data;
};

export const setup2FA = async () => {
  const { data } = await apiClient.post<Setup2FAResponse>("/auth/2fa/setup");
  return data;
};

export const verify2FA = async (payload: Verify2FADto) => {
  const { data } = await apiClient.post<{ success: true }>("/auth/2fa/verify", payload);
  return data;
};

export const disable2FA = async (payload: Disable2FADto) => {
  const { data } = await apiClient.post<{ success: true }>("/auth/2fa/disable", payload);
  return data;
};

export const getGoogleOAuthUrl = () => "/auth/google";
