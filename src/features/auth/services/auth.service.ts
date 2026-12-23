import type { LoginResult } from "@/types/domain";
import type {
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
} from "@/types/inputs";
import http from "@/lib/http";

const prefix = "auth";

const authService = {
  /** permissions chỉ có với nhân viên */
  getMe: () =>
    http.get<{ username: string; permissions?: string[] }>(`${prefix}/me`),
  login: (data: LoginInput) => http.post<LoginResult>(`${prefix}/login`, data),
  register: (data: RegisterInput) =>
    http.post<null>(`${prefix}/register`, data),
  logout: () => http.post<null>(`${prefix}/logout`, {}),
  forgotPassword: (data: { email: string }) =>
    http.post<null>(`${prefix}/forgot-password`, data),
  confirmPassword: (data: { otp: string; email: string }) =>
    http.post<null>(`${prefix}/confirm-password`, data),
  resetPassword: (data: { newPassword: string; passwordConfirm: string }) =>
    http.patch<null>(`${prefix}/reset-password`, data),
  changePassword: (data: ChangePasswordInput) =>
    http.patch<null>(`${prefix}/change-password`, data),
  refreshToken: () =>
    http.post<{ accessToken: string }>(`${prefix}/refresh-token`),
};

export default authService;
