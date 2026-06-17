import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Bell, ShieldCheck, ShieldAlert } from 'lucide-react';
import type { AlertSeverity } from '../../types';

export const AlertsPage: React.FC = () => {
  const { alerts, acknowledgeAlert, selectVessel, setActivePage } = useStore();
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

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

  const getSeverityBorderClass = (severity: AlertSeverity) => {
    switch (severity) {
      case 'critical': return 'border-l-red-500 bg-red-950/10';
      case 'high': return 'border-l-amber-500 bg-amber-950/10';
      case 'medium': return 'border-l-cyan-500 bg-cyan-950/10';
      case 'low': return 'border-l-emerald-500 bg-emerald-950/10';
      default: return 'border-l-slate-500';
    }
  };

  const criticalCount = alerts.filter(a => a.severity === 'critical' && !a.acknowledged).length;
  const highCount = alerts.filter(a => (a.severity === 'high' || a.severity === 'warning') && !a.acknowledged).length;
  const mediumCount = alerts.filter(a => a.severity === 'medium' && !a.acknowledged).length;
  const lowCount = alerts.filter(a => a.severity === 'low' && !a.acknowledged).length;

  return (
    <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20">
            <Bell className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-[18px] text-cyan-400 tracking-wider">ALERTS & ANOMALY CENTER</h1>
            <p className="text-[11px] text-slate-500 font-mono">System alerts, warnings & anomaly detection</p>
          </div>
        </div>
        <span className="text-[11px] bg-red-950 text-red-400 border border-red-800/60 px-3 py-1.5 rounded font-mono font-bold animate-blink">
          {alerts.filter(a => !a.acknowledged).length} ACTIVE ALERTS
        </span>
      </div>

      {/* Alert Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="kpi-box text-center border-l-2 border-l-red-500">
          <div className="text-[10px] text-slate-500 font-mono">CRITICAL</div>
          <div className="text-[20px] font-bold font-orbitron text-red-400">{criticalCount}</div>
        </div>
        <div className="kpi-box text-center border-l-2 border-l-amber-500">
          <div className="text-[10px] text-slate-500 font-mono">HIGH</div>
          <div className="text-[20px] font-bold font-orbitron text-amber-400">{highCount}</div>
        </div>
        <div className="kpi-box text-center border-l-2 border-l-cyan-500">
          <div className="text-[10px] text-slate-500 font-mono">MEDIUM</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{mediumCount}</div>
        </div>
        <div className="kpi-box text-center border-l-2 border-l-emerald-500">
          <div className="text-[10px] text-slate-500 font-mono">LOW</div>
          <div className="text-[20px] font-bold font-orbitron text-emerald-400">{lowCount}</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass p-4 rounded-lg mb-6 border border-cyan-500/10">
        <div className="flex flex-wrap gap-2">
          {['all', 'critical', 'high', 'medium', 'low'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-4 py-2 rounded-lg text-[11px] font-mono uppercase tracking-tight border transition-all cursor-pointer ${
                filterSeverity === sev
                  ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                  : 'bg-transparent text-slate-500 border-slate-800 hover:text-slate-400'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Alert Cards */}
      {filteredAlerts.length === 0 ? (
        <div className="text-center text-slate-600 font-mono py-16 text-[13px] flex flex-col items-center gap-3">
          <ShieldCheck className="w-10 h-10 text-slate-700" />
          NO ACTIVE ALERTS REPORTED
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`glass p-5 rounded-lg border border-l-4 ${getSeverityBorderClass(alert.severity)} relative flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:border-cyan-400/30 ${
                alert.acknowledged ? 'opacity-40' : ''
              }`}
            >
              {/* Alert Icon */}
              <div className="flex-shrink-0">
                <ShieldAlert className={`w-6 h-6 ${
                  alert.severity === 'critical' ? 'text-red-400' :
                  alert.severity === 'high' || alert.severity === 'warning' ? 'text-amber-400' :
                  alert.severity === 'medium' ? 'text-cyan-400' : 'text-emerald-400'
                }`} />
              </div>

              {/* Alert Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-slate-200 text-[13px] font-orbitron truncate">
                    {alert.title}
                  </span>
                  {getSeverityBadge(alert.severity)}
                </div>
                <p className="text-[11px] text-slate-400 font-mono tracking-tight leading-relaxed">
                  {alert.message}
                </p>
                <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-500 font-mono">
                  <span>{alert.timestamp.toLocaleTimeString()} • {alert.timestamp.toLocaleDateString()}</span>
                  {alert.vesselName && (
                    <span className="text-cyan-400">VESSEL: {alert.vesselName}</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {alert.vesselId && (
                  <button
                    onClick={() => {
                      selectVessel(alert.vesselId!);
                      setActivePage('home');
                    }}
                    className="text-[10px] font-mono text-cyan-400 border border-cyan-500/30 bg-cyan-950/40 px-3 py-1.5 rounded-lg hover:bg-cyan-400 hover:text-navy-950 transition-colors cursor-pointer"
                  >
                    LOCATE
                  </button>
                )}
                {!alert.acknowledged && (
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="text-[10px] font-mono text-emerald-400 border border-emerald-500/30 bg-emerald-950/40 px-3 py-1.5 rounded-lg hover:bg-emerald-400 hover:text-navy-950 transition-colors cursor-pointer"
                  >
                    ACKNOWLEDGE
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
