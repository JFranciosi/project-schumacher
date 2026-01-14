import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { WorkoutSession } from '../../models/workout-session';
import { WorkoutSessionService } from '../workout-session.service';

@Component({
  selector: 'app-workouts-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './workouts-list.component.html',
  styleUrl: './workouts-list.component.css'
})
export class WorkoutsListComponent implements OnInit {
  sessions: WorkoutSession[] = [];

  constructor(
    private workoutSessionService: WorkoutSessionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSessions();
  }

  loadSessions(): void {
    this.sessions = this.workoutSessionService.getSessions()
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  deleteSession(id: number): void {
    const confirmed = confirm(
      'Sei sicuro di voler eliminare questa sessione di allenamento?'
    );
    if (!confirmed) {
      return;
    }
    this.workoutSessionService.deleteSession(id);
    this.loadSessions();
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

  getTotalExercises(session: WorkoutSession): number {
    return session.exercises.length;
  }

  getTotalSets(session: WorkoutSession): number {
    return session.exercises.reduce((total, ex) => total + ex.sets, 0);
  }
}
