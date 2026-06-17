import React from 'react';
import { useStore } from '../../store/useStore';
import { Sparkles, BrainCircuit, ShieldAlert, BadgeAlert, ArrowUpRight, AlertTriangle, TrendingUp, Fuel, Anchor } from 'lucide-react';
import type { AIInsight } from '../../types';

export const AIInsightsPage: React.FC = () => {
  const { insights, selectVessel, setActivePage, vessels } = useStore();

  const getSeverityStyles = (severity: AIInsight['severity']) => {
    switch (severity) {
      case 'critical':
        return 'border-l-red-500 bg-red-950/15 border-red-500/20';
      case 'warning':
        return 'border-l-amber-500 bg-amber-950/15 border-amber-500/20';
      case 'success':
        return 'border-l-emerald-500 bg-emerald-950/15 border-emerald-500/20';
      default:
        return 'border-l-cyan-500 bg-cyan-950/15 border-cyan-500/20';
    }
  };

  const getSeverityIcon = (severity: AIInsight['severity']) => {
    switch (severity) {
      case 'critical':
        return <ShieldAlert className="w-6 h-6 text-red-400" />;
      case 'warning':
        return <BadgeAlert className="w-6 h-6 text-amber-400" />;
      case 'success':
        return <BrainCircuit className="w-6 h-6 text-emerald-400" />;
      default:
        return <BrainCircuit className="w-6 h-6 text-cyan-400" />;
    }
  };

  const getTypeIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'congestion':
        return <AlertTriangle className="w-4 h-4" />;
      case 'risk':
        return <ShieldAlert className="w-4 h-4" />;
      case 'fuel':
        return <Fuel className="w-4 h-4" />;
      case 'berth':
        return <Anchor className="w-4 h-4" />;
      case 'eta':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <BrainCircuit className="w-4 h-4" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-emerald-400';
    if (confidence >= 75) return 'text-cyan-400';
    if (confidence >= 60) return 'text-amber-400';
    return 'text-red-400';
  };

  const handleDeploy = (vesselId?: string) => {
    if (vesselId) {
      selectVessel(vesselId);
      setActivePage('home');
    }
  };

  // Group insights by severity for better organization
  const criticalInsights = insights.filter(i => i.severity === 'critical');
  const warningInsights = insights.filter(i => i.severity === 'warning');
  const infoInsights = insights.filter(i => i.severity === 'info' || i.severity === 'success');

  const renderInsightCard = (insight: AIInsight) => {
    const affectedVesselNames = insight.affectedVessels?.map(vid => {
      const v = vessels.find(vessel => vessel.id === vid);
      return v ? v.name : vid;
    }) || [];

    return (
      <div
        key={insight.id}
        className={`glass p-6 rounded-lg border border-l-4 ${getSeverityStyles(insight.severity)} transition hover:bg-[#071530]/50 hover:shadow-[0_4px_20px_rgba(2,8,24,0.5)]`}
      >
        {/* Card Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${
              insight.severity === 'critical' ? 'bg-red-500/10' :
              insight.severity === 'warning' ? 'bg-amber-500/10' :
              insight.severity === 'success' ? 'bg-emerald-500/10' : 'bg-cyan-500/10'
            }`}>
              {getSeverityIcon(insight.severity)}
            </div>
            <div>
              <h3 className="font-orbitron font-semibold text-[14px] text-slate-200 leading-tight">
                {insight.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-1.5 py-0.5 rounded flex items-center gap-1">
                  {getTypeIcon(insight.type)}
                  {insight.type.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Confidence Score */}
          <div className="text-center flex-shrink-0">
            <div className={`text-[22px] font-bold font-orbitron ${getConfidenceColor(insight.confidence)}`}>
              {insight.confidence}%
            </div>
            <div className="text-[8px] text-slate-500 font-mono">CONFIDENCE</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-[12px] text-slate-400 font-mono tracking-tight leading-relaxed mb-4">
          {insight.description}
        </p>

        {/* Affected Vessels */}
        {affectedVesselNames.length > 0 && (
          <div className="mb-4 p-3 bg-[#071530]/40 rounded-lg border border-cyan-500/8">
            <span className="block text-[9px] text-slate-600 font-bold font-mono mb-1.5">AFFECTED VESSELS</span>
            <div className="flex flex-wrap gap-2">
              {affectedVesselNames.map((name, idx) => (
                <span key={idx} className="text-[10px] text-cyan-400 bg-cyan-950/50 border border-cyan-500/25 px-2 py-0.5 rounded font-mono">
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Recommendation */}
        <div className="flex items-end justify-between border-t border-slate-900/60 pt-4">
          <div className="flex-1 mr-4">
            <span className="block text-[9px] text-slate-600 font-bold font-mono mb-1">RECOMMENDED ACTION</span>
            <span className="text-[11px] text-slate-300 italic leading-relaxed">
              {insight.recommendation}
            </span>
          </div>
          
          {insight.affectedVessels && insight.affectedVessels.length > 0 && (
            <button
              onClick={() => handleDeploy(insight.affectedVessels?.[0])}
              className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 border border-cyan-500/25 bg-cyan-950/40 px-4 py-2 rounded-lg cursor-pointer hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all flex-shrink-0"
            >
              DEPLOY ACTION
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-[18px] text-cyan-400 tracking-wider">AI COGNITIVE INSIGHTS</h1>
            <p className="text-[11px] text-slate-500 font-mono">Predictive intelligence & anomaly recommendations</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono glass px-3 py-1.5 rounded-lg border border-cyan-500/10">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>AI COGNITIVE LAYER <span className="text-emerald-400 font-bold">ACTIVE</span></span>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="kpi-box text-center border-l-2 border-l-cyan-500">
          <div className="text-[10px] text-slate-500 font-mono">TOTAL INSIGHTS</div>
          <div className="text-[20px] font-bold font-orbitron text-cyan-400">{insights.length}</div>
        </div>
        <div className="kpi-box text-center border-l-2 border-l-red-500">
          <div className="text-[10px] text-slate-500 font-mono">CRITICAL</div>
          <div className="text-[20px] font-bold font-orbitron text-red-400">{criticalInsights.length}</div>
        </div>
        <div className="kpi-box text-center border-l-2 border-l-amber-500">
          <div className="text-[10px] text-slate-500 font-mono">WARNINGS</div>
          <div className="text-[20px] font-bold font-orbitron text-amber-400">{warningInsights.length}</div>
        </div>
        <div className="kpi-box text-center border-l-2 border-l-emerald-500">
          <div className="text-[10px] text-slate-500 font-mono">INFORMATIONAL</div>
          <div className="text-[20px] font-bold font-orbitron text-emerald-400">{infoInsights.length}</div>
        </div>
      </div>

      {/* Critical Insights Section */}
      {criticalInsights.length > 0 && (
        <div className="mb-8">
          <h2 className="section-header text-[11px] mb-4 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            HIGH PRIORITY — CRITICAL INSIGHTS
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {criticalInsights.map(renderInsightCard)}
          </div>
        </div>
      )}

      {/* Warning Insights Section */}
      {warningInsights.length > 0 && (
        <div className="mb-8">
          <h2 className="section-header text-[11px] mb-4 flex items-center gap-2">
            <BadgeAlert className="w-4 h-4 text-amber-400" />
            RISK FORECASTS & WARNINGS
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {warningInsights.map(renderInsightCard)}
          </div>
        </div>
      )}

      {/* Info/Success Insights Section */}
      {infoInsights.length > 0 && (
        <div className="mb-8">
          <h2 className="section-header text-[11px] mb-4 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-cyan-400" />
            RECOMMENDATIONS & OPTIMIZATIONS
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {infoInsights.map(renderInsightCard)}
          </div>
        </div>
      )}
    </div>
  );
};
