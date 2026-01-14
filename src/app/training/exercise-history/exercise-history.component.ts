import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Exercise } from '../../models/exercise';
import { ExerciseExecution } from '../../models/exercise-execution';
import { WorkoutSession } from '../../models/workout-session';
import { ExerciseService } from '../training.service';
import { WorkoutSessionService } from '../workout-session.service';

interface ExerciseHistoryItem {
  session: WorkoutSession;
  execution: ExerciseExecution;
}

interface ExerciseHistory {
  exercise: Exercise;
  history: ExerciseHistoryItem[];
}

@Component({
  selector: 'app-exercise-history',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './exercise-history.component.html',
  styleUrl: './exercise-history.component.css'
})
export class ExerciseHistoryComponent implements OnInit {
  exercises: Exercise[] = [];
  selectedExerciseId: number | null = null;
  exerciseHistories: ExerciseHistory[] = [];
  selectedHistory: ExerciseHistory | null = null;

  constructor(
    private exerciseService: ExerciseService,
    private workoutSessionService: WorkoutSessionService
  ) {}

  ngOnInit(): void {
    this.exercises = this.exerciseService.getExercises();
    this.loadHistories();
  }

  loadHistories(): void {
    const sessions = this.workoutSessionService.getSessions();
    const historiesMap = new Map<number, ExerciseHistory>();

    // Raggruppa le esecuzioni per esercizio
    sessions.forEach(session => {
      session.exercises.forEach(execution => {
        if (!historiesMap.has(execution.exerciseId)) {
          const exercise = this.exercises.find(e => e.id === execution.exerciseId);
          if (exercise) {
            historiesMap.set(execution.exerciseId, {
              exercise: exercise,
              history: []
            });
          }
        }

        const history = historiesMap.get(execution.exerciseId);
        if (history) {
          history.history.push({
            session: session,
            execution: execution
          });
        }
      });
    });

    // Ordina le storie per data (più recente prima)
    this.exerciseHistories = Array.from(historiesMap.values())
      .map(history => ({
        ...history,
        history: history.history.sort((a, b) =>
          new Date(b.session.date).getTime() - new Date(a.session.date).getTime()
        )
      }))
      .filter(history => history.history.length > 0)
      .sort((a, b) => {
        const aLatest = new Date(a.history[0].session.date).getTime();
        const bLatest = new Date(b.history[0].session.date).getTime();
        return bLatest - aLatest;
      });

    if (this.selectedExerciseId) {
      this.selectExercise(this.selectedExerciseId);
    } else if (this.exerciseHistories.length > 0) {
      this.selectExercise(this.exerciseHistories[0].exercise.id);
    }
  }

  selectExercise(exerciseId: number): void {
    this.selectedExerciseId = exerciseId;
    this.selectedHistory = this.exerciseHistories.find(h => h.exercise.id === exerciseId) || null;
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getAverageReps(execution: ExerciseExecution): number {
    if (execution.reps.length === 0) return 0;
    const sum = execution.reps.reduce((a, b) => a + b, 0);
    return Math.round((sum / execution.reps.length) * 10) / 10;
  }

  getAverageWeight(execution: ExerciseExecution): number | null {
    const weights = execution.weightsKg.filter(w => w !== undefined && w !== null) as number[];
    if (weights.length === 0) return null;
    const sum = weights.reduce((a, b) => a + b, 0);
    return Math.round((sum / weights.length) * 10) / 10;
  }

  getMaxWeight(execution: ExerciseExecution): number | null {
    const weights = execution.weightsKg.filter(w => w !== undefined && w !== null) as number[];
    if (weights.length === 0) return null;
    return Math.max(...weights);
  }

  getTotalVolume(execution: ExerciseExecution): number {
    let volume = 0;
    for (let i = 0; i < execution.sets; i++) {
      const reps = execution.reps[i] || 0;
      const weight = execution.weightsKg[i] || 0;
      volume += reps * weight;
    }
    return volume;
  }
}
