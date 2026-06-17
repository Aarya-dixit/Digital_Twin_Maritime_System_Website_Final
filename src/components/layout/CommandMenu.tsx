import React, { useEffect, useRef } from 'react';
import { useStore } from '../../store/useStore';
import type { Page } from '../../store/useStore';
import {
  Home,
  Ship,
  Anchor,
  Bell,
  Radio,
  BarChart3,
  Sparkles,
  X,
  ChevronRight,
} from 'lucide-react';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS: { id: Page; label: string; icon: React.ReactNode; description: string }[] = [
  { id: 'home', label: 'Dashboard Home', icon: <Home className="w-5 h-5" />, description: 'Live VTS maritime map' },
  { id: 'fleet', label: 'Fleet Monitor', icon: <Ship className="w-5 h-5" />, description: 'Vessel tracking & KPIs' },
  { id: 'infrastructure', label: 'Infrastructure', icon: <Anchor className="w-5 h-5" />, description: 'Terminals & berth status' },
  { id: 'alerts', label: 'Alerts & Anomaly Center', icon: <Bell className="w-5 h-5" />, description: 'Critical alerts & warnings' },
  { id: 'vts', label: 'VTS Operations Feed', icon: <Radio className="w-5 h-5" />, description: 'Vessel traffic logs' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" />, description: 'Charts & performance data' },
  { id: 'ai', label: 'AI Cognitive Insights', icon: <Sparkles className="w-5 h-5" />, description: 'Predictive intelligence' },
];

export const CommandMenu: React.FC<CommandMenuProps> = ({ isOpen, onClose }) => {
  const { activePage, setActivePage } = useStore();
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
    }
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Close on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      // Delay to prevent the same click that opened the menu from closing it
      setTimeout(() => document.addEventListener('mousedown', handleClick), 50);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen, onClose]);

  const handleNavigate = (page: Page) => {
    setActivePage(page);
    onClose();
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-out panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 h-full w-[340px] z-[9999] bg-[#040f24]/95 backdrop-blur-xl border-l border-cyan-500/20 shadow-[−8px_0_40px_rgba(2,8,24,0.9)] transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Panel Header */}
        <div className="px-5 py-4 border-b border-cyan-500/15 flex items-center justify-between">
          <div>
            <h2 className="font-orbitron font-bold text-[13px] text-cyan-400 tracking-wider">
              COMMAND CENTER
            </h2>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">MODULE NAVIGATION</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border border-cyan-500/20 bg-cyan-950/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400/50 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1.5">
          {MENU_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full text-left p-3.5 rounded-lg flex items-center gap-3.5 transition-all duration-200 cursor-pointer group relative overflow-hidden ${
                  isActive
                    ? 'bg-cyan-500/15 border border-cyan-500/30 shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                    : 'border border-transparent hover:bg-[#071530]/60 hover:border-cyan-500/10'
                }`}
              >
                {/* Active indicator glow bar */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-cyan-400 to-teal-400 rounded-r shadow-[0_0_10px_rgba(34,211,238,0.6)]" />
                )}

                {/* Icon */}
                <div
                  className={`flex-shrink-0 p-2 rounded-lg transition ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'bg-[#071530]/60 text-slate-500 group-hover:text-cyan-400 group-hover:bg-cyan-950/40'
                  }`}
                >
                  {item.icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <span
                    className={`block text-[12px] font-semibold tracking-wide truncate ${
                      isActive ? 'text-cyan-300' : 'text-slate-300 group-hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="block text-[10px] text-slate-600 font-mono truncate mt-0.5">
                    {item.description}
                  </span>
                </div>

                {/* Arrow */}
                <ChevronRight
                  className={`w-4 h-4 flex-shrink-0 transition ${
                    isActive ? 'text-cyan-400' : 'text-slate-700 group-hover:text-slate-500'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Panel Footer */}
        <div className="px-5 py-3 border-t border-cyan-500/10 text-center">
          <p className="text-[9px] text-slate-600 font-mono tracking-wide">
            JNPT DIGITAL TWIN v2.4 • COMMAND MODULE
          </p>
        </div>
      </div>
    </>
  );
};
