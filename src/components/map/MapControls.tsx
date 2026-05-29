import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Layers, MapPin, Eye, EyeOff, Maximize, Minimize } from 'lucide-react';

export const MapControls: React.FC = () => {
  const { layers, toggleLayer, selectVessel, setMapCenter, setMapZoom } = useStore();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleResetView = () => {
    selectVessel(null);
    setMapCenter({ lat: 18.9480, lng: 72.9100 });
    setMapZoom(12);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="absolute top-4 right-4 z-[999] flex flex-col gap-2 select-none">
      {/* Layer selector */}
      <div className="glass p-2.5 rounded border border-cyan-500/15 flex flex-col gap-2 shadow-[0_4px_20px_rgba(2,8,24,0.6)]">
        <div className="flex items-center gap-1.5 border-b border-cyan-500/10 pb-1.5 mb-0.5">
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-orbitron font-semibold text-[9px] text-cyan-400 tracking-wider">MAP LAYERS</span>
        </div>

        {/* Layer checkboxes */}
        <div className="space-y-1.5 font-mono text-[10px]">
          <button
            onClick={() => toggleLayer('vessels')}
            className={`w-full text-left px-2 py-1 rounded flex justify-between items-center transition ${
              layers.vessels
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25'
                : 'text-slate-500 border border-transparent hover:text-slate-400'
            }`}
          >
            <span>VESSEL AIS FEED</span>
            {layers.vessels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => toggleLayer('terminals')}
            className={`w-full text-left px-2 py-1 rounded flex justify-between items-center transition ${
              layers.terminals
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25'
                : 'text-slate-500 border border-transparent hover:text-slate-400'
            }`}
          >
            <span>TERMINAL POLYGONS</span>
            {layers.terminals ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => toggleLayer('routes')}
            className={`w-full text-left px-2 py-1 rounded flex justify-between items-center transition ${
              layers.routes
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25'
                : 'text-slate-500 border border-transparent hover:text-slate-400'
            }`}
          >
            <span>SHIPPING CHANNELS</span>
            {layers.routes ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => toggleLayer('traffic')}
            className={`w-full text-left px-2 py-1 rounded flex justify-between items-center transition ${
              layers.traffic
                ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25'
                : 'text-slate-500 border border-transparent hover:text-slate-400'
            }`}
          >
            <span>TRAFFIC FLOW</span>
            {layers.traffic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col gap-1.5">
        <button
          onClick={handleResetView}
          className="glass px-2.5 py-1.5 rounded border border-cyan-500/15 text-[10px] font-orbitron font-semibold text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/20 text-center shadow-[0_4px_20px_rgba(2,8,24,0.6)] cursor-pointer transition flex items-center justify-center gap-1.5"
        >
          <MapPin className="w-3.5 h-3.5" />
          RESET VTS VIEW
        </button>

        <button
          onClick={toggleFullscreen}
          className="glass px-2.5 py-1.5 rounded border border-cyan-500/15 text-[10px] font-orbitron font-semibold text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/20 text-center shadow-[0_4px_20px_rgba(2,8,24,0.6)] cursor-pointer transition flex items-center justify-center gap-1.5"
        >
          {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
          {isFullscreen ? 'EXIT FULLSCREEN' : 'GO FULLSCREEN'}
        </button>
      </div>
    </div>
  );
};
