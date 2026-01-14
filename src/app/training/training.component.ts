import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Exercise } from '../models/exercise';
import { ExerciseService } from './training.service';

@Component({
  selector: 'app-training',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './training.component.html',
  styleUrl: './training.component.css'
})
export class TrainingComponent implements OnInit {
  exercises: Exercise[] = [];
  editMode = false;
  exerciseToEdit: Exercise = new Exercise();

  readonly muscleGroups: string[] = [
    'Petto',
    'Spalle',
    'Gambe',
    'Braccia',
    'Core',
    'Simulatore'
  ];

  validationErrors: string[] = [];

  constructor(private readonly exerciseService: ExerciseService) {}

  ngOnInit(): void {
    this.exercises = this.exerciseService.getExercises();
  }

  insertExercise(): void {
    this.editMode = true;
    this.validationErrors = [];
    this.exerciseToEdit = new Exercise();
  }

  editExercise(exercise: Exercise): void {
    this.editMode = true;
    this.validationErrors = [];
    this.exerciseToEdit = { ...exercise };
  }

  deleteExercise(id: number): void {
    const confirmed = confirm(
      'Sei sicuro di voler eliminare questo esercizio dalla tua lista da pilota?'
    );
    if (!confirmed) {
      return;
    }
    this.exercises = this.exercises.filter((ex) => ex.id !== id);
    this.exerciseService.saveExercises(this.exercises);
  }

  saveExercise(): void {
    this.validationErrors = [];

    if (!this.exerciseToEdit.name || this.exerciseToEdit.name.trim() === '') {
      this.validationErrors.push('Il nome dell’esercizio è obbligatorio.');
    }
    if (!this.exerciseToEdit.muscleGroup) {
      this.validationErrors.push('Il gruppo muscolare è obbligatorio.');
    }
    if (!this.exerciseToEdit.sets || this.exerciseToEdit.sets <= 0) {
      this.validationErrors.push('Il numero di serie deve essere maggiore di zero.');
    }
    if (!this.exerciseToEdit.reps || this.exerciseToEdit.reps <= 0) {
      this.validationErrors.push(
        'Il numero di ripetizioni deve essere maggiore di zero.'
      );
    }

    if (this.validationErrors.length > 0) {
      return;
    }

    if (this.exerciseToEdit.id === 0) {
      const maxId =
        this.exercises.length > 0
          ? Math.max(...this.exercises.map((e) => e.id))
          : 0;
      this.exerciseToEdit.id = maxId + 1;
      this.exercises = [...this.exercises, { ...this.exerciseToEdit }];
    } else {
      this.exercises = this.exercises.map((exercise) =>
        exercise.id === this.exerciseToEdit.id
          ? { ...this.exerciseToEdit }
          : exercise
      );
    }

    this.exerciseService.saveExercises(this.exercises);

    this.editMode = false;
    this.exerciseToEdit = new Exercise();
  }

  cancelEdit(): void {
    this.editMode = false;
    this.validationErrors = [];
    this.exerciseToEdit = new Exercise();
  }
}

