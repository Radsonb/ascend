import { Pressable, Text, View } from 'react-native';
import { cn } from '@/lib/cn';

const REST_OPTIONS = [30, 60, 90, 120] as const;

type Props = {
  value: number;
  onChange: (seconds: number) => void;
};

export function RestChips({ value, onChange }: Props) {
  return (
    <View className="flex-1 items-center gap-2">
      <Text className="text-[10px] font-bold uppercase text-brand-muted">
        Descanso (s)
      </Text>

      <View className="flex-row flex-wrap justify-center gap-1">
        {REST_OPTIONS.map((seconds) => {
          const selected = value === seconds;

          return (
            <Pressable
              key={seconds}
              onPress={() => onChange(seconds)}
              className={cn(
                'rounded-full border px-2 py-1',
                selected
                  ? 'border-brand-accent bg-brand-surface'
                  : 'border-brand-border bg-brand-card',
              )}
            >
              <Text
                className={cn(
                  'text-[10px] font-bold',
                  selected ? 'text-brand-accent' : 'text-brand-muted',
                )}
              >
                {seconds}s
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}