import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Radio, CheckCircle, ShieldAlert, Flame, Clock, Search, Download, Filter } from 'lucide-react';
import type { LiveEvent } from '../../types';

export const VTSPage: React.FC = () => {
  const { events } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [vesselFilter, setVesselFilter] = useState<string>('all');

  // Get unique vessel names for the filter
  const vesselNames = Array.from(new Set(events.filter(e => e.vesselName).map(e => e.vesselName!)));

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (event.vesselName && event.vesselName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesVessel = vesselFilter === 'all' || event.vesselName === vesselFilter;
    return matchesSearch && matchesVessel;
  });

  const getEventIcon = (type: LiveEvent['type']) => {
    switch (type) {
      case 'vessel_docked':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'vessel_entered':
        return <Radio className="w-5 h-5 text-cyan-400" />;
      case 'temp_warning':
      case 'maintenance_alert':
        return <ShieldAlert className="w-5 h-5 text-amber-400" />;
      case 'cargo_ops':
        return <Flame className="w-5 h-5 text-blue-400" />;
      default:
        return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  const getEventTypeLabel = (type: LiveEvent['type']) => {
    switch (type) {
      case 'vessel_docked': return 'DOCKED';
      case 'vessel_entered': return 'CHANNEL ENTRY';
      case 'temp_warning': return 'TEMP WARNING';
      case 'maintenance_alert': return 'MAINTENANCE';
      case 'cargo_ops': return 'CARGO OPS';
      case 'eta_updated': return 'ETA UPDATE';
      case 'speed_change': return 'SPEED CHANGE';
      case 'berth_assigned': return 'BERTH ASSIGNED';
      default: return type.toUpperCase();
    }
  };

  const handleExport = () => {
    const csv = [
      'Time,Type,Vessel,Message',
      ...filteredEvents.map(e =>
        `"${e.timestamp.toLocaleString()}","${e.type}","${e.vesselName || 'SYSTEM'}","${e.message}"`
      )
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vts_operations_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Radio className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-[18px] text-cyan-400 tracking-wider">VTS OPERATIONS FEED</h1>
            <p className="text-[11px] text-slate-500 font-mono">Vessel traffic service event stream</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-3 py-1.5 rounded font-mono font-bold">
            {events.length} EVENTS LOGGED
          </span>
        </div>
      </div>

      {/* Search, Filter & Export Bar */}
      <div className="glass p-4 rounded-lg mb-6 border border-cyan-500/10">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search logs by vessel name or message..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#071530]/60 border border-cyan-500/15 rounded-lg py-2 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 text-[12px] font-mono"
            />
          </div>

          {/* Vessel Filter Dropdown */}
          <div className="relative flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={vesselFilter}
              onChange={(e) => setVesselFilter(e.target.value)}
              className="bg-[#071530]/60 border border-cyan-500/15 rounded-lg py-2 px-3 text-slate-200 text-[11px] font-mono focus:outline-none focus:border-cyan-400/50 cursor-pointer appearance-none pr-8"
            >
              <option value="all">ALL VESSELS</option>
              {vesselNames.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-cyan-500/25 bg-cyan-950/30 text-cyan-400 text-[11px] font-mono hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            EXPORT CSV
          </button>
        </div>
      </div>

      {/* Event Cards */}
      {filteredEvents.length === 0 ? (
        <div className="text-center text-slate-600 font-mono py-16 text-[13px]">
          NO VTS EVENTS MATCHING CRITERIA
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="glass p-4 rounded-lg border border-cyan-500/8 hover:border-cyan-500/20 transition-all font-mono flex items-start gap-4"
            >
              {/* Event Icon */}
              <div className="flex-shrink-0 p-2 rounded-lg bg-[#071530]/60">
                {getEventIcon(event.type)}
              </div>

              {/* Event Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2 py-0.5 rounded uppercase">
                    {getEventTypeLabel(event.type)}
                  </span>
                  {event.vesselName && (
                    <span className="text-[10px] text-slate-300 font-semibold">
                      {event.vesselName}
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-slate-300 leading-relaxed">
                  {event.message}
                </p>
              </div>

              {/* Timestamp */}
              <div className="flex-shrink-0 text-right">
                <div className="text-[10px] text-slate-500">{event.timestamp.toLocaleTimeString()}</div>
                <div className="text-[9px] text-slate-600">{event.timestamp.toLocaleDateString()}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
