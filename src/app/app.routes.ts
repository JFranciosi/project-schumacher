import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing.component';
import { TrainingComponent } from './training/training.component';
import { NewWorkoutComponent } from './training/new-workout/new-workout.component';
import { WorkoutsListComponent } from './training/workouts-list/workouts-list.component';
import { ExerciseHistoryComponent } from './training/exercise-history/exercise-history.component';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent
  },
  {
    path: 'training',
    component: TrainingComponent
  },
  {
    path: 'new-workout',
    component: NewWorkoutComponent
  },
  {
    path: 'workouts',
    component: WorkoutsListComponent
  },
  {
    path: 'exercise-history',
    component: ExerciseHistoryComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
