import React from 'react';
import { ShieldCheck, Plane, Zap, Sliders, BarChart3, FileText, ChevronDown, User, Sparkles } from 'lucide-react';
import { MemberProfile, CardTier } from '../types';

interface NavbarProps {
  currentMember: MemberProfile;
  allMembers: MemberProfile[];
  onSelectMember: (member: MemberProfile) => void;
  activeTab: 'itinerary' | 'simulator' | 'analytics' | 'presentation';
  onSelectTab: (tab: 'itinerary' | 'simulator' | 'analytics' | 'presentation') => void;
  isSimulating: boolean;
  hasActiveDisruption: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMember,
  allMembers,
  onSelectMember,
  activeTab,
  onSelectTab,
  isSimulating,
  hasActiveDisruption,
}) => {
  const getTierBadgeClass = (tier: CardTier) => {
    switch (tier) {
      case 'CENTURION':
        return 'bg-gradient-to-r from-zinc-900 to-black text-amber-300 border border-amber-500/30 shadow-sm';
      case 'PLATINUM':
        return 'bg-slate-800 text-slate-100 border border-slate-600 shadow-sm';
      case 'GOLD':
        return 'bg-amber-900/60 text-amber-200 border border-amber-600/40 shadow-sm';
      default:
        return 'bg-zinc-800 text-zinc-300';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-white/10 text-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectTab('itinerary')}>
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 status-glow">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] opacity-40 block">Signature Concierge</span>
              <h1 className="text-xl font-light tracking-tight text-white flex items-center gap-1.5">
                AETHER <span className="font-semibold italic accent-text">AUTONOMOUS</span>
              </h1>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1.5 glass-panel p-1.5 rounded-xl border border-white/10">
            <button
              onClick={() => onSelectTab('itinerary')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'itinerary'
                  ? 'bg-white/10 text-white accent-text border border-white/15 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <Plane className="w-3.5 h-3.5" />
              <span>Itinerary & Protection</span>
              {hasActiveDisruption && (
                <span className="w-2 h-2 rounded-full bg-red-500 status-glow-red animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => onSelectTab('simulator')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'simulator'
                  ? 'bg-white/10 text-white accent-text border border-white/15 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Disruption Simulator</span>
              {isSimulating && (
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono animate-pulse">
                  TESTING
                </span>
              )}
            </button>

            <button
              onClick={() => onSelectTab('analytics')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'analytics'
                  ? 'bg-white/10 text-white accent-text border border-white/15 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Command Center</span>
            </button>

            <button
              onClick={() => onSelectTab('presentation')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'presentation'
                  ? 'bg-white/10 text-white accent-text border border-white/15 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Presentation Deck</span>
            </button>
          </nav>

          {/* Right Section: Status Indicator & Member Switcher */}
          <div className="flex items-center space-x-5">
            {/* AI Agent Status Pill */}
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 glass-panel rounded-xl border border-white/10">
              <div className="w-2 h-2 rounded-full bg-blue-500 status-glow animate-pulse"></div>
              <div className="text-left">
                <div className="text-[9px] uppercase tracking-widest opacity-40 leading-none">AI Agent Status</div>
                <div className="text-xs font-medium text-white">Active Monitoring</div>
              </div>
            </div>

            <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>

            {/* Profile Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2.5 glass-panel hover:bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 transition-all">
                <img
                  src={currentMember.avatar}
                  alt={currentMember.name}
                  className="w-7 h-7 rounded-full object-cover border border-white/20"
                />
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-semibold text-zinc-100">{currentMember.name}</p>
                  <span className={`text-[10px] opacity-70 tracking-tight font-mono`}>
                    {currentMember.cardTier} • {currentMember.cardLast4}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              {/* Profile Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-64 glass-panel bg-[#09090b] border border-white/15 rounded-xl shadow-2xl py-2 hidden group-hover:block z-50">
                <div className="px-3 py-1.5 border-b border-white/10 text-[10px] uppercase tracking-wider opacity-40 font-mono">
                  Switch Card Member:
                </div>
                {allMembers.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => onSelectMember(m)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-white/5 text-xs transition-all ${
                      m.id === currentMember.id ? 'bg-white/10 text-white accent-text' : 'text-zinc-300'
                    }`}
                  >
                    <img src={m.avatar} alt={m.name} className="w-6 h-6 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className="font-medium text-zinc-200">{m.name}</p>
                      <p className="text-[10px] text-zinc-400">{m.email}</p>
                    </div>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300`}>
                      {m.cardTier}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav tab strip */}
      <div className="md:hidden flex items-center justify-around bg-zinc-900 border-t border-zinc-800 py-2 px-2 text-xs">
        <button
          onClick={() => onSelectTab('itinerary')}
          className={`flex flex-col items-center p-1.5 ${activeTab === 'itinerary' ? 'text-amber-400 font-bold' : 'text-zinc-400'}`}
        >
          <Plane className="w-4 h-4 mb-0.5" />
          <span>Trip</span>
        </button>
        <button
          onClick={() => onSelectTab('simulator')}
          className={`flex flex-col items-center p-1.5 ${activeTab === 'simulator' ? 'text-amber-400 font-bold' : 'text-zinc-400'}`}
        >
          <Zap className="w-4 h-4 mb-0.5" />
          <span>Simulate</span>
        </button>
        <button
          onClick={() => onSelectTab('analytics')}
          className={`flex flex-col items-center p-1.5 ${activeTab === 'analytics' ? 'text-amber-400 font-bold' : 'text-zinc-400'}`}
        >
          <BarChart3 className="w-4 h-4 mb-0.5" />
          <span>Command</span>
        </button>
        <button
          onClick={() => onSelectTab('presentation')}
          className={`flex flex-col items-center p-1.5 ${activeTab === 'presentation' ? 'text-amber-400 font-bold' : 'text-zinc-400'}`}
        >
          <FileText className="w-4 h-4 mb-0.5" />
          <span>Deck</span>
        </button>
      </div>
    </header>
  );
};
