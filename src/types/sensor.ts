export interface SensorData {
  voltage: number;
  ampere: number;
  watt: number;
  energy: number;
  timestamp: string;
}

export interface SensorAverage extends SensorData {
  count: number;
}

export interface HistoricalData {
  timestamp: string;
  voltage: number;
  ampere: number;
  watt: number;
  energy: number;
}