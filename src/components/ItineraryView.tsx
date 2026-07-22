import React from 'react';
import {
  Plane,
  Clock,
  MapPin,
  Hotel,
  Car,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ChevronRight,
  Sparkles,
  Ticket,
  ArrowRight,
  Info
} from 'lucide-react';
import { MemberProfile, Itinerary, DisruptionResolution, DisruptionEvent } from '../types';

interface ItineraryViewProps {
  member: MemberProfile;
  itinerary: Itinerary;
  activeResolution: DisruptionResolution | null;
  activeDisruption: DisruptionEvent | null;
  onOpenRebookingModal: () => void;
  onOpenVoucherVault: () => void;
  onTriggerSimulator: () => void;
  isSimulating: boolean;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  member,
  itinerary,
  activeResolution,
  activeDisruption,
  onOpenRebookingModal,
  onOpenVoucherVault,
  onTriggerSimulator,
  isSimulating,
}) => {
  const isDisrupted = !!activeDisruption;
  const isResolved = !!activeResolution;

  return (
    <div className="space-y-6">
      {/* Active Protection Bar & Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{member.cardTier} MEMBER CONCIERGE ACTIVE</span>
              </span>
              <span className="text-xs text-zinc-400">Policy Limit: ${member.policy.maxAutoRebookBudget.toLocaleString()}</span>
            </div>
            <h1 className="text-2xl font-bold text-zinc-100 tracking-tight">{itinerary.title}</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Member ID: <span className="text-zinc-200 font-mono">{member.id}</span> • Real-Time Radar Monitoring Enabled
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {isDisrupted && !isResolved && (
              <div className="flex items-center space-x-2 bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-2 rounded-xl text-xs font-semibold animate-pulse">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span>Analyzing Disruption Telemetry...</span>
              </div>
            )}

            {isResolved && (
              <button
                onClick={onOpenVoucherVault}
                className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
              >
                <Ticket className="w-4 h-4" />
                <span>View VIP Vouchers ({activeResolution.vouchersIssued.length})</span>
              </button>
            )}

            <button
              onClick={onTriggerSimulator}
              disabled={isSimulating}
              className="flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>{isSimulating ? 'Simulating...' : 'Test Disruption Scenario'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Disruption Alert & Auto-Resolution Summary Box (If Disrupted/Resolved) */}
      {isResolved && activeResolution && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border-l-4 border-l-red-500/50 bg-red-500/5 shadow-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 status-glow-red animate-pulse"></div>
                <h2 className="text-xl font-semibold mb-0.5 text-white">Disruption Detected & Resolved</h2>
              </div>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">
                Real-time intelligence from Sabre GDS • Execution speed: <span className="text-emerald-400 font-bold">{activeResolution.detectionSpeedMs}ms</span>
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-[10px] uppercase font-bold tracking-widest border border-red-500/30">
              High Priority Auto-Resolved
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div className="opacity-50 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="text-[10px] uppercase tracking-widest opacity-60 mb-2 font-mono">Original Disrupted Flight</div>
              <div className="text-base font-light text-zinc-300">BA249 • London Heathrow (LHR)</div>
              <div className="text-2xl font-semibold text-red-400 my-1 font-mono">CANCELED</div>
              <div className="text-xs text-zinc-400">Scheduled 15:45 Departure • Weather Ground Stop</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-white/15 bg-white/[0.04]">
              <div className="text-[10px] uppercase tracking-widest accent-text mb-2 font-mono flex items-center justify-between">
                <span>Proactive Rebooking</span>
                <span className="text-emerald-400 font-bold">100% COVERED</span>
              </div>
              <div className="text-base font-light text-white">
                {activeResolution.selectedOption.airline} {activeResolution.selectedOption.flightNumber} ({activeResolution.selectedOption.cabinClass})
              </div>
              <div className="text-2xl font-semibold text-white my-1 font-mono flex items-center gap-2">
                CONFIRMED <CheckCircle2 className="w-5 h-5 text-emerald-400 inline" />
              </div>
              <div className="text-xs text-zinc-300 mt-1">
                Departs {activeResolution.selectedOption.departureTime} • Seat {activeResolution.selectedOption.seatAssignment || '12A'} • Seat Available: {activeResolution.selectedOption.seatsAvailable}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-zinc-400 font-mono">
              Zero manual action required. All changes executed within member policy limit (${member.policy.maxAutoRebookBudget}).
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenVoucherVault}
                className="px-4 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-white/90 transition-all shadow-lg"
              >
                Claim Vouchers (${activeResolution.totalCostCovered})
              </button>
              <button
                onClick={onOpenRebookingModal}
                className="px-4 py-2 glass-panel text-white text-xs font-semibold rounded-lg hover:bg-white/10 transition-all border border-white/15"
              >
                Compare Alternatives
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flight Route Visualizer Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-zinc-800 text-amber-400">
              <Plane className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-100">Live Flight Legs & Telemetry</h2>
              <p className="text-xs text-zinc-400">Tracked via Amadeus/Sabre Radar Feed</p>
            </div>
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700 font-medium">
            Active Journey
          </span>
        </div>

        {/* Legs Stepper Timeline */}
        <div className="space-y-6">
          {itinerary.legs.map((leg, index) => {
            const isCurrentDisrupted = isDisrupted && activeDisruption?.flightNumber === leg.flightNumber;
            const isCurrentRebooked = isResolved && activeResolution?.selectedOption;

            return (
              <div
                key={leg.id}
                className={`relative p-5 rounded-2xl border transition-all ${
                  isCurrentDisrupted
                    ? 'bg-red-950/20 border-red-500/40 shadow-red-900/10'
                    : isCurrentRebooked && index === 0
                    ? 'bg-amber-950/20 border-amber-500/40'
                    : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Flight Info */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-amber-400 font-bold text-sm shrink-0 border border-zinc-700">
                      {leg.airlineCode}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-zinc-100">{leg.airline}</span>
                        <span className="text-xs text-zinc-400 font-mono bg-zinc-800 px-2 py-0.5 rounded">
                          {isCurrentRebooked && index === 0 ? activeResolution.selectedOption.flightNumber : leg.flightNumber}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-zinc-800 text-amber-300 border border-amber-500/20">
                          {isCurrentRebooked && index === 0 ? activeResolution.selectedOption.cabinClass : leg.cabinClass}
                        </span>
                      </div>

                      {/* Route Airport codes */}
                      <div className="flex items-center space-x-3 mt-2">
                        <div className="text-left">
                          <span className="text-lg font-extrabold text-zinc-100 font-mono">{leg.departureAirport.code}</span>
                          <p className="text-[11px] text-zinc-400">{leg.departureAirport.city}</p>
                          <p className="text-xs text-amber-300/90 font-medium mt-0.5">{leg.departureTime}</p>
                        </div>

                        <div className="flex flex-col items-center px-4">
                          <span className="text-[10px] text-zinc-500 mb-1">Direct Flight</span>
                          <div className="w-24 h-0.5 bg-gradient-to-r from-amber-500/40 via-amber-400 to-amber-500/40 relative">
                            <Plane className="w-3.5 h-3.5 text-amber-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90" />
                          </div>
                          <span className="text-[10px] text-zinc-400 mt-1">{leg.aircraft}</span>
                        </div>

                        <div className="text-right">
                          <span className="text-lg font-extrabold text-zinc-100 font-mono">{leg.arrivalAirport.code}</span>
                          <p className="text-[11px] text-zinc-400">{leg.arrivalAirport.city}</p>
                          <p className="text-xs text-amber-300/90 font-medium mt-0.5">{leg.arrivalTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Flight Status Pill & Seat / Gate details */}
                  <div className="flex flex-wrap md:flex-col items-start md:items-end justify-between md:justify-center gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-zinc-800">
                    {isCurrentDisrupted && !isResolved && (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>DISRUPTION DETECTED</span>
                      </span>
                    )}

                    {isCurrentRebooked && index === 0 ? (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>AUTONOMOUSLY REBOOKED</span>
                      </span>
                    ) : (
                      !isCurrentDisrupted && (
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>ON TIME</span>
                        </span>
                      )
                    )}

                    <div className="text-xs text-zinc-400 space-x-3 font-mono">
                      <span>Gate: <strong className="text-zinc-200">{leg.gate}</strong></span>
                      <span>Terminal: <strong className="text-zinc-200">{leg.terminal}</strong></span>
                      <span>Seat: <strong className="text-amber-300">{leg.seat}</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hotel & Ground Transfer Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hotel Booking Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-zinc-800 text-amber-400">
                  <Hotel className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-100">Hotel Accommodation</h3>
                  <p className="text-xs text-zinc-400">Luxe Partner Collection</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {itinerary.hotelBookings[0]?.status || 'CONFIRMED'}
              </span>
            </div>

            {itinerary.hotelBookings.map((hotel) => (
              <div key={hotel.id} className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-zinc-100 text-sm">{hotel.hotelName}</h4>
                  <span className="text-xs text-amber-400 font-semibold">★ {hotel.rating}</span>
                </div>
                <p className="text-xs text-zinc-400">{hotel.city} • Room: {hotel.roomType}</p>
                <div className="flex items-center justify-between text-xs text-zinc-300 pt-2 border-t border-zinc-800">
                  <span>Check-in: <strong>{hotel.checkIn}</strong></span>
                  <span>Confirmation: <strong className="font-mono text-amber-300">{hotel.confirmationCode}</strong></span>
                </div>
              </div>
            ))}
          </div>

          {activeResolution && (
            <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
              <span>{activeResolution.hotelAction}</span>
            </div>
          )}
        </div>

        {/* Ground Transfer Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-zinc-800 text-amber-400">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-100">Airport Transfer & Chauffeur</h3>
                  <p className="text-xs text-zinc-400">Uber Black / VIP Transfer Guarantee</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                ACTIVE VOUCHER
              </span>
            </div>

            <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-800 space-y-2">
              {itinerary.transfers.length > 0 ? (
                itinerary.transfers.map((trans) => (
                  <div key={trans.id} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-zinc-100 text-sm">{trans.provider}</span>
                      <span className="text-xs text-emerald-400 font-mono">${trans.estimatedCost} Covered</span>
                    </div>
                    <p className="text-xs text-zinc-400">Pickup: {trans.pickupLocation}</p>
                    <p className="text-xs text-zinc-400">Dropoff: {trans.dropoffLocation}</p>
                  </div>
                ))
              ) : (
                <div className="text-xs text-zinc-400 py-2">
                  Ground transfer voucher auto-issued upon arrival or disruption rebooking.
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onOpenVoucherVault}
            className="mt-4 w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
          >
            <Ticket className="w-4 h-4 text-amber-400" />
            <span>Open VIP Digital Voucher Vault</span>
          </button>
        </div>
      </div>
    </div>
  );
};
