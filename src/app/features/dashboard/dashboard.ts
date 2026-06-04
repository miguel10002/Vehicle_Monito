import { Component } from '@angular/core';
import { StatsCardsComponent } from './components/stats-cards/stats-cards';
import { CameraViewerComponent } from './components/camera-viewer/camera-viewer';
import { AlertsPanel } from './components/alerts-panel/alerts-panel';
import { TrafficTable } from './components/traffic-table/traffic-table';
import { SystemHealth } from './components/system-health/system-health';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    StatsCardsComponent,
    CameraViewerComponent,
    AlertsPanel,
    TrafficTable,
    SystemHealth
  ],
  template: `
    <div class="page-header">
      <div>
        <div class="breadcrumb">INICIO / DASHBOARD</div>
        <div class="page-title">Panel de Control</div>
      </div>
    </div>
    
    <app-stats-cards></app-stats-cards>
    
    <div class="main-grid">
      <app-camera-viewer></app-camera-viewer>
      <div style="display:flex;flex-direction:column;gap:14px">
        <app-alerts-panel style="flex:1"></app-alerts-panel>
        <app-system-health></app-system-health>
      </div>
    </div>
    
    <app-traffic-table></app-traffic-table>
  `
})
export class DashboardComponent {}