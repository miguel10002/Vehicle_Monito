import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { timer, switchMap, catchError, of, Subscription } from 'rxjs';
import { DashboardStats } from '../models/stats';

@Injectable({ providedIn: 'root' })
export class StatsService {
  private http = inject(HttpClient);
  private pollingSub?: Subscription;
  private readonly API_URL = 'http://localhost:8000/api/stats';

  // Angular Signal para el estado
  readonly stats = signal<DashboardStats>({ totalVehicles: 0, averageSpeed: 0, overspeedCount: 0 });

  startPolling() {
    this.pollingSub = timer(0, 2000).pipe(
      switchMap(() => this.http.get<DashboardStats>(this.API_URL)),
      catchError(err => {
        console.error('Error fetching stats', err);
        return of(null);
      })
    ).subscribe(data => {
      if (data) this.stats.set(data);
    });
  }

  stopPolling() {
    this.pollingSub?.unsubscribe();
  }
}