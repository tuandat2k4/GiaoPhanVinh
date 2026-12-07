import { apiGet, apiSend } from "./client";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "editor" | "author" | "contributor";
  status: "active" | "locked" | "pending";
  avatar: string;
  last_login: string | null;
  created_at: string;
};

export type LoginResult = AuthUser & { accessToken: string };

export const authApi = {
  login: (body: { email: string; password: string; remember?: boolean }) =>
    apiSend<LoginResult>("/api/auth/login", "POST", body),
  logout: () => apiSend("/api/auth/logout", "POST"),
  me: () => apiGet<AuthUser>("/api/auth/me"),
  forgotPassword: (email: string) =>
    apiSend("/api/auth/forgot-password", "POST", { email }),
  resetPassword: (body: { email: string; otp: string; newPassword: string }) =>
    apiSend("/api/auth/reset-password", "POST", body),
};
