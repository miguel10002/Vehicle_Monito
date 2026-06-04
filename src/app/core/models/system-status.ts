export interface SystemStatus {
  model: string;
  tracker: string;
  fps: number;
  uptime: string;
  status: 'active' | 'offline';
}