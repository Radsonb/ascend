import { Image, Text, View } from "react-native";

export function AuthHeader() {
  return (
    <View className="mb-10 items-center">
      <View className="mb-4 h-16 w-16 items-center justify-center rounded-2xl bg-brand-surface">
        <Image
          source={require("@/assets/images/gymforge-logo.png")}
          style={{ width: 200, height: 200 }}
          resizeMode="contain"
        />
      </View>

      <Text className="text-3xl font-bold tracking-widest text-brand-text">
        GYMFORGE
      </Text>

      <Text className="mt-2 text-sm text-brand-muted">
        Moldando sua melhor versão.
      </Text>
    </View>
  );
}