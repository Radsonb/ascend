import type { AxiosRequestConfig } from "axios";
import { apiClient } from "../ApiClient";

export class HttpClient {
  static async get<T>(url: string, config?: AxiosRequestConfig) {
    return apiClient.get<T>(url, config).then((r) => r.data);
  }

  static async post<T>(url: string, body?: unknown, config?: AxiosRequestConfig) {
    return apiClient.post<T>(url, body, config).then((r) => r.data);
  }

  static async put<T>(url: string, body?: unknown, config?: AxiosRequestConfig) {
    return apiClient.put<T>(url, body, config).then((r) => r.data);
  }

  static async patch<T>(url: string, body?: unknown, config?: AxiosRequestConfig) {
    return apiClient.patch<T>(url, body, config).then((r) => r.data);
  }

  delete<T>(url: string, config?: AxiosRequestConfig) {
    return apiClient.delete<T>(url, config).then((r) => r.data);
  }
}