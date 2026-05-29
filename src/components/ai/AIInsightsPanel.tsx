import React from 'react';
import { useStore } from '../../store/useStore';
import { BrainCircuit, ShieldAlert, BadgeAlert, ArrowUpRight } from 'lucide-react';
import type { AIInsight } from '../../types';

export const AIInsightsPanel: React.FC = () => {
  const { insights, selectVessel } = useStore();

  const getSeverityStyles = (severity: AIInsight['severity']) => {
    switch (severity) {
      case 'critical':
        return 'border-l-red-500 bg-red-950/20 border-red-500/20';
      case 'warning':
        return 'border-l-amber-500 bg-amber-950/20 border-amber-500/20';
      case 'success':
        return 'border-l-emerald-500 bg-emerald-950/20 border-emerald-500/20';
      default:
        return 'border-l-cyan-500 bg-cyan-950/20 border-cyan-500/20';
    }
  };

  const getSeverityIcon = (severity: AIInsight['severity']) => {
    switch (severity) {
      case 'critical':
        return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case 'warning':
        return <BadgeAlert className="w-4 h-4 text-amber-400" />;
      default:
        return <BrainCircuit className="w-4 h-4 text-cyan-400" />;
    }
  };

  const handleApplyInsight = (vesselId?: string) => {
    if (vesselId) {
      selectVessel(vesselId);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar select-none">
      {insights.map((insight) => (
        <div
          key={insight.id}
          className={`p-3 rounded border border-l-4 ${getSeverityStyles(insight.severity)} transition hover:bg-[#071530]/50`}
        >
          {/* Header */}
          <div className="flex justify-between items-start mb-1.5">
            <div className="flex items-center gap-1.5">
              {getSeverityIcon(insight.severity)}
              <span className="font-semibold text-slate-200 text-[11px] leading-tight max-w-[140px] truncate">
                {insight.title}
              </span>
            </div>
            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-1 py-0.2 rounded">
              {insight.confidence}% CONF
            </span>
          </div>

          {/* Description */}
          <p className="text-[10px] text-slate-400 font-mono tracking-tight leading-relaxed mb-2">
            {insight.description}
          </p>

          {/* Recommendation & Action */}
          <div className="flex items-end justify-between border-t border-slate-900/60 pt-2 mt-1">
            <div className="max-w-[70%]">
              <span className="block text-[8px] text-slate-600 font-bold">RECOMMENDED ACTION</span>
              <span className="text-[9.5px] text-slate-300 italic line-clamp-1">
                {insight.recommendation}
              </span>
            </div>
            
            {insight.affectedVessels && insight.affectedVessels.length > 0 && (
              <button
                onClick={() => handleApplyInsight(insight.affectedVessels?.[0])}
                className="text-[9px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5 border border-cyan-500/20 bg-cyan-950/30 px-1.5 py-0.5 rounded cursor-pointer"
              >
                DEPLOY
                <ArrowUpRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
