import { create } from 'zustand';
import { CreateWorkoutPayload, DraftExercise, WorkoutDraft } from '../workout.types';

const initial: WorkoutDraft = {
  code: 'A',
  name: '',
  description: '',
  intensity: 'MEDIUM',
  estimated_duration_minutes: 55,
  exercises: [],
};

type State = {
  draft: WorkoutDraft;
  setField: <K extends keyof WorkoutDraft>(key: K, value: WorkoutDraft[K]) => void;
  addExercise: (exercise: DraftExercise) => void;
  updateExercise: (localId: string, patch: Partial<DraftExercise>) => void;
  removeExercise: (localId: string) => void;
  reorderExercises: (from: number, to: number) => void;
  reset: () => void;
  toPayload: () => CreateWorkoutPayload;
};

export const useWorkoutDraftStore = create<State>((set, get) => ({
  draft: initial,

  setField: (key, value) =>
    set((s) => ({ draft: { ...s.draft, [key]: value } })),

  addExercise: (exercise) =>
    set((s) => ({
      draft: {
        ...s.draft,
        exercises: [...s.draft.exercises, exercise],
      },
    })),

  updateExercise: (localId, patch) =>
    set((s) => ({
      draft: {
        ...s.draft,
        exercises: s.draft.exercises.map((e) =>
          e.localId === localId ? { ...e, ...patch } : e,
        ),
      },
    })),

  removeExercise: (localId) =>
    set((s) => ({
      draft: {
        ...s.draft,
        exercises: s.draft.exercises
          .filter((e) => e.localId !== localId)
          .map((e, i) => ({ ...e, sort_order: i })),
      },
    })),

  reorderExercises: (from, to) => { /* atualizar sort_order */ },

  reset: () => set({ draft: initial }),

  toPayload: () => {
    const { draft } = get();
    return {
      code: draft.code,
      name: draft.name,
      description: draft.description || undefined,
      intensity: draft.intensity,
      estimated_duration_minutes: draft.estimated_duration_minutes || undefined,
      exercises: draft.exercises.map((e) => {
        const base = {
          sort_order: e.sort_order,
          target_sets: e.target_sets,
          target_reps: e.target_reps,
          rest_seconds: e.rest_seconds,
        };

        if (e.exerciseId) {
          return { ...base, exercise_id: e.exerciseId };
        }

        return {
          ...base,
          exercise: e.inlineExercise!,
        };
      }),
    };
  },
}));