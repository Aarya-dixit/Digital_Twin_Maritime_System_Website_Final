import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { X, ShieldAlert, Cpu, Route, Ship, Container, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from 'recharts';

export const VesselDrawer: React.FC = () => {
  const {
    vessels,
    drawerVesselId,
    drawerTab,
    selectVessel,
    openDrawer,
    setDrawerTab,
  } = useStore();

  // Find the selected vessel
  const vessel = useMemo(() => {
    return vessels.find((v) => v.id === drawerVesselId) || null;
  }, [vessels, drawerVesselId]);

  // Generate mock historical telemetry points for Recharts based on current values
  const telemetryHistory = useMemo(() => {
    if (!vessel) return [];
    const data = [];
    const baseRPM = vessel.telemetry.rpm;
    const baseSpeed = vessel.telemetry.speed;
    const baseTemp = vessel.telemetry.engineTemp;
    const baseFuel = vessel.telemetry.fuelConsumption;
    const seed = vessel.id.charCodeAt(0) + (vessel.id.charCodeAt(vessel.id.length - 1) || 0);

    for (let i = 10; i >= 0; i--) {
      // Deterministic sine wave for fluctuations (pure & robust)
      const phase = (i * 0.5) + (seed * 0.1);
      const fluctuation = Math.sin(phase);
      data.push({
        time: `${i}s ago`,
        rpm: baseRPM > 0 ? Math.round(baseRPM + fluctuation * 5) : 0,
        speed: baseSpeed > 0 ? parseFloat((baseSpeed + fluctuation * 0.3).toFixed(1)) : 0,
        temp: Math.round(baseTemp + fluctuation * 1.5),
        fuel: parseFloat((baseFuel + fluctuation * 0.08).toFixed(2)),
      });
    }
    return data;
  }, [vessel]);

  if (!vessel) return null;

  const handleClose = () => {
    openDrawer(null);
    selectVessel(null);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Ship },
    { id: 'telemetry', label: 'Telemetry', icon: Cpu },
    { id: 'route', label: 'Route', icon: Route },
    { id: 'health', label: 'Health', icon: ShieldAlert },
    { id: 'cargo', label: 'Cargo', icon: Container },
  ];

  return (
    <div className="absolute right-0 top-0 bottom-0 w-96 border-l border-[rgba(34,211,238,0.2)] bg-[#040f24]/95 backdrop-blur-lg z-30 flex flex-col shadow-[0_0_40px_rgba(2,8,24,0.8)] animate-slide-right select-none">
      {/* Header */}
      <div className="p-4 border-b border-cyan-500/10 flex justify-between items-center relative">
        <div className="corner-tl"></div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[14px] font-orbitron font-bold text-cyan-300">
              {vessel.flagEmoji} {vessel.name}
            </span>
          </div>
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
            {vessel.imoNumber} • MMSI {vessel.mmsi}
          </span>
        </div>
        <button
          onClick={handleClose}
          className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-cyan-400 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-cyan-500/10 p-2 overflow-x-auto gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = drawerTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setDrawerTab(tab.id)}
              className={`tab-btn flex items-center gap-1 flex-1 justify-center py-1.5 px-2 text-[10px] ${
                isActive ? 'active' : ''
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Drawer content area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar">
        {drawerTab === 'overview' && (
          <div className="space-y-4 animate-fade-in font-mono text-[11px]">
            {/* Vessel Image Placeholder with modern radar visual */}
            <div className="relative h-32 rounded bg-gradient-to-b from-[#071530] to-navy-950 border border-cyan-500/10 flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.1),transparent)]" />
              <Ship className="w-12 h-12 text-cyan-400/30 animate-pulse mb-1.5" />
              <div className="text-[9px] text-cyan-400 font-orbitron tracking-widest uppercase">RADAR SIGNATURE ACTIVE</div>
              <div className="text-[8px] text-slate-500">BEAM: {vessel.beam}m • LENGTH: {vessel.length}m</div>
            </div>

            {/* Specifications Card */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-2">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5 mb-2">VESSEL SPECIFICATIONS</h3>
              <div className="grid grid-cols-2 gap-y-2 text-slate-400">
                <div>Operator:</div>
                <div className="text-right text-slate-200 truncate">{vessel.shipOperator}</div>
                <div>Year Built:</div>
                <div className="text-right text-slate-200">{vessel.yearBuilt}</div>
                <div>Flag / Call Sign:</div>
                <div className="text-right text-slate-200">{vessel.flag} / {vessel.callSign}</div>
                <div>Gross Tonnage:</div>
                <div className="text-right text-slate-200">{vessel.grossTonnage.toLocaleString()} GT</div>
                <div>Deadweight:</div>
                <div className="text-right text-slate-200">{vessel.deadweightTonnage.toLocaleString()} DWT</div>
              </div>
            </div>

            {/* Voyage Details */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-2">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5 mb-2">CURRENT VOYAGE</h3>
              <div className="grid grid-cols-2 gap-y-2 text-slate-400">
                <div>Origin Port:</div>
                <div className="text-right text-slate-200">{vessel.origin}</div>
                <div>Destination Terminal:</div>
                <div className="text-right text-cyan-400 font-semibold">{vessel.destination}</div>
                <div>ETA Calculation:</div>
                <div className="text-right text-emerald-400 font-bold">{new Date(vessel.eta).toLocaleString()}</div>
                <div>Voyage Status:</div>
                <div className="text-right">
                  <span className="badge badge-cyan font-bold uppercase">{vessel.status}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {drawerTab === 'telemetry' && (
          <div className="space-y-4 animate-fade-in font-mono text-[11px]">
            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="kpi-box flex flex-col gap-0.5">
                <span className="text-[8px] text-slate-500">SPEED (SOG)</span>
                <span className="text-[14px] font-bold text-cyan-400">{vessel.telemetry.speed} kts</span>
              </div>
              <div className="kpi-box flex flex-col gap-0.5">
                <span className="text-[8px] text-slate-500">HEADING (COG)</span>
                <span className="text-[14px] font-bold text-cyan-400">{vessel.telemetry.heading}°</span>
              </div>
              <div className="kpi-box flex flex-col gap-0.5">
                <span className="text-[8px] text-slate-500">ENGINE POWER</span>
                <span className="text-[14px] font-bold text-cyan-400">{vessel.telemetry.rpm} RPM</span>
              </div>
              <div className="kpi-box flex flex-col gap-0.5">
                <span className="text-[8px] text-slate-500">FUEL CONSUMPTION</span>
                <span className="text-[14px] font-bold text-amber-400">{vessel.telemetry.fuelConsumption} t/h</span>
              </div>
            </div>

            {/* Live charts */}
            <div className="space-y-4">
              {/* RPM Chart */}
              <div className="chart-container p-2.5 rounded border border-cyan-500/10">
                <h4 className="section-header text-[8px] mb-2">ENGINE SPEED (RPM)</h4>
                <div className="h-24 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={telemetryHistory}>
                      <defs>
                        <linearGradient id="rpmGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" hide />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Area type="monotone" dataKey="rpm" stroke="#22d3ee" strokeWidth={1.5} fillOpacity={1} fill="url(#rpmGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Speed Chart */}
              <div className="chart-container p-2.5 rounded border border-cyan-500/10">
                <h4 className="section-header text-[8px] mb-2">VELOCITY (KNOTS)</h4>
                <div className="h-24 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={telemetryHistory}>
                      <defs>
                        <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" hide />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Area type="monotone" dataKey="speed" stroke="#2dd4bf" strokeWidth={1.5} fillOpacity={1} fill="url(#speedGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Engine Temp Chart */}
              <div className="chart-container p-2.5 rounded border border-cyan-500/10">
                <h4 className="section-header text-[8px] mb-2">ENGINE TEMPERATURE (°C)</h4>
                <div className="h-24 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={telemetryHistory}>
                      <defs>
                        <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f87171" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" hide />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Area type="monotone" dataKey="temp" stroke="#f87171" strokeWidth={1.5} fillOpacity={1} fill="url(#tempGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Fuel consumption Chart */}
              <div className="chart-container p-2.5 rounded border border-cyan-500/10">
                <h4 className="section-header text-[8px] mb-2">FUEL CONSUMPTION RATE (T/H)</h4>
                <div className="h-24 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={telemetryHistory}>
                      <defs>
                        <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" hide />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Area type="monotone" dataKey="fuel" stroke="#fbbf24" strokeWidth={1.5} fillOpacity={1} fill="url(#fuelGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {drawerTab === 'route' && (
          <div className="space-y-4 animate-fade-in font-mono text-[11px]">
            {/* Position & ETA */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-2">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5 mb-2">WAYPOINT TRACKING</h3>
              <div className="grid grid-cols-2 gap-y-2 text-slate-400">
                <div>Current Coordinate:</div>
                <div className="text-right text-slate-200">
                  {vessel.position.lat.toFixed(4)}°N, {vessel.position.lng.toFixed(4)}°E
                </div>
                <div>Pilot Required:</div>
                <div className="text-right text-emerald-400">YES (ACTIVE)</div>
              </div>
            </div>

            {/* Waypoints timeline */}
            <div className="space-y-2.5">
              <h4 className="section-header text-[8px] pl-1">NAVIGATION TIMELINE</h4>
              <div className="relative border-l border-cyan-500/20 ml-2.5 pl-4 space-y-4">
                {vessel.route.map((wp, idx) => {
                  const isLast = idx === vessel.route.length - 1;
                  return (
                    <div key={idx} className="relative">
                      {/* Waypoint Bullet */}
                      <span className={`absolute -left-[21px] top-0.5 w-2.5 h-2.5 rounded-full border border-navy-950 ${
                        isLast ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                      }`} />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-slate-200 text-[11px]">{wp.name}</span>
                        <span className="text-[9px] text-slate-500">
                          {wp.lat.toFixed(4)}°N, {wp.lng.toFixed(4)}°E
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {drawerTab === 'health' && (
          <div className="space-y-4 animate-fade-in font-mono text-[11px]">
            {/* Condition Gauges */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-3">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5">STRUCTURAL INTEGRITY</h3>
              
              {/* Hull condition */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Hull Condition:</span>
                  <span className="text-cyan-400 font-bold">{vessel.health.hullCondition}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${vessel.health.hullCondition < 80 ? 'danger' : ''}`}
                    style={{ width: `${vessel.health.hullCondition}%` }}
                  />
                </div>
              </div>

              {/* Engine condition */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Engine Condition:</span>
                  <span className="text-cyan-400 font-bold">{vessel.health.engineCondition}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${vessel.health.engineCondition < 80 ? 'danger' : ''}`}
                    style={{ width: `${vessel.health.engineCondition}%` }}
                  />
                </div>
              </div>

              {/* Anomaly risk */}
              <div className="space-y-1 pt-1.5 border-t border-cyan-500/5">
                <div className="flex justify-between text-slate-400">
                  <span>Anomaly Risk Index:</span>
                  <span className={`font-bold ${vessel.health.anomalyRisk > 20 ? 'text-red-400 animate-blink' : 'text-cyan-400'}`}>
                    {vessel.health.anomalyRisk}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${vessel.health.anomalyRisk > 20 ? 'danger' : ''}`}
                    style={{ width: `${vessel.health.anomalyRisk}%` }}
                  />
                </div>
              </div>

              {/* Risk Score */}
              <div className="space-y-1 pt-1.5 border-t border-cyan-500/5">
                <div className="flex justify-between text-slate-400">
                  <span>General Risk Score:</span>
                  <span className={`font-bold ${vessel.health.riskScore > 20 ? 'text-red-400 animate-pulse' : 'text-cyan-400'}`}>
                    {vessel.health.riskScore}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-bar-fill ${vessel.health.riskScore > 20 ? 'danger' : ''}`}
                    style={{ width: `${vessel.health.riskScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Maintenance card */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-2">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5 mb-2">MAINTENANCE INSIGHTS</h3>
              <div className="text-slate-400 leading-relaxed mb-2.5">
                Next scheduled drydock maintenance in <span className="text-cyan-300 font-bold">{vessel.health.nextMaintenanceDays} days</span>.
              </div>
              
              <div className="space-y-1.5">
                {vessel.health.maintenanceRecommendations.map((rec, i) => (
                  <div key={i} className="flex gap-1.5 items-start text-amber-400 bg-amber-950/20 border border-amber-950/40 p-2 rounded text-[10px]">
                    <AlertTriangle className="w-3.5 h-3.5 mt-0.5 text-amber-400 flex-shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {drawerTab === 'cargo' && (
          <div className="space-y-4 animate-fade-in font-mono text-[11px]">
            {/* Cargo Utilization Gauge */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-3.5">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5">CARGO UTILIZATION</h3>
              
              <div className="flex justify-between text-[13px] font-orbitron font-bold">
                <span className="text-slate-300">UTILIZATION:</span>
                <span className="text-cyan-400">{vessel.cargo.utilization}%</span>
              </div>

              <div className="progress-bar h-2">
                <div
                  className="progress-bar-fill h-full"
                  style={{ width: `${vessel.cargo.utilization}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-y-2 pt-2 border-t border-cyan-500/5 text-slate-400">
                <div>Total Capacity:</div>
                <div className="text-right text-slate-200 font-semibold">{vessel.cargo.teuCapacity.toLocaleString()} TEU</div>
                <div>Current Loaded:</div>
                <div className="text-right text-slate-200 font-semibold">{vessel.cargo.currentTEU.toLocaleString()} TEU</div>
                <div>Cargo Profile:</div>
                <div className="text-right text-slate-200 truncate">{vessel.cargo.cargoType}</div>
              </div>
            </div>

            {/* Terminal Logistics */}
            <div className="glass p-3.5 rounded border border-cyan-500/10 space-y-2">
              <h3 className="section-header text-[9px] border-b border-cyan-500/10 pb-1.5 mb-2">TERMINAL LOGISTICS</h3>
              <div className="grid grid-cols-2 gap-y-2 text-slate-400">
                <div>Assigned Terminal:</div>
                <div className="text-right text-cyan-400 font-bold">{vessel.cargo.terminalAssignment}</div>
                <div>Logistics Status:</div>
                <div className="text-right text-slate-200 font-bold uppercase">{vessel.cargo.loadingStatus}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
