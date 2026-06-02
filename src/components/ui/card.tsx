import { View, type ViewProps } from "react-native";

export function Card({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <View
      className={`rounded-card border border-brand-border bg-brand-card p-6 ${className ?? ""}`}
      {...props}
    />
  );
}