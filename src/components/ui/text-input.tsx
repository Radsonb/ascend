import { useState } from "react";
import {
  Pressable,
  Text,
  TextInput as RNTextInput,
  View,
  type TextInputProps,
} from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = TextInputProps & {
  label: string;
  leftIcon?: keyof typeof Feather.glyphMap;
  rightAction?: React.ReactNode;
};

export function TextInput({
  label,
  leftIcon,
  rightAction,
  secureTextEntry,
  ...props
}: Props) {
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View className="gap-2">
      <Text className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
        {label}
      </Text>

      <View className="h-14 flex-row items-center rounded-input border border-brand-border bg-brand-surface px-4">
        {leftIcon && (
          <Feather name={leftIcon} size={18} color="#6B6B6B" style={{ marginRight: 12 }} />
        )}

        <RNTextInput
          className="flex-1 text-base text-brand-text"
          placeholderTextColor="#6B6B6B"
          secureTextEntry={hidden}
          autoCapitalize="none"
          {...props}
        />

        {secureTextEntry ? (
          <Pressable onPress={() => setHidden((v) => !v)} hitSlop={8}>
            <Feather name={hidden ? "eye" : "eye-off"} size={18} color="#6B6B6B" />
          </Pressable>
        ) : (
          rightAction
        )}
      </View>
    </View>
  );
}