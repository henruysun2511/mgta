"use client";
import axios from "axios";
import qs from "qs";
import { env } from "@/config/env";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { createSingleFlight } from "./session";
import { getQueryClient } from "./query-client";
import type { ApiEnvelope } from "@/types/domain";
declare module "axios" {
  interface AxiosRequestConfig {
    _retry?: boolean;
    _sessionRevision?: number;
  }
}
export const refreshApi = axios.create({
  baseURL: env.API_URL,
  withCredentials: true,
  timeout: 20_000,
});
export const apiClient = axios.create({
  baseURL: env.API_URL,
  withCredentials: true,
  timeout: 20_000,
  paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
});
apiClient.interceptors.request.use((config) => {
  const state = useAuthStore.getState();
  if (state.accessToken)
    config.headers.set("Authorization", `Bearer ${state.accessToken}`);
  if (config.data instanceof FormData) config.headers.delete("Content-Type");
  config._sessionRevision ??= state.revision;
  return config;
});
const singleRefresh = createSingleFlight<string>();
export async function refreshSession(): Promise<string> {
  const revision = useAuthStore.getState().revision;
  return singleRefresh(async () => {
    const res =
      await refreshApi.post<ApiEnvelope<{ accessToken: string }>>(
        "auth/refresh-token",
      );
    if (useAuthStore.getState().revision !== revision)
      throw new Error("Phiên đăng nhập đã thay đổi");
    const token = res.data.data.accessToken;
    if (!token) throw new Error("Phiên đăng nhập không hợp lệ");
    useAuthStore.getState().setAccessToken(token);
    return token;
  });
}
apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) throw error;
    const request = error.config;
    const state = useAuthStore.getState();
    if (
      !request ||
      error.response?.status !== 401 ||
      request._retry ||
      !state.accessToken ||
      request._sessionRevision !== state.revision ||
      /(?:^|\/)auth\/(login|logout|register|refresh-token|forgot-password|confirm-password|reset-password)(?:\?|$)/.test(
        request.url ?? "",
      )
    )
      throw error;
    request._retry = true;
    if (request.headers.get("Authorization") !== `Bearer ${state.accessToken}`)
      return apiClient(request);
    try {
      await refreshSession();
      if (useAuthStore.getState().revision !== state.revision)
        throw new Error("Phiên đăng nhập đã thay đổi");
      return apiClient(request);
    } catch (failure) {
      if (
        axios.isAxiosError(failure) &&
        failure.response?.status === 401 &&
        useAuthStore.getState().revision === state.revision
      ) {
        useAuthStore.getState().logout();
        getQueryClient().clear();
      }
      throw failure;
    }
  },
);
