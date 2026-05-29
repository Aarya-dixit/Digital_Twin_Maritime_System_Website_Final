import React, { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { BarChart3, ChevronUp, ChevronDown, Activity, Sparkles, Server, Compass, Gauge, Clock } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import { AIInsightsPanel } from '../ai/AIInsightsPanel';
import { SimulationControls } from '../controls/SimulationControls';

export const BottomPanel: React.FC = () => {
  const { vessels, terminals } = useStore();
  const [isOpen, setIsOpen] = useState(true);
  const [activeChartTab, setActiveChartTab] = useState<'operations' | 'efficiency' | 'logistics'>('operations');

  // 1. Terminal Occupancy Data (Terminal Occupancy Chart)
  const terminalData = useMemo(() => {
    return terminals.map((t) => ({
      name: t.name,
      Occupied: t.occupiedBerths,
      Total: t.berths,
    }));
  }, [terminals]);

  // 2. Fleet Health Score (Individual Vessel Health)
  const healthData = useMemo(() => {
    return vessels.map((v) => ({
      name: v.name.split(' ')[0], // first word only for space
      'Hull Condition': v.health.hullCondition,
      'Engine Health': v.health.engineCondition,
      'Risk Score': v.health.riskScore,
    }));
  }, [vessels]);

  // 3. Simulated Vessel Traffic Trend (over last 7 days) (Vessel Traffic Trend Chart)
  const trafficTrendData = [
    { day: 'Mon', Inbound: 14, Outbound: 10 },
    { day: 'Tue', Inbound: 18, Outbound: 12 },
    { day: 'Wed', Inbound: 15, Outbound: 16 },
    { day: 'Thu', Inbound: 22, Outbound: 14 },
    { day: 'Fri', Inbound: 25, Outbound: 19 },
    { day: 'Sat', Inbound: 19, Outbound: 22 },
    { day: 'Sun', Inbound: 12, Outbound: 15 },
  ];

  // 4. Port Utilization Data (Anchorage vs Berths) (Port Utilization Chart)
  const portUtilizationData = [
    { hour: '00:00', Anchorage: 45, Berths: 60 },
    { hour: '04:00', Anchorage: 50, Berths: 55 },
    { hour: '08:00', Anchorage: 65, Berths: 70 },
    { hour: '12:00', Anchorage: 80, Berths: 85 },
    { hour: '16:00', Anchorage: 75, Berths: 80 },
    { hour: '20:00', Anchorage: 55, Berths: 65 },
  ];

  // 5. Fleet Fuel Consumption Trend (Fuel Consumption Chart)
  const fuelConsumptionData = useMemo(() => {
    // Generate some deterministic fluctuations based on vessel status
    return [
      { day: 'Mon', Container: 98, Bulk: 35, Tug: 8 },
      { day: 'Tue', Container: 105, Bulk: 38, Tug: 9 },
      { day: 'Wed', Container: 115, Bulk: 42, Tug: 10 },
      { day: 'Thu', Container: 95, Bulk: 32, Tug: 7 },
      { day: 'Fri', Container: 125, Bulk: 48, Tug: 11 },
      { day: 'Sat', Container: 120, Bulk: 45, Tug: 10 },
      { day: 'Sun', Container: 88, Bulk: 30, Tug: 6 },
    ];
  }, []);

  // 6. Vessel Turnaround Time per Terminal (Turnaround Time Chart)
  const turnaroundData = [
    { terminal: 'BMCT', 'Average Hours': 22.4, Target: 24.0 },
    { terminal: 'GTI', 'Average Hours': 18.2, Target: 20.0 },
    { terminal: 'NSFT', 'Average Hours': 28.5, Target: 24.0 },
    { terminal: 'NSICT', 'Average Hours': 19.8, Target: 20.0 },
  ];

  return (
    <div className="border-t border-[rgba(34,211,238,0.15)] bg-[#040f24]/90 backdrop-blur-md z-20 flex flex-col relative select-none w-full">
      {/* Panel Toggle & Controls Bar */}
      <div className="h-10 px-6 flex justify-between items-center border-b border-cyan-500/5 bg-[#020818]/60">
        <div className="flex items-center gap-6">
          {/* Collapse/Expand Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1.5 font-orbitron font-semibold text-[10px] text-cyan-400 hover:text-cyan-300 cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            <span>ANALYTICS & DIGITAL TWIN HUB</span>
            {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
          
          <div className="h-4 w-px bg-slate-800" />
          
          {/* AI Insights trigger status */}
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>AI COGNITIVE LAYER ACTIVE</span>
          </div>

          <div className="h-4 w-px bg-slate-800" />

          {/* Sci-Fi Tab Switcher for Charts */}
          {isOpen && (
            <div className="flex gap-1 border border-cyan-500/10 bg-[#071530]/40 p-1 rounded font-mono text-[9px]">
              {[
                { id: 'operations', label: 'Operations' },
                { id: 'efficiency', label: 'Efficiency' },
                { id: 'logistics', label: 'Logistics' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveChartTab(tab.id as 'operations' | 'efficiency' | 'logistics')}
                  className={`px-2.5 py-0.5 rounded uppercase tracking-tight transition cursor-pointer ${
                    activeChartTab === tab.id
                      ? 'bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30'
                      : 'text-slate-500 hover:text-slate-400 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: Timeline & Playback simulation controls */}
        <SimulationControls />

        {/* Right side stats summary */}
        <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-cyan-400" />
            <span>EDGE FEEDS: <span className="text-cyan-400 font-bold">148 ACTIVE</span></span>
          </div>
        </div>
      </div>

      {/* Main Charts & AI panels (Expanded state) */}
      {isOpen && (
        <div className="h-60 grid grid-cols-4 gap-4 p-4 overflow-hidden bg-[#040f24]/40 font-mono">
          
          {/* Tab 1: Operations charts */}
          {activeChartTab === 'operations' && (
            <>
              {/* Chart 1: Vessel Traffic Trends */}
              <div className="chart-container p-3 flex flex-col h-full min-w-0">
                <h3 className="section-header text-[8px] mb-2 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  VESSEL TRAFFIC TREND (IN/OUT)
                </h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trafficTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip contentStyle={{ backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' }} />
                      <Legend verticalAlign="top" height={20} iconSize={8} />
                      <Line type="monotone" dataKey="Inbound" stroke="#22d3ee" strokeWidth={1.5} dot={{ r: 2 }} />
                      <Line type="monotone" dataKey="Outbound" stroke="#2dd4bf" strokeWidth={1.5} dot={{ r: 2 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Port Utilization Chart */}
              <div className="chart-container p-3 flex flex-col h-full min-w-0">
                <h3 className="section-header text-[8px] mb-2 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  PORT CAPACITY UTILIZATION RATE
                </h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={portUtilizationData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <defs>
                        <linearGradient id="anchorGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="berthGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="hour" />
                      <YAxis unit="%" />
                      <Tooltip contentStyle={{ backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' }} />
                      <Legend verticalAlign="top" height={20} iconSize={8} />
                      <Area type="monotone" dataKey="Anchorage" stroke="#22d3ee" fillOpacity={1} fill="url(#anchorGrad)" strokeWidth={1.5} />
                      <Area type="monotone" dataKey="Berths" stroke="#2dd4bf" fillOpacity={1} fill="url(#berthGrad)" strokeWidth={1.5} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {/* Tab 2: Efficiency charts */}
          {activeChartTab === 'efficiency' && (
            <>
              {/* Chart 3: Fuel Consumption Chart */}
              <div className="chart-container p-3 flex flex-col h-full min-w-0">
                <h3 className="section-header text-[8px] mb-2 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  CUMULATIVE FUEL BURN (TONS/DAY)
                </h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={fuelConsumptionData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <defs>
                        <linearGradient id="containerFuelGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip contentStyle={{ backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' }} />
                      <Legend verticalAlign="top" height={20} iconSize={8} />
                      <Area type="monotone" dataKey="Container" stroke="#22d3ee" fill="url(#containerFuelGrad)" strokeWidth={1.5} />
                      <Area type="monotone" dataKey="Bulk" stroke="#fbbf24" fill="transparent" strokeWidth={1.5} strokeDasharray="3 3" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 4: Vessel Turnaround Time Chart */}
              <div className="chart-container p-3 flex flex-col h-full min-w-0">
                <h3 className="section-header text-[8px] mb-2 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  VESSEL TURNAROUND TIME (HOURS)
                </h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={turnaroundData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <XAxis dataKey="terminal" />
                      <YAxis />
                      <Tooltip contentStyle={{ backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' }} />
                      <Legend verticalAlign="top" height={20} iconSize={8} />
                      <Bar dataKey="Average Hours" fill="#22d3ee" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="Target" fill="rgba(34,211,238,0.12)" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {/* Tab 3: Logistics & Health charts */}
          {activeChartTab === 'logistics' && (
            <>
              {/* Chart 5: Terminal Occupancy Chart */}
              <div className="chart-container p-3 flex flex-col h-full min-w-0">
                <h3 className="section-header text-[8px] mb-2 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  TERMINAL BERTH OCCUPANCY
                </h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={terminalData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip contentStyle={{ backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' }} />
                      <Legend verticalAlign="top" height={20} iconSize={8} />
                      <Bar dataKey="Occupied" fill="#22d3ee" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="Total" fill="rgba(34,211,238,0.15)" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 6: Fleet Health Score Chart */}
              <div className="chart-container p-3 flex flex-col h-full min-w-0">
                <h3 className="section-header text-[8px] mb-2 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  FLEET STRUCTURAL CONDITION
                </h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={healthData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip contentStyle={{ backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' }} />
                      <Legend verticalAlign="top" height={20} iconSize={8} />
                      <Bar dataKey="Hull Condition" fill="#22d3ee" stackId="a" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="Engine Health" fill="#2dd4bf" stackId="b" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {/* Column 3: Real-Time SCADA Operations Widgets */}
          <div className="chart-container p-3 flex flex-col h-full min-w-0 font-mono text-[10px] bg-navy-950/40 relative">
            {/* Sci-Fi Corners */}
            <div className="corner-tl opacity-50" />
            <div className="corner-br opacity-50" />

            <h3 className="section-header text-[8px] mb-2.5 flex items-center gap-1">
              <Server className="w-3 h-3 text-cyan-400" />
              PORT SCADA OVERVIEW
            </h3>
            
            <div className="flex-1 flex flex-col gap-2 justify-center pr-1.5">
              <div className="flex justify-between items-center bg-[#071530]/40 p-1.5 rounded border border-cyan-500/10">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Compass className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Channels Traffic</span>
                </div>
                <span className="text-cyan-400 font-bold font-orbitron">NORMAL</span>
              </div>

              <div className="flex justify-between items-center bg-[#071530]/40 p-1.5 rounded border border-cyan-500/10">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Gauge className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>Edge Sensors</span>
                </div>
                <span className="text-emerald-400 font-bold font-orbitron">100% OK</span>
              </div>

              <div className="flex justify-between items-center bg-[#071530]/40 p-1.5 rounded border border-cyan-500/10">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Avg Pilot Boarding</span>
                </div>
                <span className="text-cyan-400 font-bold">14.8 mins</span>
              </div>
            </div>
          </div>

          {/* Column 4: AI Insights Panel (Always Visible) */}
          <div className="flex flex-col h-full min-w-0">
            <h3 className="section-header text-[8px] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              AI COGNITIVE INSIGHTS
            </h3>
            <AIInsightsPanel />
          </div>

        </div>
      )}
    </div>
  );
};
