import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Ship, Search, ShieldAlert, Zap, Compass, Flame, Anchor } from 'lucide-react';
import type { VesselStatus, Vessel } from '../../types';

export const LeftSidebar: React.FC = () => {
  const { vessels, terminals, selectedVesselId, selectVessel, getFleetKPIs } = useStore();
  const [activeTab, setActiveTab] = useState<'fleet' | 'infra'>('fleet');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const kpis = getFleetKPIs();

  // Handle vessel click
  const handleVesselSelect = (id: string) => {
    selectVessel(id);
  };

  // Filter vessels
  const filteredVessels = vessels.filter((vessel) => {
    const matchesSearch = vessel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vessel.imoNumber.includes(searchTerm) ||
                          vessel.mmsi.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || vessel.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: VesselStatus) => {
    switch (status) {
      case 'underway':
        return <span className="badge badge-green">Underway</span>;
      case 'moored':
        return <span className="badge badge-blue">Moored</span>;
      case 'anchored':
        return <span className="badge badge-amber">Anchored</span>;
      case 'entering':
        return <span className="badge badge-cyan">Entering</span>;
      case 'departing':
        return <span className="badge badge-purple">Departing</span>;
      default:
        return <span className="badge badge-purple">{status}</span>;
    }
  };

  const getHealthColor = (score: number) => {
    if (score < 10) return 'text-emerald-400';
    if (score < 20) return 'text-cyan-400';
    if (score < 30) return 'text-amber-400';
    return 'text-red-400 font-bold';
  };

  return (
    <aside className="w-80 border-r border-[rgba(34,211,238,0.15)] bg-[#040f24]/85 backdrop-blur-md flex flex-col h-full z-10 select-none overflow-hidden">
      {/* Sci-Fi Top Tab Switcher */}
      <div className="flex border-b border-cyan-500/10 bg-[#020818]/60 p-2 gap-1.5">
        <button
          onClick={() => setActiveTab('fleet')}
          className={`tab-btn flex items-center gap-1.5 flex-1 justify-center py-2 text-[10px] font-orbitron font-semibold tracking-wider cursor-pointer ${
            activeTab === 'fleet' ? 'active' : ''
          }`}
        >
          <Ship className="w-3.5 h-3.5" />
          FLEET MONITOR
        </button>
        <button
          onClick={() => setActiveTab('infra')}
          className={`tab-btn flex items-center gap-1.5 flex-1 justify-center py-2 text-[10px] font-orbitron font-semibold tracking-wider cursor-pointer ${
            activeTab === 'infra' ? 'active' : ''
          }`}
        >
          <Anchor className="w-3.5 h-3.5" />
          INFRASTRUCTURE
        </button>
      </div>

      {activeTab === 'infra' ? (
        /* Port Infrastructure layer cards */
        <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar font-mono text-[11px]">
          <div className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5 mb-2 pl-1 flex items-center gap-1.5">
            <Anchor className="w-3.5 h-3.5 text-cyan-400" />
            JNPT TERMINALS & BERTHS
          </div>
          {terminals.map((t) => {
            const utilization = t.craneUtilization;
            return (
              <div
                key={t.id}
                className="glass p-3.5 rounded border border-cyan-500/10 hover:border-cyan-500/25 transition relative flex flex-col gap-2.5 bg-[#040f24]/50 shadow-[0_4px_15px_rgba(2,8,24,0.3)] hover:shadow-cyan-500/5 duration-200"
              >
                {/* Visual sci-fi corner decor */}
                <div className="corner-tl opacity-40" />
                <div className="corner-br opacity-40" />

                {/* Header */}
                <div className="flex justify-between items-start border-b border-slate-900 pb-1.5">
                  <div>
                    <h3 className="font-orbitron font-bold text-[12px] text-cyan-300">
                      {t.name}
                    </h3>
                    <span className="text-[8px] text-slate-500 uppercase tracking-tight truncate block max-w-[150px]">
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
                <div className="grid grid-cols-2 gap-y-2 text-[10px] text-slate-400">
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
                    <span className={`px-1.5 py-0.5 rounded font-bold text-[9.5px] ${
                      t.queueCount > 0 ? 'bg-amber-950/40 text-amber-400 border border-amber-500/30 animate-pulse' : 'bg-slate-900/60 text-slate-500'
                    }`}>
                      {t.queueCount} Waiting
                    </span>
                  </div>
                </div>

                {/* Crane Utilization Progress Bar */}
                <div className="space-y-1 pt-1.5 border-t border-slate-900/60">
                  <div className="flex justify-between text-[9px]">
                    <span className="text-slate-500">CRANE UTILIZATION:</span>
                    <span className="text-cyan-400 font-bold">{utilization}%</span>
                  </div>
                  <div className="progress-bar h-1">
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
      ) : (
        /* Fleet Status list & cards */
        <>
          {/* Fleet KPI Header */}
          <div className="p-4 border-b border-cyan-500/10">
            <h2 className="section-header mb-3 flex items-center gap-1.5">
              <Ship className="w-4 h-4 text-cyan-400 stroke-[2]" />
              FLEET KPIs & telemetry
            </h2>
            
            {/* KPI Grid */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="kpi-box text-center">
                <div className="text-[10px] text-slate-500 font-mono">TOTAL</div>
                <div className="text-[15px] font-bold font-orbitron text-cyan-400">{kpis.totalVessels}</div>
              </div>
              <div className="kpi-box text-center">
                <div className="text-[10px] text-slate-500 font-mono">ACTIVE</div>
                <div className="text-[15px] font-bold font-orbitron text-emerald-400">{kpis.activeVessels}</div>
              </div>
              <div className="kpi-box text-center">
                <div className="text-[10px] text-slate-500 font-mono">DOCKED</div>
                <div className="text-[15px] font-bold font-orbitron text-blue-400">{kpis.dockedVessels}</div>
              </div>
            </div>

            {/* Detailed KPI list */}
            <div className="space-y-1.5 text-[11px] font-mono">
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-cyan-400" /> Avg Speed:</span>
                <span className="text-cyan-400 font-bold">{kpis.averageSpeed} kts</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-cyan-400" /> Avg RPM:</span>
                <span className="text-cyan-400 font-bold">{kpis.averageRPM}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-cyan-400" /> Fuel Burn:</span>
                <span className="text-cyan-400 font-bold">{kpis.totalFuelConsumption} t/h</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5 text-cyan-400" /> Avg Risk Index:</span>
                <span className={`font-bold ${kpis.averageAnomalyRisk > 15 ? 'text-amber-400 animate-blink' : 'text-cyan-400'}`}>
                  {kpis.averageAnomalyRisk}%
                </span>
              </div>
            </div>
          </div>

          {/* Fleet Search & Filtering */}
          <div className="p-3 border-b border-cyan-500/10 space-y-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search Fleet (MMSI, IMO, Name)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#071530]/60 border border-cyan-500/15 rounded py-1.5 pl-8 pr-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 text-[11px] font-mono"
              />
            </div>
            
            {/* Filter Quick Tags */}
            <div className="flex flex-wrap gap-1">
              {['all', 'underway', 'entering', 'departing', 'moored', 'anchored'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-tight border transition-all cursor-pointer ${
                    statusFilter === status
                      ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                      : 'bg-transparent text-slate-500 border-slate-800 hover:text-slate-400'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Fleet Vessel List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1.5 scrollbar">
            {filteredVessels.length === 0 ? (
              <div className="text-center text-slate-600 font-mono py-8 text-[11px]">
                NO VESSELS MATCHING SEARCH
              </div>
            ) : (
              filteredVessels.map((vessel: Vessel) => {
                const isSelected = vessel.id === selectedVesselId;
                return (
                  <div
                    key={vessel.id}
                    onClick={() => handleVesselSelect(vessel.id)}
                    className={`vessel-card p-3 rounded glass glass-hover relative overflow-hidden flex flex-col gap-2 ${
                      isSelected ? 'selected border-l-cyan-400' : ''
                    }`}
                  >
                    {/* Header info */}
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-orbitron font-semibold text-[12px] text-cyan-300 flex items-center gap-1">
                          {vessel.flagEmoji} {vessel.name}
                        </h3>
                        <span className="text-[9px] text-slate-500 font-mono uppercase block font-medium">MMSI: {vessel.mmsi}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            selectVessel(vessel.id);
                            useStore.getState().setViewMode('inspector');
                          }}
                          className="text-[8px] font-orbitron font-semibold text-cyan-400 bg-cyan-950/50 border border-cyan-500/25 px-1.5 py-0.5 rounded hover:bg-cyan-400 hover:text-navy-950 transition-all cursor-pointer mt-1 block"
                        >
                          3D DIAGNOSTIC HULL
                        </button>
                      </div>
                      {getStatusBadge(vessel.status)}
                    </div>

                    {/* Telemetry info summary */}
                    <div className="grid grid-cols-3 gap-1 text-[10px] font-mono text-slate-400 border-t border-slate-900 pt-2">
                      <div>
                        <span className="block text-[8px] text-slate-600">SPEED</span>
                        <span className="text-cyan-400 font-semibold">{vessel.telemetry.speed} kts</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-slate-600">DESTINATION</span>
                        <span className="text-slate-300 font-semibold truncate block max-w-[70px]">
                          {vessel.destination}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[8px] text-slate-600">ANOMALY RISK</span>
                        <span className={`font-semibold ${getHealthColor(vessel.health.anomalyRisk)}`}>
                          {vessel.health.anomalyRisk}%
                        </span>
                      </div>
                    </div>

                    {/* Micro anomaly glow if critical */}
                    {vessel.health.anomalyRisk > 25 && (
                      <div className="absolute right-0 bottom-0 top-0 w-0.5 bg-red-500 animate-pulse" />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </aside>
  );
};
