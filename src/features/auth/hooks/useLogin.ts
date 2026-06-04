import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/auth.store";
import { LoginCredentials } from "../types/auth.types";
import { authService } from "../services/auth.service";
import { router } from "expo-router";

export function useLogin() {
  const setTokens = useAuthStore((s) => s.setTokens);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),
    onSuccess: ({ accessToken, refreshToken }) => {
      setTokens(accessToken, refreshToken);
      router.replace("/(app)");
    }
  })
}