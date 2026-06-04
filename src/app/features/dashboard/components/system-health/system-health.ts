import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-system-health',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './system-health.html',
  styleUrl: './system-health.scss',
})
export class SystemHealth {
  systemStatus = {
    battery: '100%',
    model: 'TensorFlow',
    trailer: '6x Tensor',
    latency: '84 ms/s'
  };
}
