import { HttpClient } from '@/lib/api/HttpClient';
import { CreateWorkoutPayload } from '../workout.types';

class WorkoutService {
  create(data: CreateWorkoutPayload) {
    return HttpClient.post('/workout', data);
  }
}

export const workoutService = new WorkoutService();