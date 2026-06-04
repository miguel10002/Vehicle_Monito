export interface Vehicle {
  id: number;
  type: 'car' | 'motorcycle' | 'bus' | 'truck' | 'van';
  speed: number;
  lane: string;
  status: 'normal' | 'warning' | 'overspeed';
  timestamp: string;
}