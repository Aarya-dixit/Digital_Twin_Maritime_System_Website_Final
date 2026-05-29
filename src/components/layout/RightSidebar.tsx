import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Bell, Flame, ShieldAlert, CheckCircle, Radio, Clock, ShieldCheck } from 'lucide-react';
import type { AlertSeverity, LiveEvent } from '../../types';

export const RightSidebar: React.FC = () => {
  const { alerts, events, acknowledgeAlert, selectVessel } = useStore();
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  // Filter alerts by severity
  const filteredAlerts = alerts.filter((alert) => {
    if (filterSeverity === 'all') return true;
    return alert.severity === filterSeverity;
  });

  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case 'critical':
        return <span className="badge badge-red font-mono">Critical</span>;
      case 'high':
        return <span className="badge badge-amber font-mono">High</span>;
      case 'medium':
        return <span className="badge badge-cyan font-mono">Medium</span>;
      case 'low':
        return <span className="badge badge-green font-mono">Low</span>;
      default:
        return null;
    }
  };

  const getEventIcon = (type: LiveEvent['type']) => {
    switch (type) {
      case 'vessel_docked':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
      case 'vessel_entered':
        return <Radio className="w-3.5 h-3.5 text-cyan-400" />;
      case 'temp_warning':
      case 'maintenance_alert':
        return <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />;
      case 'cargo_ops':
        return <Flame className="w-3.5 h-3.5 text-blue-400" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <aside className="w-80 border-l border-[rgba(34,211,238,0.15)] bg-[#040f24]/85 backdrop-blur-md flex flex-col h-full z-10 select-none overflow-hidden">
      {/* Alert Center section */}
      <div className="p-4 border-b border-cyan-500/10 flex flex-col h-[50%] overflow-hidden">
        <div className="flex justify-between items-center mb-3">
          <h2 className="section-header flex items-center gap-1.5">
            <Bell className="w-4 h-4 text-cyan-400 stroke-[2] animate-pulse" />
            ALERT & ANOMALY CENTER
          </h2>
          <span className="text-[9px] bg-red-950 text-red-400 border border-red-800/60 px-1.5 py-0.5 rounded font-mono font-bold animate-blink">
            {alerts.filter(a => !a.acknowledged).length} ACTIVE
          </span>
        </div>

        {/* Severity Filter Quick Tags */}
        <div className="flex gap-1 mb-3">
          {['all', 'critical', 'high', 'medium', 'low'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-tight border transition-all ${
                filterSeverity === sev
                  ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                  : 'bg-transparent text-slate-500 border-slate-800 hover:text-slate-400'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar">
          {filteredAlerts.length === 0 ? (
            <div className="text-center text-slate-600 font-mono py-8 text-[11px] flex flex-col items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-slate-700" />
              NO ACTIVE ALERTS REPORTED
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                onClick={() => alert.vesselId && selectVessel(alert.vesselId)}
                className={`alert-${alert.severity} p-2.5 rounded border border-cyan-500/5 relative flex flex-col gap-1.5 transition-all cursor-pointer hover:border-cyan-400/30 hover:bg-[#071530]/20 ${
                  alert.acknowledged ? 'opacity-40' : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-200 text-[11px] font-orbitron truncate max-w-[140px]">
                    {alert.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {getSeverityBadge(alert.severity)}
                    {!alert.acknowledged && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="text-[9px] font-mono text-cyan-400 border border-cyan-500/30 bg-cyan-950/40 px-1 py-0.5 rounded hover:bg-cyan-400 hover:text-navy-950 transition-colors cursor-pointer"
                      >
                        ACK
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 font-mono tracking-tight leading-relaxed">
                  {alert.message}
                </p>
                <span className="text-[8px] text-slate-500 font-mono text-right mt-1">
                  {alert.timestamp.toLocaleTimeString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Live Event Stream section */}
      <div className="p-4 flex flex-col h-[50%] overflow-hidden border-t border-cyan-500/10">
        <h2 className="section-header mb-3 flex items-center gap-1.5">
          <Radio className="w-4 h-4 text-cyan-400 stroke-[2] animate-pulse" />
          VTS OPERATIONS FEED
        </h2>

        {/* Event List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar">
          {events.length === 0 ? (
            <div className="text-center text-slate-600 font-mono py-8 text-[11px]">
              NO VTS EVENTS LOGGED
            </div>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                className="flex gap-2 p-2 rounded bg-[#071530]/40 border border-cyan-500/5 hover:border-cyan-500/10 transition-all font-mono"
              >
                <div className="flex-shrink-0 mt-0.5">{getEventIcon(event.type)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10.5px] text-slate-300 leading-snug">
                    {event.message}
                  </p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-[8px] text-cyan-500">
                      {event.vesselName || 'SYSTEM'}
                    </span>
                    <span className="text-[8px] text-slate-500">
                      {event.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
};
