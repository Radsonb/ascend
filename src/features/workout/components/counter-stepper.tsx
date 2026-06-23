import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type Props = {
  label: string;
  value: number;
  min?: number;
  onChange: (v: number) => void;
};

export function CounterStepper({ label, value, min = 1, onChange }: Props) {
  return (
    <View className="flex-1 items-center gap-2">
      <Text className="text-[10px] font-bold uppercase text-brand-muted">{label}</Text>
      <View className="flex-row items-center gap-3">
        <Pressable onPress={() => onChange(Math.max(min, value - 1))}>
          <Feather name="minus" size={18} color="#6B6B6B" />
        </Pressable>
        <Text className="text-xl font-bold text-brand-text">{value}</Text>
        <Pressable onPress={() => onChange(value + 1)}>
          <Feather name="plus" size={18} color="#FF7A20" />
        </Pressable>
      </View>
    </View>
  );
}