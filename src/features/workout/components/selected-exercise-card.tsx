import { Feather } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import type { DraftExercise, MuscleGroup } from '../workout.types';
import { CounterStepper } from './counter-stepper';
import { RestChips } from './rest-chips';

const MUSCLE_GROUP_LABEL: Record<MuscleGroup, string> = {
  BICEPS: 'Bíceps',
  TRICEPS: 'Tríceps',
  CHEST: 'Peito',
  BACK: 'Costas',
  SHOULDERS: 'Ombro',
  LEGS: 'Pernas',
  GLUTES: 'Glúteos',
  ABS: 'Abdômen',
  FULL_BODY: 'Corpo inteiro',
  OTHER: 'Outros',
};

type Props = {
  exercise: DraftExercise;
  onChange: (patch: Partial<DraftExercise>) => void;
  onRemove: () => void;
};

export function SelectedExerciseCard({ exercise, onChange, onRemove }: Props) {
  return (
    <View className="gap-4 rounded-card border border-brand-border bg-brand-card p-4">
      <View className="flex-row items-center gap-3">
        <Feather name="menu" size={18} color="#6B6B6B" />

        <View className="flex-1">
          <Text className="text-base font-bold text-brand-text">
            {exercise.displayName}
          </Text>
          <Text className="text-xs text-brand-muted">
            {MUSCLE_GROUP_LABEL[exercise.muscleGroup]}
          </Text>
        </View>

        <Pressable onPress={onRemove} hitSlop={12}>
          <Feather name="trash-2" size={18} color="#6B6B6B" />
        </Pressable>
      </View>

      <View className="flex-row items-start gap-2">
        <CounterStepper
          label="Séries"
          value={exercise.target_sets}
          onChange={(target_sets) => onChange({ target_sets })}
        />

        <CounterStepper
          label="Reps"
          value={exercise.target_reps}
          onChange={(target_reps) => onChange({ target_reps })}
        />

        <RestChips
          value={exercise.rest_seconds}
          onChange={(rest_seconds) => onChange({ rest_seconds })}
        />
      </View>
    </View>
  );
}