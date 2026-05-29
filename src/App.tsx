import React from 'react';
import { Header } from './components/layout/Header';
import { LeftSidebar } from './components/layout/LeftSidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { BottomPanel } from './components/layout/BottomPanel';
import { PortMap } from './components/map/PortMap';
import { MapControls } from './components/map/MapControls';
import { VesselDrawer } from './components/panels/VesselDrawer';
import { VesselInspector3D } from './components/map/VesselInspector3D';
import { useStore } from './store/useStore';
import { useSimulationEngine } from './simulation/engine';

const App: React.FC = () => {
  // Activate simulation telemetry ticks
  useSimulationEngine();
  const { viewMode, setViewMode } = useStore();

  return (
    <div className="flex flex-col h-full w-full bg-[#020818] overflow-hidden text-slate-100 scanline-overlay">
      {/* 1. Header Navigation Bar */}
      <Header />

      {/* 2. Main Platform Body */}
      <div className="flex-1 flex min-h-0 w-full relative">
        {/* Left Side: Fleet List & KPIs */}
        <LeftSidebar />

        {/* Center Panel: Map and Overlays */}
        <main className="flex-1 min-h-0 h-full relative overflow-hidden">
          {/* Immersive View Mode HUD Toggle Selector */}
          <div className="absolute top-4 left-4 z-[999] flex gap-1 bg-[#040f24]/90 backdrop-blur-md border border-cyan-500/15 p-1 rounded shadow-[0_4px_25px_rgba(2,8,24,0.7)] font-mono text-[9.5px]">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1 rounded font-orbitron font-semibold tracking-wider cursor-pointer transition ${
                viewMode === 'map'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/25'
                  : 'text-slate-500 hover:text-slate-400 border border-transparent'
              }`}
            >
              2D VTS MAP
            </button>
            <button
              onClick={() => setViewMode('inspector')}
              className={`px-3 py-1 rounded font-orbitron font-semibold tracking-wider cursor-pointer transition ${
                viewMode === 'inspector'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/25'
                  : 'text-slate-500 hover:text-slate-400 border border-transparent'
              }`}
            >
              3D INSPECTOR
            </button>
          </div>

          {viewMode === 'map' ? (
            <>
              {/* Main Leaflet Map */}
              <PortMap />

              {/* Interactive Layer controls HUD (top right of map) */}
              <MapControls />
            </>
          ) : (
            /* Immersive 3D Vessel Telemetry Inspector Deck */
            <VesselInspector3D />
          )}

          {/* Telemetry Details Panel (Drawer sliding in from right side of the map) */}
          <VesselDrawer />
        </main>

        {/* Right Side: Alerts & Event Logs */}
        <RightSidebar />
      </div>

      {/* 3. Bottom Dashboard (Recharts + Simulation Playback) */}
      <BottomPanel />
    </div>
  );
};

export default App;
