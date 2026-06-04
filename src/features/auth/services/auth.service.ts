import { HttpClient } from "@/lib/api/HttpClient";
import { LoginCredentials, LoginResponse, RegisterPayload, RegisterResponse } from "../types/auth.types";

class AuthService {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return HttpClient.post<LoginResponse>('/auth', credentials);
  }

  async register(data: RegisterPayload): Promise<RegisterResponse> {
    return HttpClient.post<RegisterResponse>('/user', data);
  }
}

export const authService = new AuthService();