import { Pressable, Text, View } from "react-native";
import { WorkoutIntensity } from "../workout.types";
import { cn } from "@/lib/cn";

const OPTIONS: { value: WorkoutIntensity; label: string }[] = [
  { value: 'LOW', label: 'Leve' },
  { value: 'MEDIUM', label: 'Médio' },
  { value: 'HIGH', label: 'Alta' }
];

type Props = {
  value: WorkoutIntensity;
  onChange: (value: WorkoutIntensity) => void;
};

export function IntensityChips({ value, onChange }: Props) {
  return (
    <View className='gap-2'>
      <Text className="text-sm font-medium text-brand-text">Intensidade</Text>

      <View className="flex-row gap-2">
        {OPTIONS.map((option) => {
          const selected = value === option.value;

          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              className={cn(
                'flex-1 items-center rounded-input border py-3',
                selected
                  ? 'border-brand-accent bg-brand-surface'
                  : 'border-brand-border bg-brand-card'
              )}
            >
              <Text
                className={cn(
                  'text-xs font-bold uppercase',
                  selected ? 'text-brand-accent' : 'text-brand-muted'
                )}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}