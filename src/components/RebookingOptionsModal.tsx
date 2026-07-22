import React from 'react';
import { X, Check, ShieldCheck, Plane, ArrowRight, Clock, Star, Sparkles } from 'lucide-react';
import { DisruptionResolution, RebookingOption } from '../types';

interface RebookingOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  resolution: DisruptionResolution;
  onSelectOption: (option: RebookingOption) => void;
}

export const RebookingOptionsModal: React.FC<RebookingOptionsModalProps> = ({
  isOpen,
  onClose,
  resolution,
  onSelectOption,
}) => {
  if (!isOpen) return null;

  const allOptions = [
    resolution.selectedOption,
    ...(resolution.alternativeOptions || [])
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="glass-panel bg-[#050505]/95 border border-white/15 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-widest font-mono">
              Autonomous Rebooking Options
            </span>
            <h2 className="text-xl font-light tracking-tight text-white mt-1">Select Alternate Flight Itinerary</h2>
            <p className="text-xs text-zinc-400 font-mono">
              Evaluated against Card Member policy & alliance availability
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option Cards */}
        <div className="space-y-4">
          {allOptions.map((opt) => {
            const isCurrentSelected = opt.id === resolution.selectedOption.id;

            return (
              <div
                key={opt.id}
                className={`p-5 rounded-2xl border transition-all ${
                  isCurrentSelected
                    ? 'glass-panel bg-white/[0.06] border-blue-500/50 shadow-xl status-glow'
                    : 'glass-panel bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-white text-sm">{opt.airline}</span>
                      <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded text-zinc-300">
                        {opt.flightNumber}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30">
                        {opt.cabinClass}
                      </span>
                      {opt.recommended && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                          <Sparkles className="w-3 h-3" />
                          <span>Auto-Selected</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-4 text-xs">
                      <div>
                        <span className="text-base font-bold text-white font-mono">{opt.departureTime}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500" />
                      <div>
                        <span className="text-base font-bold text-white font-mono">{opt.arrivalTime}</span>
                      </div>
                      <span className="text-zinc-400 font-mono text-[11px]">({opt.stops === 0 ? 'Non-Stop Direct' : `${opt.stops} Stop`})</span>
                    </div>

                    <p className="text-xs text-zinc-400 font-sans">{opt.policyNotes}</p>
                  </div>

                  <div className="flex flex-col items-end justify-between space-y-3">
                    <span className="text-xs font-bold text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                      $0 Out-of-Pocket
                    </span>

                    <button
                      onClick={() => {
                        onSelectOption(opt);
                        onClose();
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        isCurrentSelected
                          ? 'bg-white text-black hover:bg-white/90 shadow-lg'
                          : 'glass-panel hover:bg-white/10 text-white border border-white/15'
                      }`}
                    >
                      {isCurrentSelected ? 'Active Flight' : 'Select Flight'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="text-xs text-zinc-400 bg-white/[0.02] p-3.5 rounded-xl border border-white/10 flex items-center space-x-2 font-mono">
          <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
          <span>All rebookings include baggage transfers, lounge access & seat assignments.</span>
        </div>
      </div>
    </div>
  );
};
