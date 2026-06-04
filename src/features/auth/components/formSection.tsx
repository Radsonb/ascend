import { Feather } from "@expo/vector-icons"
import { Text, View } from "react-native";

type Props = {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  children: React.ReactNode;
}

export function FormSection({ icon, title, children }: Props) {
  return (
    <View className="gap-4">
      <View className="flex-row items-center gap-2">
        <Feather name={icon} size={16} color="#FF7A20" />
        <Text className="text-xs font-bold uppercase tracking-wider text-brand-accent">
          { title }
        </Text>
      </View>
      { children }
    </View>
  )
}