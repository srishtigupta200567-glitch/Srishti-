import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ItineraryView } from './components/ItineraryView';
import { AgentThoughtTrace } from './components/AgentThoughtTrace';
import { RebookingOptionsModal } from './components/RebookingOptionsModal';
import { VoucherVault } from './components/VoucherVault';
import { DisruptionSimulator } from './components/DisruptionSimulator';
import { CommandCenterAnalytics } from './components/CommandCenterAnalytics';
import { PresentationDeck } from './components/PresentationDeck';
import { ConciergeChat } from './components/ConciergeChat';

import { MOCK_MEMBER_PROFILES, MOCK_ITINERARIES, INITIAL_ANALYTICS, PRESET_DISRUPTION_SCENARIOS } from './data/mockData';
import { MemberProfile, Itinerary, DisruptionEvent, DisruptionResolution, RebookingOption } from './types';

export default function App() {
  const [currentMember, setCurrentMember] = useState<MemberProfile>(MOCK_MEMBER_PROFILES[0]);
  const [itinerary, setItinerary] = useState<Itinerary>(MOCK_ITINERARIES['mem_centurion_01']);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'simulator' | 'analytics' | 'presentation'>('itinerary');

  const [activeDisruption, setActiveDisruption] = useState<DisruptionEvent | null>(null);
  const [activeResolution, setActiveResolution] = useState<DisruptionResolution | null>(null);
  const [recentResolutions, setRecentResolutions] = useState<DisruptionResolution[]>([]);

  const [isSimulating, setIsSimulating] = useState(false);
  const [isRebookingModalOpen, setIsRebookingModalOpen] = useState(false);
  const [isVoucherVaultOpen, setIsVoucherVaultOpen] = useState(false);

  const [analytics, setAnalytics] = useState(INITIAL_ANALYTICS);

  // Switch card member profile
  const handleSelectMember = (m: MemberProfile) => {
    setCurrentMember(m);
    const newItin = MOCK_ITINERARIES[m.id] || MOCK_ITINERARIES['mem_centurion_01'];
    setItinerary(newItin);
    setActiveDisruption(null);
    setActiveResolution(null);
  };

  // Run disruption scenario test
  const handleRunScenario = async (disruption: DisruptionEvent) => {
    setActiveDisruption(disruption);
    setIsSimulating(true);

    try {
      const response = await fetch('/api/disruptions/detect-and-resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          member: currentMember,
          itinerary,
          disruption
        })
      });

      const data: DisruptionResolution = await response.json();
      setActiveResolution(data);
      setRecentResolutions((prev) => [data, ...prev]);

      // Update analytics stats
      setAnalytics((prev) => ({
        ...prev,
        totalDisruptionsDetected: prev.totalDisruptionsDetected + 1,
        totalVouchersIssuedValue: prev.totalVouchersIssuedValue + (data.totalCostCovered || 300)
      }));

      // Auto navigate to itinerary view to display the live resolution
      setActiveTab('itinerary');
    } catch (err) {
      console.error('Failed to run disruption scenario:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  // Reset disruption
  const handleResetItinerary = () => {
    setActiveDisruption(null);
    setActiveResolution(null);
    setItinerary(MOCK_ITINERARIES[currentMember.id] || MOCK_ITINERARIES['mem_centurion_01']);
  };

  // Change selected flight option
  const handleSelectRebookingOption = (opt: RebookingOption) => {
    if (activeResolution) {
      const updatedResolution = {
        ...activeResolution,
        selectedOption: opt,
        reasoningSummary: `Manually confirmed alternative reroute on ${opt.airline} ${opt.flightNumber} (${opt.cabinClass}). Seat assignment updated.`
      };
      setActiveResolution(updatedResolution);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased selection:bg-amber-500 selection:text-zinc-950">
      {/* Top Navbar */}
      <Navbar
        currentMember={currentMember}
        allMembers={MOCK_MEMBER_PROFILES}
        onSelectMember={handleSelectMember}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isSimulating={isSimulating}
        hasActiveDisruption={!!activeDisruption}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'itinerary' && (
          <div className="space-y-8">
            <ItineraryView
              member={currentMember}
              itinerary={itinerary}
              activeResolution={activeResolution}
              activeDisruption={activeDisruption}
              onOpenRebookingModal={() => setIsRebookingModalOpen(true)}
              onOpenVoucherVault={() => setIsVoucherVaultOpen(true)}
              onTriggerSimulator={() => {
                const preset = PRESET_DISRUPTION_SCENARIOS[0];
                handleRunScenario({
                  id: `dis_${Date.now()}`,
                  itineraryId: itinerary.id,
                  flightNumber: preset.flightNumber,
                  type: preset.type,
                  severity: preset.severity,
                  description: preset.description,
                  timestamp: new Date().toLocaleTimeString(),
                  location: preset.location,
                  impactMinutes: preset.impactMinutes,
                  cause: preset.cause
                });
              }}
              isSimulating={isSimulating}
            />

            {/* If a resolution exists, render the live Agent Thought Trace */}
            {activeResolution && (
              <AgentThoughtTrace resolution={activeResolution} />
            )}
          </div>
        )}

        {activeTab === 'simulator' && (
          <DisruptionSimulator
            currentMember={currentMember}
            onRunScenario={handleRunScenario}
            onReset={handleResetItinerary}
            isSimulating={isSimulating}
            activeDisruption={activeDisruption}
          />
        )}

        {activeTab === 'analytics' && (
          <CommandCenterAnalytics
            stats={analytics}
            recentResolutions={recentResolutions}
          />
        )}

        {activeTab === 'presentation' && (
          <PresentationDeck />
        )}
      </main>

      {/* Rebooking Options Modal */}
      {activeResolution && (
        <RebookingOptionsModal
          isOpen={isRebookingModalOpen}
          onClose={() => setIsRebookingModalOpen(false)}
          resolution={activeResolution}
          onSelectOption={handleSelectRebookingOption}
        />
      )}

      {/* Voucher Vault Drawer/Modal */}
      {isVoucherVaultOpen && activeResolution && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setIsVoucherVaultOpen(false)}
                className="px-3 py-1 bg-zinc-800 text-zinc-300 rounded-lg text-xs font-bold hover:bg-zinc-700"
              >
                Close Vault
              </button>
            </div>
            <VoucherVault vouchers={activeResolution.vouchersIssued} member={currentMember} />
          </div>
        </div>
      )}

      {/* AI Concierge Chat Bot */}
      <ConciergeChat
        member={currentMember}
        itinerary={itinerary}
        resolution={activeResolution}
      />
    </div>
  );
}
