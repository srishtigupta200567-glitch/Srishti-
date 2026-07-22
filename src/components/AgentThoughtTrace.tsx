import React from 'react';
import {
  ShieldCheck,
  Search,
  Hotel,
  Ticket,
  Send,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';
import { AgentStep, DisruptionResolution } from '../types';

interface AgentThoughtTraceProps {
  resolution: DisruptionResolution;
}

export const AgentThoughtTrace: React.FC<AgentThoughtTraceProps> = ({ resolution }) => {
  const getAgentIcon = (name: string) => {
    switch (name) {
      case 'Detector Agent':
        return <Activity className="w-4 h-4 text-blue-400" />;
      case 'Policy Validator':
        return <ShieldCheck className="w-4 h-4 text-blue-400" />;
      case 'Inventory & Route Engine':
        return <Search className="w-4 h-4 text-emerald-400" />;
      case 'Hotel Concierge':
        return <Hotel className="w-4 h-4 text-purple-400" />;
      case 'Voucher Engine':
        return <Ticket className="w-4 h-4 text-amber-400" />;
      case 'Member Communicator':
        return <Send className="w-4 h-4 text-cyan-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-zinc-400" />;
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 status-glow animate-pulse"></div>
            <h3 className="text-sm uppercase tracking-[0.2em] font-semibold text-white">
              Agent Reasoning Log & Telemetry
            </h3>
          </div>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            Audit trail powered by Gemini 3.6 Flash • Speed: <span className="text-blue-400 font-bold">{resolution.detectionSpeedMs}ms</span>
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <span className="px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/30 rounded-full font-mono text-[11px]">
            Sabre GDS Handshake: Success
          </span>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-full font-mono text-[11px]">
            Status: Resolved
          </span>
        </div>
      </div>

      {/* Agent Thought Steps Timeline */}
      <div className="space-y-4 mono text-[12px] text-blue-100/70">
        {resolution.agentThoughtTrace.map((step, index) => (
          <div
            key={step.id || index}
            className="border-l-2 border-blue-500/40 pl-4 py-2 glass-panel bg-white/[0.02] rounded-r-xl border-t border-r border-b border-white/5 space-y-1 hover:border-blue-500/60 transition-all"
          >
            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center space-x-2">
                {getAgentIcon(step.agentName)}
                <span className="font-bold text-white uppercase tracking-wider">{step.agentName}</span>
                <span className="text-zinc-500">[{step.timestamp}]</span>
              </div>
              <span className="text-emerald-400 text-[10px] font-mono uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Executed
              </span>
            </div>

            <div className="text-xs font-semibold text-blue-300 pt-1">{step.action}</div>
            <p className="text-xs text-zinc-300 leading-relaxed font-sans">{step.details}</p>
          </div>
        ))}
      </div>

      {/* Proactive Notification Preview */}
      <div className="glass-panel p-4 rounded-xl border border-white/10 space-y-2 bg-white/[0.02]">
        <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
          <span className="font-mono text-[11px] text-blue-300 uppercase tracking-wider flex items-center space-x-2">
            <Send className="w-3.5 h-3.5 text-cyan-400" />
            <span>Member Instant Dispatch Notice</span>
          </span>
          <span className="text-[10px] text-zinc-500 font-mono">Channel: SMS / Push</span>
        </div>

        <div className="p-3 bg-black/40 rounded-lg border border-white/10 font-mono text-xs text-zinc-200 leading-relaxed">
          "{resolution.memberNotification.sms}"
        </div>
      </div>
    </div>
  );
};
