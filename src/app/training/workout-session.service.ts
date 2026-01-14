import { Injectable } from '@angular/core';
import { WorkoutSession } from '../models/workout-session';

const STORAGE_KEY = 'project-schumacher-workout-sessions';

@Injectable({
  providedIn: 'root'
})
export class WorkoutSessionService {
  getSessions(): WorkoutSession[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    try {
      const parsed = JSON.parse(stored) as any[];
      return parsed.map(session => ({
        ...session,
        date: new Date(session.date)
      }));
    } catch {
      return [];
    }
  }

  saveSession(session: WorkoutSession): void {
    const sessions = this.getSessions();
    if (session.id === 0) {
      const maxId = sessions.length > 0
        ? Math.max(...sessions.map(s => s.id))
        : 0;
      session.id = maxId + 1;
      sessions.push(session);
    } else {
      const index = sessions.findIndex(s => s.id === session.id);
      if (index !== -1) {
        sessions[index] = session;
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }

  deleteSession(id: number): void {
    const sessions = this.getSessions().filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }

  getSessionById(id: number): WorkoutSession | undefined {
    return this.getSessions().find(s => s.id === id);
  }

  getSessionsByExerciseId(exerciseId: number): WorkoutSession[] {
    return this.getSessions().filter(session =>
      session.exercises.some(ex => ex.exerciseId === exerciseId)
    );
  }
}
