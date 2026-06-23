import { ScrollView, View, Text, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { TextInput } from '@/components/ui/text-input';
import { useWorkoutDraftStore } from '../store/workout-draft.store';
import { useCreateWorkout } from '../hooks/useCreateWorkout';
import { IntensityChips } from './intensity-chips';
import { SelectedExerciseCard } from './selected-exercise-card';

export function NewWorkoutScreen() {
  const draft = useWorkoutDraftStore((s) => s.draft);
  const setField = useWorkoutDraftStore((s) => s.setField);
  const removeExercise = useWorkoutDraftStore((s) => s.removeExercise);
  const updateExercise = useWorkoutDraftStore((s) => s.updateExercise);
  const { mutate: save, isPending } = useCreateWorkout();

  const canSave = draft.name.trim().length > 0
    && draft.code.trim().length > 0
    && draft.exercises.length > 0;

  return (
    <View className="flex-1 bg-brand-bg">
      <View className="flex-row items-center justify-between px-4 pt-12 pb-4">
        <Pressable onPress={() => router.back()} className="h-10 w-10 items-center justify-center rounded-full border border-brand-border">
          <Feather name="arrow-left" size={20} color="#F5E6DC" />
        </Pressable>

        <Text className="text-base font-semibold text-brand-text">Novo Treino</Text>

        <Pressable
          disabled={!canSave || isPending}
          onPress={() => save()}
          className="rounded-full bg-brand-accent px-4 py-2 opacity-100 disabled:opacity-40"
        >
          <Text className="font-bold text-brand-bg">Salvar</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
        <TextInput
          label="Identificação do treino"
          placeholder="Treino A - Peito e Tríceps"
          value={draft.name}
          onChangeText={(name) => setField('name', name)}
        />

        <TextInput
          label="Código"
          placeholder="A"
          value={draft.code}
          onChangeText={(code) => setField('code', code)}
          autoCapitalize="characters"
        />

        <TextInput
          label="Descrição (opcional)"
          placeholder="Foco em hipertrofia..."
          value={draft.description}
          onChangeText={(description) => setField('description', description)}
          multiline
        />

        <IntensityChips
          value={draft.intensity}
          onChange={(intensity) => setField('intensity', intensity)}
        />

        <TextInput
          label="Duração estimada (min)"
          keyboardType="number-pad"
          value={String(draft.estimated_duration_minutes)}
          onChangeText={(v) => setField('estimated_duration_minutes', Number(v) || 0)}
        />

        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold uppercase text-brand-muted">
            Exercícios selecionados ({draft.exercises.length})
          </Text>
          {draft.estimated_duration_minutes > 0 && (
            <Text className="text-xs font-bold text-brand-accent">
              Estimado: {draft.estimated_duration_minutes}m
            </Text>
          )}
        </View>

        {draft.exercises.map((item) => (
          <SelectedExerciseCard
            key={item.localId}
            exercise={item}
            onChange={(patch) => updateExercise(item.localId, patch)}
            onRemove={() => removeExercise(item.localId)}
          />
        ))}

        <Pressable
          onPress={() => router.push('/(app)/workouts/configure-exercise')}
          className="items-center justify-center rounded-card border border-dashed border-brand-border py-5"
        >
          <Text className="font-bold text-brand-text">+ Adicionar exercício</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}