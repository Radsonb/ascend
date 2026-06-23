import { View } from "react-native";
import { AuthHeader } from "./auth-header";
import { LoginForm } from "./login-form";

export function LoginScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
      <AuthHeader />
      <LoginForm />
    </View>
  );
}