import { ExerciseExecution } from './exercise-execution';

export class WorkoutSession {
  id: number = 0;
  date: Date = new Date();
  exercises: ExerciseExecution[] = [];
  notes?: string;
}
