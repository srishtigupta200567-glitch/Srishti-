import React, { useState } from 'react';
import {
  Zap,
  Play,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Sliders,
  Plane
} from 'lucide-react';
import { PRESET_DISRUPTION_SCENARIOS } from '../data/mockData';
import { DisruptionEvent, MemberProfile } from '../types';

interface DisruptionSimulatorProps {
  currentMember: MemberProfile;
  onRunScenario: (scenario: DisruptionEvent) => void;
  onReset: () => void;
  isSimulating: boolean;
  activeDisruption: DisruptionEvent | null;
}

export const DisruptionSimulator: React.FC<DisruptionSimulatorProps> = ({
  currentMember,
  onRunScenario,
  onReset,
  isSimulating,
  activeDisruption,
}) => {
  const [customFlight, setCustomFlight] = useState('AA 104');
  const [customType, setCustomType] = useState<DisruptionEvent['type']>('CANCELLATION');
  const [customSeverity, setCustomSeverity] = useState<DisruptionEvent['severity']>('CRITICAL');
  const [customLocation, setCustomLocation] = useState('JFK (New York)');
  const [customCause, setCustomCause] = useState('Severe Winter Blizzard');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const event: DisruptionEvent = {
      id: `dis_custom_${Date.now()}`,
      itineraryId: 'itin_custom',
      flightNumber: customFlight,
      type: customType,
      severity: customSeverity,
      description: `Custom injected disruption: ${customCause} at ${customLocation} affecting ${customFlight}`,
      timestamp: new Date().toLocaleTimeString(),
      location: customLocation,
      impactMinutes: 240,
      cause: customCause
    };
    onRunScenario(event);
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="glass-panel border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 status-glow animate-pulse"></div>
              <h1 className="text-xl font-light tracking-tight text-white">Disruption Simulator & Stress Tester</h1>
            </div>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Inject live travel disruptions to test autonomous multi-agent concierge latency, rebooking success, and policy compliance.
            </p>
          </div>

          <button
            onClick={onReset}
            className="flex items-center space-x-2 px-4 py-2 glass-panel hover:bg-white/10 text-zinc-300 rounded-xl text-xs font-semibold border border-white/15 transition-all self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Itinerary</span>
          </button>
        </div>
      </div>

      {/* Preset Scenarios Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Preset Stress Test Scenarios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRESET_DISRUPTION_SCENARIOS.map((scen) => {
            const isActive = activeDisruption?.flightNumber === scen.flightNumber;

            return (
              <div
                key={scen.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isActive
                    ? 'glass-panel bg-red-500/10 border-red-500/50 shadow-2xl status-glow-red'
                    : 'glass-panel bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono">{scen.title}</span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      scen.severity === 'CRITICAL'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {scen.severity}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{scen.description}</p>

                  <div className="flex items-center space-x-3 text-[11px] text-zinc-400 font-mono pt-1">
                    <span>Flight: <strong className="text-white">{scen.flightNumber}</strong></span>
                    <span>•</span>
                    <span>Hub: <strong className="text-white">{scen.location}</strong></span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-zinc-500 font-mono">Tier match: {scen.recommendedTier}</span>
                  <button
                    onClick={() => {
                      const event: DisruptionEvent = {
                        id: `dis_${scen.id}_${Date.now()}`,
                        itineraryId: 'itin_01',
                        flightNumber: scen.flightNumber,
                        type: scen.type,
                        severity: scen.severity,
                        description: scen.description,
                        timestamp: new Date().toLocaleTimeString(),
                        location: scen.location,
                        impactMinutes: scen.impactMinutes,
                        cause: scen.cause
                      };
                      onRunScenario(event);
                    }}
                    disabled={isSimulating}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-white text-black hover:bg-white/90 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-black" />
                    <span>Run Scenario</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Scenario Form */}
      <div className="glass-panel rounded-2xl p-6 shadow-xl space-y-4 border border-white/10">
        <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
          <Sliders className="w-4 h-4 text-blue-400" />
          <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white">Custom Disruption Parameter Injector</h3>
        </div>

        <form onSubmit={handleCustomSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">Target Flight Number</label>
            <input
              type="text"
              value={customFlight}
              onChange={(e) => setCustomFlight(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono focus:border-blue-500/50 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">Disruption Classification</label>
            <select
              value={customType}
              onChange={(e) => setCustomType(e.target.value as any)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-blue-500/50 focus:outline-none font-sans"
            >
              <option value="CANCELLATION">Flight Cancellation</option>
              <option value="MISSED_CONNECTION">Missed Connection</option>
              <option value="SEVERE_DELAY">Severe Delay (&gt;3 Hours)</option>
              <option value="HOTEL_OVERBOOKED">Hotel Overbooking / Overnight Stay</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1">Location & Hub</label>
            <input
              type="text"
              value={customLocation}
              onChange={(e) => setCustomLocation(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-blue-500/50 focus:outline-none font-sans"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono text-zinc-400 mb-1">Root Cause / Telemetry Note</label>
            <input
              type="text"
              value={customCause}
              onChange={(e) => setCustomCause(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-blue-500/50 focus:outline-none font-sans"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={isSimulating}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 status-glow"
            >
              <Zap className="w-4 h-4" />
              <span>Inject Disruption</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
