import { Injectable } from '@angular/core';
import { Exercise } from '../models/exercise';

const STORAGE_KEY = 'project-schumacher-exercises';

const INITIAL_EXERCISES: Exercise[] = [
  {
    id: 1,
    name: 'Plank collo isometrico al muro',
    muscleGroup: 'Spalle',
    sets: 3,
    reps: 30,
    weightKg: undefined,
    notes: 'Spingi leggermente la testa contro il muro, mantieni neutra la cervicale.'
  },
  {
    id: 2,
    name: 'Farmer walk con manubri (grip e avambracci)',
    muscleGroup: 'Braccia',
    sets: 4,
    reps: 40,
    weightKg: 24,
    notes: 'Passi controllati, busto alto, presa forte fino a cedimento tecnico.'
  },
  {
    id: 3,
    name: 'Simulatore – stint gara 20 minuti',
    muscleGroup: 'Simulatore',
    sets: 1,
    reps: 20,
    notes:
      'Focus su costanza di passo e gestione del traffico, annota tempi e sensazioni post sessione.'
  },
  {
    id: 4,
    name: 'Russian twist con piastra',
    muscleGroup: 'Core',
    sets: 3,
    reps: 16,
    weightKg: 10,
    notes: 'Movimento fluido, ruota il busto senza “spezzare” la zona lombare.'
  },
  {
    id: 5,
    name: 'Front squat alla rack',
    muscleGroup: 'Gambe',
    sets: 4,
    reps: 6,
    weightKg: 60,
    notes:
      'Piedi stabili, ginocchia in linea, focus su spinta esplosiva come in uscita curva lenta.'
  },
  {
    id: 6,
    name: 'Bench press presa stretta',
    muscleGroup: 'Petto',
    sets: 3,
    reps: 8,
    weightKg: 50,
    notes: 'Enfasi su tricipiti e stabilità della spalla per la resistenza sul volante.'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  getExercises(): Exercise[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return INITIAL_EXERCISES.map((exercise) => ({ ...exercise }));
    }

    try {
      const parsed = JSON.parse(stored) as Exercise[];
      return Array.isArray(parsed) ? parsed : INITIAL_EXERCISES.map((exercise) => ({ ...exercise }));
    } catch {
      return INITIAL_EXERCISES.map((exercise) => ({ ...exercise }));
    }
  }

  saveExercises(exercises: Exercise[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exercises));
  }
}

