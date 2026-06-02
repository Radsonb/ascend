import { api } from "@/lib/api";
import { LoginCredentials, LoginResponse } from "../types/auth.types";

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const { data } = await api.post<LoginResponse>('/auth/login', credentials);
    return data;
  },
}