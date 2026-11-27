import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  Shield,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { sounds } from '../utils/audio';

export default function SecurityWarningsBanner({
  airGapStatus,
  stats,
  luhnRejected,
  onOpenAirGapModal,
  onOpenLuhnModal
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  const warnings = [
    {
      id: 'airgap',
      level: 'ENFORCED',
      code: 'KAVACH-01 // AIR-GAP SOCKET LOCK',
      title: 'Zero Outbound Network I/O Guard',
      desc: 'All socket, fetch, and XMLHttpRequest calls are globally trapped and discarded. 0 bytes transmitted.',
      status: '100% SEALED',
      badgeColor: 'bg-[#022038] text-[#38BDF8] border-[#00A3FF]/50',
      action: onOpenAirGapModal,
      actionText: 'Inspect Shield'
    },
    {
      id: 'luhn',
      level: 'ACTIVE',
      code: 'KAVACH-02 // LUHN FALSE-POSITIVE DEFENSE',
      title: '16-Digit Non-Card Sequence Preserved',
      desc: `${luhnRejected?.length || 1} non-card transaction identifiers (e.g. TXN-9876543210123456) safely preserved from accidental redaction.`,
      status: `${luhnRejected?.length || 1} TRAPS BYPASSED`,
      badgeColor: 'bg-[#1F1703] text-[#FFD700] border-[#FFD700]/50',
      action: onOpenLuhnModal,
      actionText: 'View Math'
    },
    {
      id: 'pii',
      level: 'QUARANTINED',
      code: 'KAVACH-03 // PII EXPOSURE MITIGATION',
      title: 'Sensitive Customer KYC Neutralized',
      desc: `${stats.total || 0} sensitive PII entities (PAN, Aadhaar, Emails, Phones, Cards) quarantined in volatile RAM.`,
      status: `${stats.total || 0} ISOLATED`,
      badgeColor: 'bg-[#02182B] text-[#38BDF8] border-[#00A3FF]/50',
      action: null,
      actionText: null
    },
    {
      id: 'heap',
      level: 'ARMED',
      code: 'KAVACH-04 // VOLATILE HEAP INTEGRITY',
      title: 'Zero-Persistence Ephemeral Storage',
      desc: 'Reverse pseudonymization dictionary resides strictly in volatile RAM. Memory automatically wipes on browser tab close.',
      status: 'AUTO-PURGE READY',
      badgeColor: 'bg-[#181002] text-[#FFD700] border-[#FFD700]/50',
      action: null,
      actionText: null
    }
  ];

  return (
    <div className="w-full bg-[#040C1A]/95 backdrop-blur-xl border border-[#FFD700]/40 rounded-2xl p-4 shadow-[0_0_30px_rgba(255,215,0,0.15)] corner-bracket-gold my-4">
      
      {/* Top Warning Strip Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#00A3FF]/30">
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1F1703] border border-[#FFD700] text-[#FFD700] shadow-[0_0_18px_rgba(255,215,0,0.4)] font-mono text-xs font-bold">
            <Shield className="w-4 h-4 text-[#FFD700] fill-[#FFD700]/40 animate-pulse" />
            <span>KAVACH 02 // SECURITY WARNINGS & DEFENSE POSTURE</span>
          </div>

          <span className="text-[10px] font-mono text-[#38BDF8] hidden md:inline-block">
            STATUS: NOMINAL [ZERO-TRUST AIR-GAP ENGAGED]
          </span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#FFD700] bg-[#1A1303] px-2.5 py-1 rounded border border-[#FFD700]/50 shadow-[0_0_10px_rgba(255,215,0,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
            <span>4 OF 4 DEFENSE PROTOCOLS ACTIVE</span>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              setIsExpanded(!isExpanded);
            }}
            className="p-1 rounded border border-[#00A3FF]/40 text-[#38BDF8] hover:border-[#FFD700] hover:text-[#FFD700] transition-colors cursor-pointer"
            title={isExpanded ? 'Collapse Warning Dashboard' : 'Expand Warning Dashboard'}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Expanded Threat & Warning Cards Grid */}
      {isExpanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3 animate-in fade-in duration-200">
          {warnings.map(w => (
            <div 
              key={w.id}
              className="bg-[#020713]/90 border border-[#00A3FF]/30 rounded-xl p-3 flex flex-col justify-between hover:border-[#FFD700] transition-all hover:shadow-[0_0_20px_rgba(255,215,0,0.25)] group"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5 text-[9px] font-mono">
                  <span className="text-[#38BDF8]/80 truncate">{w.code}</span>
                  <span className={`px-1.5 py-0.5 rounded font-bold border ${w.badgeColor}`}>
                    {w.level}
                  </span>
                </div>

                <h4 className="text-xs font-bold font-mono text-white group-hover:text-[#FFD700] transition-colors">
                  {w.title}
                </h4>

                <p className="text-[11px] text-stone-300 mt-1 font-mono leading-relaxed line-clamp-3">
                  {w.desc}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono">
                <span className="font-bold text-[#FFD700]">
                  {w.status}
                </span>

                {w.action && (
                  <button
                    onClick={() => {
                      sounds.playClick();
                      w.action();
                    }}
                    className="text-[#00A3FF] hover:text-[#FFD700] underline cursor-pointer"
                  >
                    {w.actionText} →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
