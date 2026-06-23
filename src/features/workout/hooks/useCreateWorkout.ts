import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { workoutService } from '../services/workout.service';
import { useWorkoutDraftStore } from '../store/workout-draft.store';

export function useCreateWorkout() {
  const reset = useWorkoutDraftStore((s) => s.reset);
  const toPayload = useWorkoutDraftStore((s) => s.toPayload);

  return useMutation({
    mutationFn: () => workoutService.create(toPayload()),
    onSuccess: () => {
      reset();
      router.back();
    },
  });
}