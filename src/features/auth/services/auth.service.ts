import { HttpClient } from "@/lib/api/HttpClient";
import { LoginCredentials, LoginResponse } from "../types/auth.types";

class AuthService {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return HttpClient.post<LoginResponse>('/auth', credentials);
  }
}

export const authService = new AuthService();