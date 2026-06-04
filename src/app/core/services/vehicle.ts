import { Injectable, signal } from '@angular/core';
import { Vehicle } from '../models/vehicle';

@Injectable({
  providedIn: 'root',
})
export class VehicleService {
  readonly vehicles = signal<Vehicle[]>([
    { id: 28931, type: 'car', speed: 65, lane: 'carril 1', status: 'normal', timestamp: '02:44:21' },
    { id: 29098, type: 'bus', speed: 103, lane: 'carril 2', status: 'overspeed', timestamp: '02:44:12' },
    { id: 28993, type: 'motorcycle', speed: 81, lane: 'carril 1', status: 'normal', timestamp: '02:44:08' },
  ]);
}
