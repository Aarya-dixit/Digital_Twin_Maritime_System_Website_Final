export type VesselStatus = 'underway' | 'anchored' | 'moored' | 'drifting' | 'entering' | 'departing';
export type VesselType = 'container' | 'bulk' | 'tanker' | 'roro' | 'general_cargo' | 'tug';
export type AlertSeverity = 'critical' | 'high' | 'warning' | 'medium' | 'low';
export type TabId = 'overview' | 'telemetry' | 'route' | 'health' | 'cargo';

export interface Position {
  lat: number;
  lng: number;
}

export interface Waypoint extends Position {
  name: string;
  eta?: string;
}

export interface VesselTelemetry {
  speed: number;          // knots
  heading: number;        // degrees 0-360
  rpm: number;
  engineTemp: number;     // Celsius
  fuelConsumption: number;// tons/hour
  draft: number;          // meters
  thrust: number;         // percent
  vibration: number;      // mm/s
  seaTemp: number;        // Celsius
}

export interface VesselHealth {
  hullCondition: number;      // 0-100
  engineCondition: number;    // 0-100
  propellerCondition: number; // 0-100
  rudderCondition: number;    // 0-100
  riskScore: number;          // 0-100
  anomalyRisk: number;        // 0-100
  nextMaintenanceDays: number;
  maintenanceRecommendations: string[];
}

export interface VesselCargo {
  teuCapacity: number;
  currentTEU: number;
  utilization: number;    // percent
  cargoType: string;
  terminalAssignment: string;
  loadingStatus: 'loading' | 'unloading' | 'idle' | 'transit';
}

export interface Vessel {
  id: string;
  name: string;
  imoNumber: string;
  mmsi: string;
  flag: string;
  flagEmoji: string;
  vesselType: VesselType;
  callSign: string;
  grossTonnage: number;
  deadweightTonnage: number;
  length: number;         // meters
  beam: number;           // meters
  yearBuilt: number;
  shipOperator: string;
  status: VesselStatus;
  position: Position;
  destination: string;
  origin: string;
  eta: string;
  telemetry: VesselTelemetry;
  health: VesselHealth;
  cargo: VesselCargo;
  route: Waypoint[];
  trail: Position[];
  imageUrl?: string;
}

export interface Terminal {
  id: string;
  name: string;
  fullName: string;
  position: Position;
  polygon: Position[];
  operatingVessels: number;
  berths: number;
  occupiedBerths: number;
  craneUtilization: number;  // percent
  throughput: number;        // TEU/day
  queueCount: number;
  status: 'operational' | 'limited' | 'closed';
  color: string;
}

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  vesselId?: string;
  vesselName?: string;
  timestamp: Date;
  acknowledged: boolean;
}

export interface LiveEvent {
  id: string;
  type: 'vessel_entered' | 'vessel_docked' | 'eta_updated' | 'temp_warning' | 'maintenance_alert' | 'speed_change' | 'berth_assigned' | 'cargo_ops';
  message: string;
  vesselName?: string;
  timestamp: Date;
  icon: string;
}

export interface AIInsight {
  id: string;
  type: 'congestion' | 'risk' | 'eta' | 'fuel' | 'berth';
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'critical' | 'success';
  confidence: number;   // percent
  affectedVessels?: string[];
  recommendation: string;
  timestamp: Date;
}

export interface FleetKPIs {
  totalVessels: number;
  activeVessels: number;
  dockedVessels: number;
  incomingVessels: number;
  outgoingVessels: number;
  averageSpeed: number;
  averageRPM: number;
  totalFuelConsumption: number;
  averageAnomalyRisk: number;
}

export interface SimulationState {
  isPlaying: boolean;
  speed: number;          // 1x, 2x, 5x
  currentTime: Date;
  elapsedSeconds: number;
}
