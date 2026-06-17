import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Anchor, Clock, Wifi, CloudSun, Bell, Activity, Menu } from 'lucide-react';
import { SimulationControls } from '../controls/SimulationControls';
import { CommandMenu } from './CommandMenu';

export const Header: React.FC = () => {
  const { currentTime, alerts } = useStore();
  const activeAlertsCount = alerts.filter(a => !a.acknowledged).length;
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Format clock
  const timeString = currentTime.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  
  const dateString = currentTime.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <>
      <header className="h-14 border-b border-[rgba(34,211,238,0.15)] bg-[#040f24]/90 backdrop-blur-md px-6 flex items-center justify-between z-40 relative select-none flex-shrink-0">
        {/* Left side logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center border border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            <Anchor className="w-5 h-5 text-navy-950 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold tracking-wider text-[13px] text-cyan-400 flex items-center gap-2">
              JNPT MARITIME DIGITAL TWIN
              <span className="text-[9px] bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-1.5 py-0.5 rounded font-mono font-medium">V2.4 COMMAND</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-tight">Jawaharlal Nehru Port Authority (JNPA) • VTS Operations</p>
          </div>
        </div>

        {/* Center: Simulation Controls + Clock */}
        <div className="flex items-center gap-4">
          <SimulationControls />
          <div className="flex items-center gap-6 glass px-4 py-1.5 rounded border border-cyan-500/10">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-mono-jet text-[12px] font-bold text-cyan-400 tracking-wider w-20">{timeString}</span>
              <span className="text-[10px] text-slate-500 border-l border-slate-700 pl-2">{dateString}</span>
            </div>
            <div className="h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-mono">
              <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
              <span>VTS CONNECTED</span>
            </div>
          </div>
        </div>

        {/* Right side stats & status */}
        <div className="flex items-center gap-4">
          {/* Weather summary */}
          <div className="flex items-center gap-2 text-slate-300 border-r border-slate-800 pr-4">
            <CloudSun className="w-4.5 h-4.5 text-cyan-400" />
            <div className="text-right">
              <div className="text-[11px] font-semibold">28.4°C</div>
              <div className="text-[9px] text-slate-400">Wind: NNE 12 kts</div>
            </div>
          </div>

          {/* Port Status */}
          <div className="flex items-center gap-2 text-slate-300 border-r border-slate-800 pr-4 font-mono text-[10px]">
            <span className="text-slate-400">SYSTEM HEALTH:</span>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-emerald-400 font-bold">100% ONLINE</span>
            </div>
          </div>

          {/* Connection status */}
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <Wifi className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[9px] text-slate-500">12ms LATENCY</span>
          </div>

          {/* Alert Bell Badge */}
          <div className="relative cursor-pointer hover:bg-slate-800/40 p-1.5 rounded transition">
            <Bell className={`w-5 h-5 ${activeAlertsCount > 0 ? 'text-amber-400 animate-float' : 'text-slate-400'}`} />
            {activeAlertsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold border border-navy-950 animate-pulse-red">
                {activeAlertsCount}
              </span>
            )}
          </div>

          {/* Command Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 rounded-lg border border-cyan-500/25 bg-cyan-950/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-200 cursor-pointer"
            title="Open Command Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Command Menu Slide-Out */}
      <CommandMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};
