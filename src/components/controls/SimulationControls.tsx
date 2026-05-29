import React from 'react';
import { useStore } from '../../store/useStore';
import { Play, Pause, RotateCcw, Gauge, Clock } from 'lucide-react';

export const SimulationControls: React.FC = () => {
  const {
    isPlaying,
    speedMultiplier,
    currentTime,
    elapsedSeconds,
    togglePlay,
    setSpeedMultiplier,
    resetSimulation,
    scrubTimeline,
  } = useStore();

  const timeString = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <div className="flex items-center gap-4 bg-navy-950/80 px-4 py-1 rounded border border-cyan-500/15 shadow-[0_2px_15px_rgba(2,8,24,0.7)] select-none">
      {/* Play/Pause Button */}
      <button
        onClick={togglePlay}
        className={`p-1 rounded cursor-pointer transition ${
          isPlaying
            ? 'text-cyan-400 bg-cyan-950/40 hover:bg-cyan-950/80 border border-cyan-500/20'
            : 'text-slate-400 hover:text-cyan-400 border border-transparent'
        }`}
        title={isPlaying ? 'Pause Simulation' : 'Play Simulation'}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
      </button>

      <div className="h-4 w-px bg-slate-800" />

      {/* Speed Controls */}
      <div className="flex items-center gap-1">
        <Gauge className="w-3.5 h-3.5 text-slate-500" />
        {[1, 2, 5].map((speed) => (
          <button
            key={speed}
            onClick={() => setSpeedMultiplier(speed)}
            className={`px-1.5 py-0.5 rounded text-[9px] font-mono border transition cursor-pointer ${
              speedMultiplier === speed
                ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 font-bold'
                : 'bg-transparent text-slate-500 border-transparent hover:text-slate-400'
            }`}
          >
            {speed}x
          </button>
        ))}
      </div>

      <div className="h-4 w-px bg-slate-800" />

      {/* Timeline range scrubber */}
      <div className="flex items-center gap-2">
        <Clock className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-[9px] text-slate-500 font-mono">TIMELINE:</span>
        <input
          type="range"
          min="0"
          max="100"
          value={Math.round((elapsedSeconds / (24 * 60 * 60)) * 100) || 0}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            scrubTimeline(val);
          }}
          className="w-24 h-1 bg-cyan-950 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none shadow-[0_0_8px_rgba(34,211,238,0.2)]"
          title="Drag to Scrub 24h VTS Operations Timeline"
        />
      </div>

      <div className="h-4 w-px bg-slate-800" />

      {/* Timeline Clock Indicator */}
      <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400 font-semibold tracking-wider">
        <span className="text-[9px] text-slate-500">SIM TIME:</span>
        <span>{timeString}</span>
      </div>

      <div className="h-4 w-px bg-slate-800" />

      {/* Reset Button */}
      <button
        onClick={resetSimulation}
        className="p-1 rounded text-slate-500 hover:text-red-400 transition cursor-pointer border border-transparent hover:border-red-500/20 hover:bg-red-950/20"
        title="Reset Telemetry Simulation"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
