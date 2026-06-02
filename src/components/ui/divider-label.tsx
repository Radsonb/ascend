import { Text, View } from "react-native";

type Props = { label: string };

export function DividerLabel({ label }: Props) {
  return (
    <View className="my-8 flex-row items-center">
      <View className="h-px flex-1 bg-brand-border" />
      <View className="mx-4 rounded-md bg-brand-surface px-3 py-1">
        <Text className="text-[10px] font-semibold uppercase tracking-widest text-brand-muted">
          {label}
        </Text>
      </View>
      <View className="h-px flex-1 bg-brand-border" />
    </View>
  );
}