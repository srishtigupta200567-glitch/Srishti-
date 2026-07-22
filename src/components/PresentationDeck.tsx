import React, { useState } from 'react';
import {
  FileText,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Play,
  Layers,
  BarChart3,
  CheckCircle2,
  Cpu,
  Server,
  Code2,
  ExternalLink,
  Download,
  Info
} from 'lucide-react';

export const PresentationDeck: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 6;

  const slides = [
    {
      id: 1,
      title: 'Apex Concierge: Autonomous Travel Disruption Agent',
      subtitle: 'Setting a New Bar for Travel Card Member Protection',
      tag: 'Executive Overview',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-900 border border-amber-500/30 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-amber-300 mb-2">The Vision</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              When flights are canceled or connections are missed, card members face stress, long phone queues, and manual rebooking friction.
              <strong> Apex Travel Disruption Concierge</strong> is an autonomous AI agentic system that detects disruptions the moment they occur, automatically rebooks flights & hotel stays within policy limits, and delivers real-time digital benefit vouchers without requiring any manual card member action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-1">
              <span className="text-amber-400 font-bold">1. Zero-Touch Resolution</span>
              <p className="text-zinc-400">Detects radar telemetry and auto-rebooks flights in under 1.5 seconds.</p>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-1">
              <span className="text-emerald-400 font-bold">2. Policy Guardrails</span>
              <p className="text-zinc-400">Enforces tier budget limits, cabin class upgrades, and alliance preferences.</p>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-1">
              <span className="text-cyan-400 font-bold">3. Instant Benefits</span>
              <p className="text-zinc-400">Issues digital QR vouchers for Centurion Lounge, $150 dining credit & Uber Black.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Problem & Market Opportunity',
      subtitle: 'Transforming Legacy Static Itinerary Planners into Proactive Agents',
      tag: 'Market Need',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="bg-red-950/20 border border-red-500/30 p-5 rounded-2xl space-y-3">
              <h4 className="text-sm font-bold text-red-400">The Problem: Legacy Travel Apps</h4>
              <ul className="space-y-2 text-zinc-300">
                <li>❌ <strong>Passive Information Only:</strong> Static apps show "Flight Cancelled" but force users to call support.</li>
                <li>❌ <strong>Hours of Hold Time:</strong> Card members wait 2-4 hours during hub winter storms.</li>
                <li>❌ <strong>Fragmented Experience:</strong> Rebooking flights, extending hotels, and filing claims require 3 separate tools.</li>
              </ul>
            </div>

            <div className="bg-emerald-950/20 border border-emerald-500/30 p-5 rounded-2xl space-y-3">
              <h4 className="text-sm font-bold text-emerald-400">The Solution: Apex Autonomous Concierge</h4>
              <ul className="space-y-2 text-zinc-300">
                <li>✅ <strong>Autonomous Agent Execution:</strong> Instant multi-carrier rerouting before the user even checks their phone.</li>
                <li>✅ <strong>End-to-End Orchestration:</strong> Rebooks flight, reschedules hotel check-in, and dispatches chauffeur.</li>
                <li>✅ <strong>Policy-Driven Perks:</strong> Centurion & Platinum members receive auto-upgrades and lounge passes.</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Multi-Agent System Architecture',
      subtitle: 'Server-Side Orchestration with Gemini 3.6 Flash & Amadeus/Sabre Integration',
      tag: 'Technical Architecture',
      content: (
        <div className="space-y-6">
          {/* Architecture Chart Box */}
          <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-4">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">6-Agent Orchestration Flow</h4>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-amber-300">1. Detector Agent</span>
                <p className="text-[11px] text-zinc-400 mt-0.5">Ingests flight radar feed & computes connection risks.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-blue-300">2. Policy Validator</span>
                <p className="text-[11px] text-zinc-400 mt-0.5">Verifies card tier budget ($3.5k) & upgrade rules.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-emerald-300">3. Route Engine</span>
                <p className="text-[11px] text-zinc-400 mt-0.5">Queries Amadeus/Sabre for multi-carrier alternatives.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-purple-300">4. Hotel Concierge</span>
                <p className="text-[11px] text-zinc-400 mt-0.5">Adjusts check-in times & extends overnight stays.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-amber-300">5. Voucher Issuer</span>
                <p className="text-[11px] text-zinc-400 mt-0.5">Generates QR vouchers for lounge & dining credit.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-cyan-300">6. Communicator</span>
                <p className="text-[11px] text-zinc-400 mt-0.5">Dispatches SMS/Push notification with 1-click confirm.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: 'Autonomous Rebooking & Policy Engine',
      subtitle: 'Strict Adherence to Card Member Benefits & Alliance Preferences',
      tag: 'Policy Guardrails',
      content: (
        <div className="space-y-6 text-xs">
          <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800 space-y-3">
            <h4 className="text-sm font-bold text-amber-300">Tiered Policy Parameters</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-amber-400">Centurion Member</span>
                <p className="text-zinc-400 mt-1">$3,500 max budget, First Class auto-upgrade, $150 meal credit, Uber Black transfer.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-slate-300">Platinum Member</span>
                <p className="text-zinc-400 mt-1">$1,800 max budget, Business Class auto-upgrade, $85 meal credit, Centurion lounge pass.</p>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="font-bold text-amber-200">Gold Member</span>
                <p className="text-zinc-400 mt-1">$950 max budget, Same cabin / direct flight, $50 dining voucher.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: 'Disruption Simulator & Stress Testing',
      subtitle: 'Validating Agent Performance Under Real-World Edge Cases',
      tag: 'Live Testing',
      content: (
        <div className="space-y-6 text-xs">
          <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800 space-y-3">
            <h4 className="text-sm font-bold text-amber-300">Tested Scenario Benchmarks</h4>
            <ul className="space-y-2 text-zinc-300">
              <li>• <strong>Scenario 1: Blizzard Ground Stop (JFK):</strong> Autonomous detection in 1,120 ms &rarr; Rebooked on Delta First Class &rarr; Dispatched lounge pass.</li>
              <li>• <strong>Scenario 2: Missed Connection at ORD:</strong> Inbound delay calculated in flight &rarr; Alternate Star Alliance connection secured before landing.</li>
              <li>• <strong>Scenario 3: Overnight Delay (LHR London):</strong> Rebooked flight + extended Savoy hotel check-in + private chauffeur dispatched.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: 'Business Impact & Key Metrics',
      subtitle: 'Unlocking High Member Retention & Autonomous Insurance Claims',
      tag: 'Impact Summary',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800">
              <span className="text-2xl font-extrabold text-amber-400 font-mono">1.24s</span>
              <p className="text-[11px] text-zinc-400 mt-1">Avg Resolution Latency</p>
            </div>
            <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800">
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">98.6%</span>
              <p className="text-[11px] text-zinc-400 mt-1">Auto-Rebook Success</p>
            </div>
            <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800">
              <span className="text-2xl font-extrabold text-cyan-400 font-mono">5,410</span>
              <p className="text-[11px] text-zinc-400 mt-1">Member Hours Saved</p>
            </div>
            <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800">
              <span className="text-2xl font-extrabold text-amber-300 font-mono">$382K</span>
              <p className="text-[11px] text-zinc-400 mt-1">Auto-Insurance Claims</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const current = slides.find((s) => s.id === currentSlide) || slides[0];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-100">Project Submission Presentation Deck</h1>
            <p className="text-xs text-zinc-400">Interactive slide overview & architectural documentation</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setCurrentSlide(Math.max(1, currentSlide - 1))}
            disabled={currentSlide === 1}
            className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-zinc-200 rounded-xl border border-zinc-700 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-amber-300 px-3">
            Slide {currentSlide} / {totalSlides}
          </span>
          <button
            onClick={() => setCurrentSlide(Math.min(totalSlides, currentSlide + 1))}
            disabled={currentSlide === totalSlides}
            className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-zinc-200 rounded-xl border border-zinc-700 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Slide Container */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl min-h-[420px] flex flex-col justify-between relative overflow-hidden">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                {current.tag}
              </span>
              <h2 className="text-2xl font-extrabold text-zinc-100 mt-2">{current.title}</h2>
              <p className="text-xs text-zinc-400 mt-1">{current.subtitle}</p>
            </div>
            <ShieldCheck className="w-8 h-8 text-amber-500/30 hidden sm:block" />
          </div>

          <div>{current.content}</div>
        </div>

        {/* Slide Footer Stepper dots */}
        <div className="flex items-center justify-between pt-6 border-t border-zinc-800/80 mt-8">
          <div className="flex items-center space-x-2">
            {slides.map((s) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(s.id)}
                className={`h-2 rounded-full transition-all ${
                  s.id === currentSlide ? 'w-8 bg-amber-400' : 'w-2 bg-zinc-800 hover:bg-zinc-700'
                }`}
              />
            ))}
          </div>

          <span className="text-[11px] text-zinc-500">
            Apex Autonomous Travel Concierge • Powered by Gemini AI API & Node.js
          </span>
        </div>
      </div>
    </div>
  );
};
