import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../../../../core/services/vehicle';

@Component({
  selector: 'app-traffic-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traffic-table.html',
  styleUrl: './traffic-table.scss',
})
export class TrafficTable {
  vehicleService = inject(VehicleService);
}
