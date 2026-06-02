import { Pressable, View } from "react-native";
import { AntDesign, Feather } from "@expo/vector-icons";
import { DividerLabel } from "@/components/ui/divider-label";

type Props = {
  onGooglePress?: () => void;
  onGithubPress?: () => void;
};

export function SocialLoginSection({ onGooglePress, onGithubPress }: Props) {
  return (
    <>
      <DividerLabel label="Acesso Rápido" />

      <View className="flex-row justify-center gap-4">
        <SocialButton icon={<AntDesign name="google" size={22} color="#FFF" />} onPress={onGooglePress} />
        <SocialButton icon={<AntDesign name="github" size={22} color="#FFF" />} onPress={onGithubPress} />
      </View>
    </>
  );
}

function SocialButton({
  icon,
  onPress,
}: {
  icon: React.ReactNode;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="h-14 w-14 items-center justify-center rounded-xl border border-brand-border bg-brand-surface active:opacity-70"
    >
      {icon}
    </Pressable>
  );
}