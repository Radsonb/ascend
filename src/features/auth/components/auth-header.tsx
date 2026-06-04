import { Image, Text, View } from "react-native";

export function AuthHeader() {
  return (
    <View className="mb-10 items-center">
      <View className="mb-4 h-16 w-16 items-center justify-center rounded-2xl">
        <Image
          source={require("@/assets/images/gymforge-logo.png")}
          style={{ width: 270, height: 270 }}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}