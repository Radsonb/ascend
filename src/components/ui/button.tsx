import { ActivityIndicator, Pressable, Text, type PressableProps } from "react-native";
import { cn } from "@/lib/cn"; // ou inline className

type ButtonProps = PressableProps & {
  label: string;
  variant?: "primary" | "outline";
  loading?: boolean;
  icon?: React.ReactNode;
};

export function Button({
  label,
  variant = "primary",
  loading,
  icon,
  disabled,
  className,
  ...props
}: ButtonProps & { className?: string }) {
  const isPrimary = variant === "primary";

  return (
    <Pressable
      disabled={disabled || loading}
      className={cn(
        "h-14 flex-row items-center justify-center gap-2 rounded-input",
        isPrimary ? "bg-brand-accent" : "border border-brand-border bg-transparent",
        (disabled || loading) && "opacity-50",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? "#0A0A0A" : "#F5E6DC"} />
      ) : (
        <>
          <Text
            className={cn(
              "text-base font-bold",
              isPrimary ? "text-brand-bg" : "text-brand-text",
            )}
          >
            {label}
          </Text>
          {icon}
        </>
      )}
    </Pressable>
  );
}