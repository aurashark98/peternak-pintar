export type SensorData = {
  temperature: number;
  humidity: number;
  gas: number;
  distance: number;
  capacity_pct: number;
  water_distance: number;
  water_pct: number;
  fan_status: boolean;
  pump_status: boolean;
  feed_status: boolean;
  mode: "auto" | "manual";
};

export type DeviceCommandStatus = "idle" | "pending" | "success" | "failed";

export type DeviceActionLog = {
  id: string;
  device: "fan" | "pump" | "feed" | "mode";
  action: string;
  status: "pending" | "success" | "failed";
  timestamp: string;
  detail?: string;
};

export type HistoricalReading = {
  timestamp: string;
  timeFormatted: string;
  temperature: number;
  humidity: number;
  gas: number;
  feed_capacity: number;
  water_level: number;
};

export type AlertSeverity = "info" | "warning" | "critical" | "system";

export type AlertItem = {
  id: string;
  category: "temperature" | "humidity" | "gas" | "water" | "feed" | "system";
  severity: AlertSeverity;
  title: string;
  description: string;
  value?: number;
  threshold?: number;
  isRead: boolean;
  createdAt: string;
};

export type FarmThresholdSettings = {
  tempMax: number;
  tempMin: number;
  gasMax: number;
  waterMin: number;
  feedMin: number;
  flockAgeDays: number;
  flockPopulation: number;
  flockBreed: string;
  coopId: string;
};

export type NavMenu = 
  | "home" 
  | "about" 
  | "management" 
  | "technology" 
  | "monitoring" 
  | "ai" 
  | "reports" 
  | "overview" 
  | "control" 
  | "notifications" 
  | "settings";
