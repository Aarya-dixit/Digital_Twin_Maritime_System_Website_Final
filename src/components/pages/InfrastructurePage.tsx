import React from 'react';
import { useStore } from '../../store/useStore';
import { Anchor } from 'lucide-react';

export const InfrastructurePage: React.FC = () => {
  const { terminals } = useStore();

  return (
    <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Anchor className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-[18px] text-cyan-400 tracking-wider">INFRASTRUCTURE</h1>
            <p className="text-[11px] text-slate-500 font-mono">JNPT terminals, berths & crane operations</p>
          </div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">TERMINALS</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{terminals.length}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">TOTAL BERTHS</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{terminals.reduce((a, t) => a + t.berths, 0)}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">OCCUPIED</div>
          <div className="text-[20px] font-bold font-orbitron text-amber-400">{terminals.reduce((a, t) => a + t.occupiedBerths, 0)}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">DAILY THROUGHPUT</div>
          <div className="text-[20px] font-bold font-orbitron text-emerald-400">{terminals.reduce((a, t) => a + t.throughput, 0).toLocaleString()}<span className="text-[10px] text-slate-500 ml-1">TEU</span></div>
        </div>
      </div>

      {/* Terminal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {terminals.map((t) => {
          const utilization = t.craneUtilization;
          const berthPercent = t.berths > 0 ? Math.round((t.occupiedBerths / t.berths) * 100) : 0;
          return (
            <div
              key={t.id}
              className="glass p-5 rounded-lg border border-cyan-500/10 hover:border-cyan-500/25 transition relative flex flex-col gap-4 bg-[#040f24]/50 shadow-[0_4px_15px_rgba(2,8,24,0.3)] hover:shadow-cyan-500/5 duration-200"
            >
              {/* Corner decorations */}
              <div className="corner-tl opacity-40" />
              <div className="corner-br opacity-40" />

              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-900 pb-3">
                <div>
                  <h3 className="font-orbitron font-bold text-[15px] text-cyan-300">
                    {t.name}
                  </h3>
                  <span className="text-[10px] text-slate-500 uppercase tracking-tight block mt-0.5">
                    {t.fullName}
                  </span>
                </div>
                <span className={`badge ${
                  t.status === 'operational' ? 'badge-green' :
                  t.status === 'limited' ? 'badge-amber' : 'badge-red'
                }`}>
                  {t.status}
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-y-3 text-[11px] text-slate-400 font-mono">
                <div>Berth Occupancy:</div>
                <div className="text-right text-slate-200 font-bold">
                  {t.occupiedBerths} / {t.berths} Berths
                </div>
                <div>Active Vessels:</div>
                <div className="text-right text-slate-200 font-bold">
                  {t.operatingVessels} Moored
                </div>
                <div>Daily Throughput:</div>
                <div className="text-right text-emerald-400 font-bold">
                  {t.throughput.toLocaleString()} TEU
                </div>
                <div>Anchorage Queue:</div>
                <div className="text-right text-slate-200">
                  <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                    t.queueCount > 0 ? 'bg-amber-950/40 text-amber-400 border border-amber-500/30 animate-pulse' : 'bg-slate-900/60 text-slate-500'
                  }`}>
                    {t.queueCount} Waiting
                  </span>
                </div>
              </div>

              {/* Berth Utilization Progress */}
              <div className="space-y-1.5 pt-2 border-t border-slate-900/60">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">BERTH UTILIZATION:</span>
                  <span className="text-cyan-400 font-bold">{berthPercent}%</span>
                </div>
                <div className="progress-bar h-1.5">
                  <div
                    className={`progress-bar-fill ${berthPercent > 80 ? 'danger' : ''}`}
                    style={{ width: `${berthPercent}%` }}
                  />
                </div>
              </div>

              {/* Crane Utilization Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">CRANE UTILIZATION:</span>
                  <span className="text-cyan-400 font-bold">{utilization}%</span>
                </div>
                <div className="progress-bar h-1.5">
                  <div
                    className={`progress-bar-fill ${utilization > 80 ? 'danger' : ''}`}
                    style={{ width: `${utilization}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
