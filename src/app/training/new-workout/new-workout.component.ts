import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Exercise } from '../../models/exercise';
import { ExerciseExecution } from '../../models/exercise-execution';
import { WorkoutSession } from '../../models/workout-session';
import { ExerciseService } from '../training.service';
import { WorkoutSessionService } from '../workout-session.service';

@Component({
  selector: 'app-new-workout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './new-workout.component.html',
  styleUrl: './new-workout.component.css'
})
export class NewWorkoutComponent implements OnInit {
  availableExercises: Exercise[] = [];
  selectedExercises: ExerciseExecution[] = [];
  sessionNotes: string = '';
  validationErrors: string[] = [];

  constructor(
    private exerciseService: ExerciseService,
    private workoutSessionService: WorkoutSessionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.availableExercises = this.exerciseService.getExercises();
  }

  addExercise(exercise: Exercise): void {
    if (this.selectedExercises.some(ex => ex.exerciseId === exercise.id)) {
      return; // Già aggiunto
    }

    const execution = new ExerciseExecution();
    execution.exerciseId = exercise.id;
    execution.exerciseName = exercise.name;
    execution.muscleGroup = exercise.muscleGroup;
    execution.sets = exercise.sets;
    execution.reps = new Array(exercise.sets).fill(exercise.reps);
    execution.weightsKg = new Array(exercise.sets).fill(exercise.weightKg);
    execution.notes = exercise.notes;

    this.selectedExercises.push(execution);
  }

  removeExercise(index: number): void {
    this.selectedExercises.splice(index, 1);
  }

  updateSetData(exerciseIndex: number, setIndex: number, field: 'reps' | 'weight', value: number | undefined): void {
    const exercise = this.selectedExercises[exerciseIndex];
    if (field === 'reps') {
      exercise.reps[setIndex] = value || 0;
    } else {
      exercise.weightsKg[setIndex] = value;
    }
  }

  saveWorkout(): void {
    this.validationErrors = [];

    if (this.selectedExercises.length === 0) {
      this.validationErrors.push('Devi selezionare almeno un esercizio.');
      return;
    }

    for (let i = 0; i < this.selectedExercises.length; i++) {
      const ex = this.selectedExercises[i];
      for (let j = 0; j < ex.sets; j++) {
        if (!ex.reps[j] || ex.reps[j] <= 0) {
          this.validationErrors.push(
            `${ex.exerciseName} - Serie ${j + 1}: le ripetizioni devono essere maggiori di zero.`
          );
        }
      }
    }

    if (this.validationErrors.length > 0) {
      return;
    }

    const session = new WorkoutSession();
    session.date = new Date();
    session.exercises = this.selectedExercises.map(ex => ({ ...ex }));
    session.notes = this.sessionNotes.trim() || undefined;

    this.workoutSessionService.saveSession(session);
    this.router.navigate(['/workouts']);
  }

  cancel(): void {
    this.router.navigate(['/training']);
  }

  isExerciseSelected(exerciseId: number): boolean {
    return this.selectedExercises.some(
      ex => ex.exerciseId === exerciseId
    );
  }
  
}
