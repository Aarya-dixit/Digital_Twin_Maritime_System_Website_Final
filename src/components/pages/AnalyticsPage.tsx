import React, { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { BarChart3, Activity, Server, Compass, Gauge, Clock } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar, LineChart, Line, Legend, AreaChart, Area } from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const { vessels, terminals } = useStore();
  const [activeChartTab, setActiveChartTab] = useState<'operations' | 'efficiency' | 'logistics'>('operations');

  // 1. Terminal Occupancy Data
  const terminalData = useMemo(() => {
    return terminals.map((t) => ({
      name: t.name,
      Occupied: t.occupiedBerths,
      Total: t.berths,
    }));
  }, [terminals]);

  // 2. Fleet Health Score
  const healthData = useMemo(() => {
    return vessels.map((v) => ({
      name: v.name.split(' ')[0],
      'Hull Condition': v.health.hullCondition,
      'Engine Health': v.health.engineCondition,
      'Risk Score': v.health.riskScore,
    }));
  }, [vessels]);

  // 3. Vessel Traffic Trend
  const trafficTrendData = [
    { day: 'Mon', Inbound: 14, Outbound: 10 },
    { day: 'Tue', Inbound: 18, Outbound: 12 },
    { day: 'Wed', Inbound: 15, Outbound: 16 },
    { day: 'Thu', Inbound: 22, Outbound: 14 },
    { day: 'Fri', Inbound: 25, Outbound: 19 },
    { day: 'Sat', Inbound: 19, Outbound: 22 },
    { day: 'Sun', Inbound: 12, Outbound: 15 },
  ];

  // 4. Port Utilization Data
  const portUtilizationData = [
    { hour: '00:00', Anchorage: 45, Berths: 60 },
    { hour: '04:00', Anchorage: 50, Berths: 55 },
    { hour: '08:00', Anchorage: 65, Berths: 70 },
    { hour: '12:00', Anchorage: 80, Berths: 85 },
    { hour: '16:00', Anchorage: 75, Berths: 80 },
    { hour: '20:00', Anchorage: 55, Berths: 65 },
  ];

  // 5. Fuel Consumption Trend
  const fuelConsumptionData = useMemo(() => {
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

  // 6. Vessel Turnaround Time
  const turnaroundData = [
    { terminal: 'BMCT', 'Average Hours': 22.4, Target: 24.0 },
    { terminal: 'GTI', 'Average Hours': 18.2, Target: 20.0 },
    { terminal: 'NSFT', 'Average Hours': 28.5, Target: 24.0 },
    { terminal: 'NSICT', 'Average Hours': 19.8, Target: 20.0 },
  ];

  // Throughput over time
  const throughputData = [
    { day: 'Mon', TEU: 4200 },
    { day: 'Tue', TEU: 4800 },
    { day: 'Wed', TEU: 5100 },
    { day: 'Thu', TEU: 4600 },
    { day: 'Fri', TEU: 5500 },
    { day: 'Sat', TEU: 4900 },
    { day: 'Sun', TEU: 3800 },
  ];

  const tooltipStyle = { backgroundColor: '#071530', borderColor: 'rgba(34, 211, 238, 0.3)' };

  return (
    <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-[18px] text-cyan-400 tracking-wider">ANALYTICS</h1>
            <p className="text-[11px] text-slate-500 font-mono">Port performance, vessel operations & logistics data</p>
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-6 border border-cyan-500/10 bg-[#071530]/40 p-1.5 rounded-lg w-fit font-mono text-[11px]">
        {[
          { id: 'operations', label: 'Operations' },
          { id: 'efficiency', label: 'Efficiency' },
          { id: 'logistics', label: 'Logistics' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveChartTab(tab.id as 'operations' | 'efficiency' | 'logistics')}
            className={`px-4 py-2 rounded-lg uppercase tracking-wider transition cursor-pointer font-semibold ${
              activeChartTab === tab.id
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_12px_rgba(34,211,238,0.15)]'
                : 'text-slate-500 hover:text-slate-400 border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Operations Tab */}
      {activeChartTab === 'operations' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vessel Traffic Trend */}
            <div className="chart-container p-5 flex flex-col min-w-0">
              <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-400" />
                VESSEL TRAFFIC TREND (INBOUND / OUTBOUND)
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trafficTrendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend verticalAlign="top" height={30} iconSize={10} />
                    <Line type="monotone" dataKey="Inbound" stroke="#22d3ee" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="Outbound" stroke="#2dd4bf" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Port Capacity Utilization */}
            <div className="chart-container p-5 flex flex-col min-w-0">
              <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-400" />
                PORT CAPACITY UTILIZATION RATE
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portUtilizationData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="anchorGradA" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="berthGradA" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="hour" />
                    <YAxis unit="%" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend verticalAlign="top" height={30} iconSize={10} />
                    <Area type="monotone" dataKey="Anchorage" stroke="#22d3ee" fillOpacity={1} fill="url(#anchorGradA)" strokeWidth={2} />
                    <Area type="monotone" dataKey="Berths" stroke="#2dd4bf" fillOpacity={1} fill="url(#berthGradA)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* SCADA Overview */}
          <div className="chart-container p-5 font-mono text-[11px] relative">
            <div className="corner-tl opacity-50" />
            <div className="corner-br opacity-50" />
            <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
              <Server className="w-4 h-4 text-cyan-400" />
              PORT SCADA OVERVIEW
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex justify-between items-center bg-[#071530]/40 p-3.5 rounded-lg border border-cyan-500/10">
                <div className="flex items-center gap-2 text-slate-400">
                  <Compass className="w-5 h-5 text-cyan-400" />
                  <span>Channels Traffic</span>
                </div>
                <span className="text-cyan-400 font-bold font-orbitron">NORMAL</span>
              </div>
              <div className="flex justify-between items-center bg-[#071530]/40 p-3.5 rounded-lg border border-cyan-500/10">
                <div className="flex items-center gap-2 text-slate-400">
                  <Gauge className="w-5 h-5 text-cyan-400 animate-pulse" />
                  <span>Edge Sensors</span>
                </div>
                <span className="text-emerald-400 font-bold font-orbitron">100% OK</span>
              </div>
              <div className="flex justify-between items-center bg-[#071530]/40 p-3.5 rounded-lg border border-cyan-500/10">
                <div className="flex items-center gap-2 text-slate-400">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <span>Avg Pilot Boarding</span>
                </div>
                <span className="text-cyan-400 font-bold">14.8 mins</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Efficiency Tab */}
      {activeChartTab === 'efficiency' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Fuel Consumption */}
          <div className="chart-container p-5 flex flex-col min-w-0">
            <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              CUMULATIVE FUEL BURN (TONS/DAY)
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={fuelConsumptionData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <defs>
                    <linearGradient id="containerFuelGradA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend verticalAlign="top" height={30} iconSize={10} />
                  <Area type="monotone" dataKey="Container" stroke="#22d3ee" fill="url(#containerFuelGradA)" strokeWidth={2} />
                  <Area type="monotone" dataKey="Bulk" stroke="#fbbf24" fill="transparent" strokeWidth={2} strokeDasharray="3 3" />
                  <Area type="monotone" dataKey="Tug" stroke="#a78bfa" fill="transparent" strokeWidth={1.5} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Vessel Turnaround Time */}
          <div className="chart-container p-5 flex flex-col min-w-0">
            <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              VESSEL TURNAROUND TIME (HOURS)
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={turnaroundData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="terminal" />
                  <YAxis />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend verticalAlign="top" height={30} iconSize={10} />
                  <Bar dataKey="Average Hours" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Target" fill="rgba(34,211,238,0.12)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Berth Occupancy */}
          <div className="chart-container p-5 flex flex-col min-w-0">
            <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              TERMINAL BERTH OCCUPANCY
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={terminalData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend verticalAlign="top" height={30} iconSize={10} />
                  <Bar dataKey="Occupied" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Total" fill="rgba(34,211,238,0.15)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Logistics Tab */}
      {activeChartTab === 'logistics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Throughput Metrics */}
          <div className="chart-container p-5 flex flex-col min-w-0">
            <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              DAILY THROUGHPUT (TEU)
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={throughputData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="TEU" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Fleet Structural Condition */}
          <div className="chart-container p-5 flex flex-col min-w-0">
            <h3 className="section-header text-[10px] mb-4 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              FLEET STRUCTURAL CONDITION
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={healthData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend verticalAlign="top" height={30} iconSize={10} />
                  <Bar dataKey="Hull Condition" fill="#22d3ee" stackId="a" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Engine Health" fill="#2dd4bf" stackId="b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
