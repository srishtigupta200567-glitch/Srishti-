import React from 'react';
import {
  BarChart3,
  Zap,
  Clock,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Users,
  Activity,
  Layers,
  Award
} from 'lucide-react';
import { AnalyticsStats, DisruptionResolution } from '../types';

interface CommandCenterAnalyticsProps {
  stats: AnalyticsStats;
  recentResolutions: DisruptionResolution[];
}

export const CommandCenterAnalytics: React.FC<CommandCenterAnalyticsProps> = ({ stats, recentResolutions }) => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="glass-panel border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-blue-400 status-glow">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-light tracking-tight text-white">Concierge Command Center & Telemetry</h1>
            <p className="text-xs text-zinc-400 font-mono">Real-time agent benchmark analytics, latency tracking, and policy audit logs</p>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5 shadow-lg relative overflow-hidden border border-white/10">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
            <span>Detection Latency</span>
            <Zap className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{stats.avgDetectionSpeedMs} <span className="text-xs font-normal text-zinc-400">ms</span></p>
          <p className="text-[11px] text-emerald-400 mt-1 font-mono font-semibold">⚡ Sub-second GDS threshold</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 shadow-lg relative overflow-hidden border border-white/10">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
            <span>Auto-Rebook Rate</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{stats.autoRebookSuccessRate}%</p>
          <p className="text-[11px] text-zinc-400 mt-1 font-mono">Zero manual phone queues</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 shadow-lg relative overflow-hidden border border-white/10">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
            <span>Member Time Saved</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{stats.totalHoursSaved.toLocaleString()} <span className="text-xs font-normal text-zinc-400">hrs</span></p>
          <p className="text-[11px] text-emerald-400 mt-1 font-mono font-semibold">3.6 hrs saved per disruption</p>
        </div>

        <div className="glass-panel rounded-2xl p-5 shadow-lg relative overflow-hidden border border-white/10">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
            <span>Vouchers & Claims</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">${(stats.totalVouchersIssuedValue + stats.insuranceClaimsProcessed).toLocaleString()}</p>
          <p className="text-[11px] text-zinc-400 mt-1 font-mono">100% policy auto-reimbursed</p>
        </div>
      </div>

      {/* Recent Resolutions Audit Trail */}
      <div className="glass-panel rounded-2xl p-6 shadow-xl space-y-4 border border-white/10">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 status-glow animate-pulse"></div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white">Live Autonomous Audit Feed</h3>
          </div>
          <span className="text-[10px] text-zinc-500 font-mono">Real-Time Ingestion</span>
        </div>

        <div className="space-y-3">
          {recentResolutions.length > 0 ? (
            recentResolutions.map((res) => (
              <div key={res.id} className="p-4 bg-black/40 border border-white/10 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-blue-400">Res ID: {res.id}</span>
                  <span className="text-zinc-500">{new Date(res.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-xs text-zinc-300 font-sans">{res.reasoningSummary}</p>
                <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-white/5 font-mono">
                  <span>Rebooked: {res.selectedOption.airline} {res.selectedOption.flightNumber}</span>
                  <span className="text-emerald-400 font-bold">Speed: {res.detectionSpeedMs} ms</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-xs text-zinc-500 font-mono text-center py-6 border border-dashed border-white/10 rounded-xl">
              No recent disruption resolutions in session yet. Trigger a scenario in the simulator tab to generate live audit logs!
            </div>
          )}
        </div>
      </div>

      {/* Policy Rules Matrix */}
      <div className="glass-panel rounded-2xl p-6 shadow-xl space-y-4 border border-white/10">
        <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white">Card Member Benefit Policy Engine Guidelines</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-black/40 border border-amber-500/30 rounded-xl space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-amber-300">CENTURION TIER</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold">VIP</span>
            </div>
            <ul className="space-y-1 text-zinc-300 font-sans">
              <li>• Max Budget: <strong>$3,500</strong> per leg</li>
              <li>• Auto First Class Upgrade</li>
              <li>• Hotel Per Diem: $850</li>
              <li>• Uber Black / Chauffeur Included</li>
            </ul>
          </div>

          <div className="p-4 bg-black/40 border border-slate-700 rounded-xl space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-slate-200">PLATINUM TIER</span>
              <span className="text-[10px] bg-slate-700 text-slate-200 px-2 py-0.5 rounded font-bold">PREMIUM</span>
            </div>
            <ul className="space-y-1 text-zinc-300 font-sans">
              <li>• Max Budget: <strong>$1,800</strong> per leg</li>
              <li>• Business / Premium Economy</li>
              <li>• Hotel Per Diem: $450</li>
              <li>• Centurion Lounge Pass</li>
            </ul>
          </div>

          <div className="p-4 bg-black/40 border border-white/10 rounded-xl space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-zinc-300">GOLD TIER</span>
              <span className="text-[10px] bg-white/10 text-zinc-300 px-2 py-0.5 rounded font-bold">STANDARD</span>
            </div>
            <ul className="space-y-1 text-zinc-300 font-sans">
              <li>• Max Budget: <strong>$950</strong> per leg</li>
              <li>• Same Cabin / Economy Direct</li>
              <li>• Hotel Per Diem: $250</li>
              <li>• $50 Dining Credit</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
