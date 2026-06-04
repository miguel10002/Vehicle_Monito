export interface Alert {
  vehicleId: number;
  vehicleType: string;
  speed: number;
  severity: 'low' | 'medium' | 'high';
  time: string;
}