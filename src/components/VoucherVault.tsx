import React, { useState } from 'react';
import { QrCode, Ticket, ShieldCheck, Coffee, Car, Hotel, Check, ExternalLink, Download } from 'lucide-react';
import { Voucher, MemberProfile } from '../types';

interface VoucherVaultProps {
  vouchers: Voucher[];
  member: MemberProfile;
}

export const VoucherVault: React.FC<VoucherVaultProps> = ({ vouchers, member }) => {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(vouchers[0] || null);
  const [redeemedIds, setRedeemedIds] = useState<string[]>([]);

  const handleRedeem = (id: string) => {
    if (!redeemedIds.includes(id)) {
      setRedeemedIds([...redeemedIds, id]);
    }
  };

  const getVoucherIcon = (type: Voucher['type']) => {
    switch (type) {
      case 'LOUNGE_PASS':
        return <Ticket className="w-5 h-5 text-amber-400" />;
      case 'MEAL_CREDIT':
        return <Coffee className="w-5 h-5 text-emerald-400" />;
      case 'GROUND_TRANSFER':
        return <Car className="w-5 h-5 text-cyan-400" />;
      case 'HOTEL_STAY':
        return <Hotel className="w-5 h-5 text-purple-400" />;
      case 'INSURANCE_CLAIM':
        return <ShieldCheck className="w-5 h-5 text-blue-400" />;
      default:
        return <Ticket className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Ticket className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-light tracking-tight text-white">Card Member Digital Benefits & Voucher Vault</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5 font-mono">
            Auto-issued digital passes for lounge access, dining per-diem, transfers & insurance claims
          </p>
        </div>

        <span className="text-xs font-mono px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/30 rounded-full">
          {member.cardTier} VIP Perks
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Voucher List */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Issued Vouchers ({vouchers.length})</h3>
          {vouchers.map((v) => {
            const isRedeemed = redeemedIds.includes(v.id);
            const isSelected = selectedVoucher?.id === v.id;

            return (
              <div
                key={v.id}
                onClick={() => setSelectedVoucher(v)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'glass-panel bg-white/[0.06] border-blue-500/50 shadow-md status-glow'
                    : 'glass-panel bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-white/5 rounded-lg shrink-0 border border-white/10">
                      {getVoucherIcon(v.type)}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">{v.title}</h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5 font-mono">{v.merchant}</p>
                      {v.amount > 0 && (
                        <p className="text-xs font-mono font-bold text-emerald-400 mt-1">${v.amount} Value</p>
                      )}
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    isRedeemed
                      ? 'bg-white/10 text-zinc-500'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {isRedeemed ? 'REDEEMED' : 'READY'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Voucher Detail & QR Display */}
        {selectedVoucher && (
          <div className="lg:col-span-2 glass-panel bg-black/40 border border-white/10 rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                    {getVoucherIcon(selectedVoucher.type)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{selectedVoucher.title}</h3>
                    <p className="text-xs text-zinc-400 font-mono">{selectedVoucher.merchant}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-zinc-400 font-mono">Voucher Code</span>
                  <p className="text-sm font-mono font-bold text-blue-300">{selectedVoucher.code}</p>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed bg-white/[0.02] p-3 rounded-lg border border-white/10 font-sans">
                {selectedVoucher.description}
              </p>

              {/* QR Code Digital Render Box */}
              <div className="glass-panel bg-black/60 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center space-y-3">
                <div className="p-4 bg-white rounded-xl shadow-2xl border border-zinc-200">
                  <QrCode className="w-32 h-32 text-zinc-950" />
                </div>
                <span className="text-xs text-zinc-400 font-mono">Present QR code to merchant or lounge front desk</span>
                <span className="text-[10px] text-zinc-500 font-mono">Valid until {selectedVoucher.expiryDate}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs text-zinc-400 font-mono">
                100% Backed by Card Protections
              </span>

              <button
                onClick={() => handleRedeem(selectedVoucher.id)}
                disabled={redeemedIds.includes(selectedVoucher.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all ${
                  redeemedIds.includes(selectedVoucher.id)
                    ? 'bg-white/10 text-zinc-500 cursor-not-allowed'
                    : 'bg-white text-black hover:bg-white/90 shadow-lg'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{redeemedIds.includes(selectedVoucher.id) ? 'Voucher Redeemed' : 'Simulate QR Redeem'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
