import { Injectable, signal } from '@angular/core';
import { Alert } from '../models/alert';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  readonly alerts = signal<Alert[]>([
    { vehicleId: 28931, vehicleType: 'Auto', speed: 82, severity: 'low', time: '02:42:32' },
    { vehicleId: 29098, vehicleType: 'Bus', speed: 103, severity: 'high', time: '02:41:55' },
    { vehicleId: 28993, vehicleType: 'Moto', speed: 81, severity: 'low', time: '02:42:08' },
    { vehicleId: 29009, vehicleType: 'Moto', speed: 127, severity: 'high', time: '02:43:22' },
    { vehicleId: 29065, vehicleType: 'Camión', speed: 58, severity: 'low', time: '02:31:17' },
  ]);
}
