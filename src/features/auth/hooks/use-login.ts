import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { authService } from "../services/auth.service";
import { useAuthStore } from "../store/auth.store";
import type { LoginCredentials } from "../types/auth.types";

export function useLogin() {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),
    onSuccess: ({ accessToken, user }) => {
      setSession(accessToken, user);
      router.replace("/(app)");
    },
  });
}