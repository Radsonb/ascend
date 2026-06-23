import { Button } from "@/components/ui/button";
import { router } from "expo-router";
import { View, Text } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-brand-bg">
      <Text className="text-brand-text">Home</Text>

      <Button
        label="Novo treino"
        onPress={() => router.push('/(app)/workouts/new')}
        className="w-full"
      />
    </View>
  );
}