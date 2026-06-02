import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextInput } from "@/components/ui/text-input";
import { useLogin } from "../hooks/use-login";

export function LoginForm() {
  const [email, setEmail] = useState("seu@atleta.com");
  const [password, setPassword] = useState("");

  const { mutate: login, isPending } = useLogin();

  return (
    <Card className="gap-5">
      <TextInput
        label="Email"
        leftIcon="mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoComplete="email"
      />

      <View>
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Senha
          </Text>
          <Pressable onPress={() => router.push("/(auth)/forgot-password")}>
            <Text className="text-[10px] font-semibold uppercase text-brand-accent">
              Esqueci minha senha
            </Text>
          </Pressable>
        </View>

        <TextInput
          label=""
          leftIcon="lock"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="password"
        />
      </View>

      <View className="mt-2 gap-3">
        <Button
          label="Entrar"
          loading={isPending}
          onPress={() => login({ email, password })}
          icon={<Feather name="arrow-right" size={18} color="#0A0A0A" />}
        />

        <Button
          label="Criar Conta"
          variant="outline"
          onPress={() => router.push("/(auth)/register")}
        />
      </View>
    </Card>
  );
}