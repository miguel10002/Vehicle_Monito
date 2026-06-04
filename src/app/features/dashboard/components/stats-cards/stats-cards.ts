import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { StatsService } from '../../../../core/services/stats';
import { DashboardStats } from '../../../../core/models/stats';

@Component({  
  selector: 'app-stats-cards',
  standalone: true,
  template: `
    <div class="stats-grid">
      <div class="stat-card" style="--accent-color:var(--cyan-bright)">
        <div class="stat-icon">...</div> <div class="stat-label">Vehículos Detectados</div>
        <div class="stat-value">{{ statsService.stats().totalVehicles }}</div>
      </div>

      <div class="stat-card" style="--accent-color:var(--blue-accent)">
        <div class="stat-label">Velocidad Promedio</div>
        <div class="stat-value">{{ statsService.stats().averageSpeed }}<span class="stat-unit">km/h</span></div>
      </div>

      <div class="stat-card" style="--accent-color:var(--red-alert)">
        <div class="stat-label">Excesos Detectados</div>
        <div class="stat-value">{{ statsService.stats().overspeedCount }}</div>
      </div>

      <div class="stat-card" style="--accent-color:var(--green-active)">
        <div class="stat-label">Estado Sistema IA</div>
        <div class="stat-value" style="font-size:18px;padding-top:6px">
          <span class="status-pill pill-green" style="padding:6px 14px">
            <span class="dot-pulse dot-green"></span>ACTIVO
          </span>
        </div>
      </div>
    </div>
  `
})
export class StatsCardsComponent implements OnInit, OnDestroy {
  statsService = inject(StatsService);

  ngOnInit() {
    this.statsService.startPolling();
  }

  ngOnDestroy() {
    this.statsService.stopPolling();
  }
}