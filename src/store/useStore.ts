import { create } from 'zustand';
import type { Vessel, Terminal, Alert, LiveEvent, AIInsight, FleetKPIs, Position } from '../types';
import { INITIAL_VESSELS } from '../data/vessels';
import { INITIAL_TERMINALS } from '../data/terminals';
import { INITIAL_INSIGHTS } from '../data/aiInsights';

export type Page = 'home' | 'fleet' | 'infrastructure' | 'alerts' | 'vts' | 'analytics' | 'ai';

interface MapLayers {
  vessels: boolean;
  terminals: boolean;
  routes: boolean;
  traffic: boolean;
  heatmap: boolean;
}

interface DigitalTwinStore {
  // State
  vessels: Vessel[];
  terminals: Terminal[];
  alerts: Alert[];
  events: LiveEvent[];
  insights: AIInsight[];
  selectedVesselId: string | null;
  drawerVesselId: string | null;
  drawerTab: string;
  viewMode: 'map' | 'inspector';
  activePage: Page;
  
  // Simulation Controls
  isPlaying: boolean;
  speedMultiplier: number; // 0.5, 1, 2, 5
  currentTime: Date;
  elapsedSeconds: number;
  
  // Map settings
  layers: MapLayers;
  mapCenter: Position;
  mapZoom: number;

  // Actions
  setVessels: (vessels: Vessel[]) => void;
  updateVesselTelemetry: (vesselId: string, telemetry: Partial<Vessel['telemetry']>, pos: Position) => void;
  selectVessel: (vesselId: string | null) => void;
  openDrawer: (vesselId: string | null) => void;
  setDrawerTab: (tab: string) => void;
  setViewMode: (viewMode: 'map' | 'inspector') => void;
  setActivePage: (page: Page) => void;
  
  togglePlay: () => void;
  setSpeedMultiplier: (speed: number) => void;
  resetSimulation: () => void;
  setCurrentTime: (time: Date) => void;
  scrubTimeline: (percent: number) => void;
  
  toggleLayer: (layer: keyof MapLayers) => void;
  setMapCenter: (center: Position) => void;
  setMapZoom: (zoom: number) => void;
  
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'acknowledged'>) => void;
  acknowledgeAlert: (alertId: string) => void;
  addEvent: (event: Omit<LiveEvent, 'id' | 'timestamp'>) => void;
  
  getFleetKPIs: () => FleetKPIs;
}

