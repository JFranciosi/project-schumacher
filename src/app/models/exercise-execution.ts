import { Exercise } from './exercise';

export class ExerciseExecution {
  exerciseId: number = 0;
  exerciseName: string = '';
  muscleGroup: string = '';
  sets: number = 0;
  reps: number[] = []; // Array di ripetizioni per ogni serie
  weightsKg: (number | undefined)[] = []; // Array di pesi per ogni serie (può essere undefined)
  notes?: string;
}
