// ============================================================
// GreenSmart — Type Definitions
// ============================================================

export interface Sensor {
  id: string;
  name: string;
  type: 'temperature' | 'soil_moisture' | 'light' | 'air_humidity';
  value: number;
  unit: string;
  area: string;
  status: 'online' | 'offline' | 'warning';
  updatedAt: string;
}

export interface Device {
  id: string;
  name: string;
  type: 'actuator' | 'sensor' | 'gateway';
  status: 'online' | 'offline' | 'standby';
  isOn: boolean;
  area: string;
  lastSeen: string;
  icon?: string;
}

export interface Plant {
  id: string;
  name: string;
  area: string;
  moisture: number;
  light: number;
  healthStatus: 'good' | 'needs_water' | 'low_light' | 'critical';
  note: string;
  minMoisture: number;
  minLight: number;
  emoji: string;
}

export interface HistoryRecord {
  date: string;
  temperature: number;
  soilMoisture: number;
  light: number;
}

export interface WeeklyData {
  day: string;
  humidity: number;
  temp: number;
}

export interface SensorHistoryRow {
  time: string;
  area: string;
  temperature: number;
  soilMoisture: number;
  light: number;
  status: string;
}

export interface Alert {
  id: string;
  type: 'temperature' | 'moisture' | 'light' | 'connection';
  message: string;
  severity: 'info' | 'warning' | 'critical';
  createdAt: string;
  resolved: boolean;
}

export interface IrrigationMode {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

export interface ThresholdConfig {
  pumpOnBelow: number;
  pumpOffAbove: number;
  lightOnBelow: number;
  fanOnAbove: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