export const useStore = create<DigitalTwinStore>((set, get) => ({
  vessels: INITIAL_VESSELS,
  terminals: INITIAL_TERMINALS,
  alerts: [
    {
      id: 'alt-001',
      severity: 'critical',
      title: 'APL GUJARAT High Engine Vibration',
      message: 'Engine vibrations exceeded safe threshold of 1.5 mm/s. Current value is 2.1 mm/s.',
      vesselId: 'v005',
      vesselName: 'APL GUJARAT',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
      acknowledged: false,
    },
    {
      id: 'alt-002',
      severity: 'warning',
      title: 'MAERSK KOLKATA Maintenance Overdue',
      message: 'Scheduled drydock maintenance was due 12 days ago. Hull health reduced.',
      vesselId: 'v003',
      vesselName: 'MAERSK KOLKATA',
      timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 mins ago
      acknowledged: false,
    },
    {
      id: 'alt-003',
      severity: 'medium',
      title: 'MSC SHREYA Speed Advisory',
      message: 'ECO-speed violation. Operating at 12.4 kts in restriction zone (recommended < 11.5 kts).',
      vesselId: 'v001',
      vesselName: 'MSC SHREYA',
      timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 mins ago
      acknowledged: false,
    }
  ],
  events: [
    {
      id: 'evt-001',
      type: 'vessel_entered',
      message: 'MSC SHREYA entered Outer Channel approach.',
      vesselName: 'MSC SHREYA',
      timestamp: new Date(Date.now() - 1000 * 60 * 20),
      icon: 'Anchor',
    },
    {
      id: 'evt-002',
      type: 'vessel_docked',
      message: 'MAERSK KOLKATA successfully berthed at BMCT Berth 2.',
      vesselName: 'MAERSK KOLKATA',
      timestamp: new Date(Date.now() - 1000 * 60 * 40),
      icon: 'Ship',
    },
    {
      id: 'evt-003',
      type: 'cargo_ops',
      message: 'Cargo operations started at BMCT for COSCO SHIPPING ROSE.',
      vesselName: 'COSCO SHIPPING ROSE',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      icon: 'Container',
    },
  ],
  insights: INITIAL_INSIGHTS,
  selectedVesselId: null,
  drawerVesselId: null,
  drawerTab: 'overview',
  viewMode: 'map',
  activePage: 'home',
  
  isPlaying: true,
  speedMultiplier: 1,
  currentTime: new Date(),
  elapsedSeconds: 0,
  
  layers: {
    vessels: true,
    terminals: true,
    routes: true,
    traffic: true,
    heatmap: false,
  },
  mapCenter: { lat: 15.0, lng: 60.0 },
  mapZoom: 3,

  // Actions
  setVessels: (vessels) => set({ vessels }),
  
  updateVesselTelemetry: (vesselId, telemetry, pos) => set((state) => {
    const updatedVessels = state.vessels.map((v) => {
      if (v.id === vesselId) {
        const newTrail = [...v.trail, pos];
        if (newTrail.length > 50) newTrail.shift(); // Keep trailing paths short
        return {
          ...v,
          position: pos,
          trail: newTrail,
          telemetry: {
            ...v.telemetry,
            ...telemetry,
          },
        };
      }
      return v;
    });

    return { vessels: updatedVessels };
  }),

  selectVessel: (vesselId) => set((state) => {
    // If selecting a vessel, center the map on it, open the drawer, and transition to 3D inspector
    const vessel = state.vessels.find((v) => v.id === vesselId);
    return {
      selectedVesselId: vesselId,
      drawerVesselId: vesselId || state.drawerVesselId, // Keep right drawer focused or open it
      mapCenter: vessel ? vessel.position : state.mapCenter,
      viewMode: vesselId ? 'inspector' : 'map', // Switch to 3D inspector when a vessel is selected, return to map on deselect!
    };
  }),

  openDrawer: (vesselId) => set({ drawerVesselId: vesselId }),
  setDrawerTab: (tab) => set({ drawerTab: tab }),
  setViewMode: (viewMode) => set({ viewMode }),
  setActivePage: (activePage) => set({ activePage }),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setSpeedMultiplier: (speedMultiplier) => set({ speedMultiplier }),
  
  resetSimulation: () => set({
    vessels: INITIAL_VESSELS,
    currentTime: new Date(),
    elapsedSeconds: 0,
    isPlaying: true,
    alerts: [
      {
        id: 'alt-001',
        severity: 'critical',
        title: 'APL GUJARAT High Engine Vibration',
        message: 'Engine vibrations exceeded safe threshold of 1.5 mm/s. Current value is 2.1 mm/s.',
        vesselId: 'v005',
        vesselName: 'APL GUJARAT',
        timestamp: new Date(),
        acknowledged: false,
      }
    ],
    events: [
      {
        id: 'evt-001',
        type: 'vessel_entered',
        message: 'Simulation reset completed. Telemetry reinitialized.',
        timestamp: new Date(),
        icon: 'RefreshCw',
      }
    ]
  }),

  setCurrentTime: (currentTime) => set({ currentTime }),

  toggleLayer: (layer) => set((state) => ({
    layers: {
      ...state.layers,
      [layer]: !state.layers[layer],
    },
  })),

  setMapCenter: (mapCenter) => set({ mapCenter }),
  setMapZoom: (mapZoom) => set({ mapZoom }),

  addAlert: (alert) => set((state) => {
    const newAlert: Alert = {
      ...alert,
      id: `alt-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      acknowledged: false,
    };
    return { alerts: [newAlert, ...state.alerts].slice(0, 50) };
  }),

  acknowledgeAlert: (alertId) => set((state) => ({
    alerts: state.alerts.map((a) => a.id === alertId ? { ...a, acknowledged: true } : a),
  })),

  addEvent: (event) => set((state) => {
    const newEvent: LiveEvent = {
      ...event,
      id: `evt-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    };
    return { events: [newEvent, ...state.events].slice(0, 50) };
  }),

  scrubTimeline: (percent) => set((state) => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const newTime = new Date(startOfDay.getTime() + (percent / 100) * 24 * 60 * 60 * 1000);

    const updatedVessels = state.vessels.map((v) => {
      if (!v.route || v.route.length === 0) return v;

      const routeIndexFloat = (percent / 100) * (v.route.length - 1);
      const baseIndex = Math.floor(routeIndexFloat);
      const nextIndex = Math.min(baseIndex + 1, v.route.length - 1);
      const ratio = routeIndexFloat - baseIndex;

      const basePos = v.route[baseIndex];
      const nextPos = v.route[nextIndex];

      const lat = basePos.lat + (nextPos.lat - basePos.lat) * ratio;
      const lng = basePos.lng + (nextPos.lng - basePos.lng) * ratio;

      let heading = v.telemetry.heading;
      if (baseIndex !== nextIndex) {
        const dy = nextPos.lat - basePos.lat;
        const dx = nextPos.lng - basePos.lng;
        heading = Math.round(((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360);
      }

      let status: Vessel['status'];
      if (percent < 5) {
        status = 'anchored';
      } else if (percent > 95) {
        status = 'moored';
      } else {
        status = 'underway';
      }

      const trailIndex = Math.floor(percent / 2);
      const newTrail = v.route.slice(0, Math.min(trailIndex + 1, baseIndex + 1)).map(p => ({ lat: p.lat, lng: p.lng }));

      return {
        ...v,
        position: { lat, lng },
        status,
        trail: newTrail,
        telemetry: {
          ...v.telemetry,
          heading,
          speed: status === 'moored' || status === 'anchored' ? 0.2 : v.telemetry.speed,
          rpm: status === 'moored' || status === 'anchored' ? 0 : v.telemetry.rpm,
        }
      };
    });

    return {
      currentTime: newTime,
      vessels: updatedVessels,
      elapsedSeconds: Math.round((percent / 100) * 24 * 60 * 60)
    };
  }),

  getFleetKPIs: () => {
    const vessels = get().vessels;
    const totalVessels = vessels.length;
    const activeVessels = vessels.filter((v) => v.status === 'underway' || v.status === 'entering' || v.status === 'departing').length;
    const dockedVessels = vessels.filter((v) => v.status === 'moored').length;
    const incomingVessels = vessels.filter((v) => v.status === 'entering').length;
    const outgoingVessels = vessels.filter((v) => v.status === 'departing').length;

    let totalSpeed = 0;
    let totalRPM = 0;
    let totalFuel = 0;
    let totalRisk = 0;
    let activeCount = 0;

    vessels.forEach((v) => {
      totalFuel += v.telemetry.fuelConsumption;
      totalRisk += v.health.anomalyRisk;
      if (v.status !== 'moored' && v.status !== 'anchored') {
        totalSpeed += v.telemetry.speed;
        totalRPM += v.telemetry.rpm;
        activeCount++;
      }
    });

    return {
      totalVessels,
      activeVessels,
      dockedVessels,
      incomingVessels,
      outgoingVessels,
      averageSpeed: activeCount > 0 ? parseFloat((totalSpeed / activeCount).toFixed(1)) : 0,
      averageRPM: activeCount > 0 ? Math.round(totalRPM / activeCount) : 0,
      totalFuelConsumption: parseFloat(totalFuel.toFixed(1)),
      averageAnomalyRisk: parseFloat((totalRisk / totalVessels).toFixed(1)),
    };
  },
}));
