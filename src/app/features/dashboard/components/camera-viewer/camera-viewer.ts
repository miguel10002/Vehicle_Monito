import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../../../../core/services/vehicle';

@Component({
  selector: 'app-camera-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camera-viewer.html',
  styleUrl: './camera-viewer.scss',
})
export class CameraViewerComponent {
  vehicleService = inject(VehicleService);
  streamUrl = 'http://localhost:8000/video_feed';
  isOnline = signal(false);

  handleError() {
    this.isOnline.set(false);
  }

  retryStream() {
    this.streamUrl = `http://localhost:8000/video_feed?t=${new Date().getTime()}`;
    this.isOnline.set(true);
  }
}