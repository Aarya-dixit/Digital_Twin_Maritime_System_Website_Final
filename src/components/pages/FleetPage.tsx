import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Ship, Search, ShieldAlert, Zap, Compass, Flame, Anchor } from 'lucide-react';
import type { VesselStatus, Vessel } from '../../types';

export const FleetPage: React.FC = () => {
  const { vessels, terminals, selectedVesselId, selectVessel, getFleetKPIs } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const kpis = getFleetKPIs();

  const handleVesselSelect = (id: string) => {
    selectVessel(id);
  };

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
    <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Ship className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-[18px] text-cyan-400 tracking-wider">FLEET MONITOR</h1>
            <p className="text-[11px] text-slate-500 font-mono">Real-time vessel tracking & fleet telemetry</p>
          </div>
        </div>
      </div>

      {/* Fleet KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-3 mb-6">
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">TOTAL FLEET</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{kpis.totalVessels}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">ACTIVE</div>
          <div className="text-[20px] font-bold font-orbitron text-emerald-400">{kpis.activeVessels}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">DOCKED</div>
          <div className="text-[20px] font-bold font-orbitron text-blue-400">{kpis.dockedVessels}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">AVG SPEED</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{kpis.averageSpeed}<span className="text-[10px] text-slate-500 ml-1">kts</span></div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">AVG RPM</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{kpis.averageRPM}</div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">FUEL BURN</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{kpis.totalFuelConsumption}<span className="text-[10px] text-slate-500 ml-1">t/h</span></div>
        </div>
        <div className="kpi-box text-center">
          <div className="text-[10px] text-slate-500 font-mono">ANOMALY RISK</div>
          <div className={`text-[20px] font-bold font-orbitron ${kpis.averageAnomalyRisk > 15 ? 'text-amber-400 animate-blink' : 'text-cyan-400'}`}>
            {kpis.averageAnomalyRisk}%
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="glass p-4 rounded-lg mb-6 border border-cyan-500/10">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search Fleet (MMSI, IMO, Name)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#071530]/60 border border-cyan-500/15 rounded-lg py-2 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 text-[12px] font-mono"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'underway', 'entering', 'departing', 'moored', 'anchored'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-tight border transition-all cursor-pointer ${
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
      </div>

      {/* Vessel Cards Grid */}
      {filteredVessels.length === 0 ? (
        <div className="text-center text-slate-600 font-mono py-16 text-[13px]">
          NO VESSELS MATCHING SEARCH CRITERIA
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredVessels.map((vessel: Vessel) => {
            const isSelected = vessel.id === selectedVesselId;
            return (
              <div
                key={vessel.id}
                onClick={() => handleVesselSelect(vessel.id)}
                className={`vessel-card p-4 rounded-lg glass glass-hover relative overflow-hidden flex flex-col gap-3 cursor-pointer ${
                  isSelected ? 'selected border-l-cyan-400' : ''
                }`}
              >
                {/* Header info */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-orbitron font-semibold text-[13px] text-cyan-300 flex items-center gap-1.5">
                      {vessel.flagEmoji} {vessel.name}
                    </h3>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block font-medium">MMSI: {vessel.mmsi}</span>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block font-medium">IMO: {vessel.imoNumber}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        selectVessel(vessel.id);
                        useStore.getState().setViewMode('inspector');
                        useStore.getState().setActivePage('home');
                      }}
                      className="text-[9px] font-orbitron font-semibold text-cyan-400 bg-cyan-950/50 border border-cyan-500/25 px-2 py-1 rounded hover:bg-cyan-400 hover:text-navy-950 transition-all cursor-pointer mt-1.5 block"
                    >
                      3D DIAGNOSTIC HULL
                    </button>
                  </div>
                  {getStatusBadge(vessel.status)}
                </div>

                {/* Telemetry Grid */}
                <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-400 border-t border-slate-900 pt-3">
                  <div>
                    <span className="block text-[8px] text-slate-600">SPEED</span>
                    <span className="text-cyan-400 font-semibold">{vessel.telemetry.speed} kts</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-slate-600">HEADING</span>
                    <span className="text-slate-300 font-semibold">{vessel.telemetry.heading}°</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] text-slate-600">ANOMALY RISK</span>
                    <span className={`font-semibold ${getHealthColor(vessel.health.anomalyRisk)}`}>
                      {vessel.health.anomalyRisk}%
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400 border-t border-slate-900 pt-2">
                  <div>
                    <span className="block text-[8px] text-slate-600">DESTINATION</span>
                    <span className="text-slate-300 font-semibold truncate block">{vessel.destination}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] text-slate-600">TYPE</span>
                    <span className="text-slate-300 font-semibold uppercase">{vessel.vesselType}</span>
                  </div>
                </div>

                {/* Critical risk indicator */}
                {vessel.health.anomalyRisk > 25 && (
                  <div className="absolute right-0 bottom-0 top-0 w-1 bg-red-500 animate-pulse rounded-r" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
