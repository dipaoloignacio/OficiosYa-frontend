export type UserRole = "customer" | "vendor" | "admin";

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isEmailVerified: boolean;
  is2FAEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RegisterDto {
  email: string;
  password: string;
  fullName: string;
}

export interface RegisterResponse {
  user: AuthUser;
  tokens: AuthTokens;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AuthUser;
  tokens?: AuthTokens;
  requires2FA: boolean;
  twoFactorToken?: string;
}

export interface RefreshDto {
  refreshToken: string;
}

export interface RefreshResponse {
  tokens: AuthTokens;
}

export interface Verify2FALoginDto {
  code: string;
  twoFactorToken: string;
}

export interface Setup2FAResponse {
  secret: string;
  otpauthUrl: string;
  qrCodeDataUrl: string;
}

export interface Verify2FADto {
  code: string;
}

export interface Disable2FADto {
  code: string;
}
