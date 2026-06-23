export type WorkoutIntensity = 'LOW' | 'MEDIUM' | 'HIGH';

export type MuscleGroup =
| 'BICEPS' | 'TRICEPS' | 'CHEST' | 'BACK' | 'SHOULDERS'
| 'LEGS' | 'GLUTES' | 'ABS' | 'FULL_BODY' | 'OTHER';

export type WorkoutExercisePayload =
| {
  exercise_id: string;
  sort_order: number;
  target_sets: number;
  target_reps: number;
  rest_seconds?: number;
}
| {
  exercise:  {
    name: string;
    muscle_group: MuscleGroup;
    description?: string;
    image_url?: string;
  };
  sort_order: number;
  target_sets: number;
  target_reps: number;
  rest_seconds?: number;
};

export type CreateWorkoutPayload = {
  code: string;
  name: string;
  description?: string;
  intensity?: WorkoutIntensity;
  estimated_duration_minutes?: number;
  exercises: WorkoutExercisePayload[];
};

export type DraftExercise = {
  localId: string;
  displayName: string;
  muscleGroup: MuscleGroup;
  exerciseId?: string;
  inlineExercise?: {
    name: string;
    muscle_group: MuscleGroup;
    description?: string;
  };
  sort_order: number;
  target_sets: number;
  target_reps: number;
  rest_seconds: number;
};

export type WorkoutDraft = {
  code: string;
  name: string;
  description: string;
  intensity: WorkoutIntensity;
  estimated_duration_minutes: number;
  exercises: DraftExercise[];
}