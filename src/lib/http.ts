import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./api-client";
import type { ApiEnvelope, ListParams } from "@/types/domain";
interface Options {
  params?: ListParams;
  headers?: AxiosRequestConfig["headers"];
  config?: AxiosRequestConfig;
}
const config = (options?: Options): AxiosRequestConfig => ({
  params: options?.params,
  headers: options?.headers,
  ...options?.config,
});
const http = {
  get: <T>(url: string, options?: Options) =>
    apiClient.get<ApiEnvelope<T>>(url, config(options)),
  post: <T>(url: string, data?: unknown, options?: Options) =>
    apiClient.post<ApiEnvelope<T>>(url, data, config(options)),
  patch: <T>(url: string, data?: unknown, options?: Options) =>
    apiClient.patch<ApiEnvelope<T>>(url, data, config(options)),
  put: <T>(url: string, data?: unknown, options?: Options) =>
    apiClient.put<ApiEnvelope<T>>(url, data, config(options)),
  delete: <T>(url: string, options?: Options) =>
    apiClient.delete<ApiEnvelope<T>>(url, config(options)),
};
export default http;
