import { useMutation } from "@tanstack/react-query";
import { RegisterPayload } from "../types/auth.types";
import { authService } from "../services/auth.service";
import { Alert } from "react-native";
import { router } from "expo-router";

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterPayload) => authService.register(data),
    onSuccess: ({ message }) => {
      Alert.alert('Cadastro realizado', message, [
        {
          text: 'Ir para login',
          onPress: () => router.replace('/(auth)/login')
        }
      ]);
    },
    onError: (error: Error) => {
      Alert.alert('Erro no cadastro', error.message);
    }
  });
}