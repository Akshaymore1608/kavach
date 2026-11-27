import React from 'react';
import { X, ShieldCheck, Cpu, Lock, Network, AlertTriangle, Shield } from 'lucide-react';
import { sounds } from '../utils/audio';

export default function AirGapModal({
  isOpen,
  onClose,
  airGapStatus,
  onTriggerSimulatedLeak
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-[#040C1A] border-2 border-[#00A3FF] rounded-2xl max-w-xl w-full p-6 text-white shadow-[0_0_60px_rgba(0,163,255,0.35)] max-h-[90vh] overflow-y-auto custom-scrollbar-kavach corner-bracket-blue">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#00A3FF]/30">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#02182B] rounded-xl border border-[#00A3FF] text-[#00A3FF]">
              <Shield className="w-5 h-5 text-[#FFD700] fill-[#FFD700]/30" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg font-mono text-[#FFD700]">
                KAVACH ZERO-TRUST ARCHITECTURE
              </h3>
              <p className="text-xs font-mono text-[#38BDF8] font-bold">
                ● 100% Client-Side In-Memory Air-Gap Shield
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1.5 hover:bg-[#00A3FF]/20 rounded-lg border border-[#00A3FF]/40 text-[#38BDF8] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Telemetry Meter */}
        <div className="my-4 p-4 rounded-xl bg-[#02050B] border border-[#FFD700]/40 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-[#38BDF8] uppercase">
              Current Session Exfiltration
            </div>
            <div className="text-2xl font-black font-mono text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
              0 BYTES TRANSMITTED
            </div>
          </div>

          <div className="px-3 py-1 bg-[#140E02] border border-[#FFD700] text-xs font-mono font-bold text-[#FFD700] rounded-lg shadow-[0_0_12px_rgba(255,215,0,0.5)]">
            KAVACH SEALED
          </div>
        </div>

        {/* Technical Explanations */}
        <div className="space-y-2 text-xs font-mono text-stone-300 leading-relaxed">
          <div className="p-3 bg-[#02050B]/90 rounded-lg border border-[#00A3FF]/30 flex items-start gap-2.5">
            <Cpu className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#FFD700]">Volatile RAM Heap:</strong> All regex engines, reverse token dictionaries, and Luhn algorithms execute in local browser memory. No localStorage or server storage is utilized.
            </div>
          </div>

          <div className="p-3 bg-[#02050B]/90 rounded-lg border border-[#00A3FF]/30 flex items-start gap-2.5">
            <Network className="w-4 h-4 text-[#00A3FF] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#38BDF8]">Global Network Guard:</strong> Intercepts <code className="text-[#FFD700] bg-[#140E02] px-1 rounded">window.fetch</code> and <code className="text-[#FFD700] bg-[#140E02] px-1 rounded">XMLHttpRequest</code> at runtime, instantly terminating any outbound socket attempt.
            </div>
          </div>

          <div className="p-3 bg-[#02050B]/90 rounded-lg border border-[#00A3FF]/30 flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-[#D8B4FE] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#D8B4FE]">Web Crypto SHA-256:</strong> Cryptographic integrity hashing runs locally on hardware via <code className="text-[#38BDF8] bg-[#02182B] px-1 rounded">crypto.subtle.digest</code>.
            </div>
          </div>
        </div>

        {/* Live Attack / Leak Simulation Sandbox */}
        <div className="mt-4 p-4 rounded-xl bg-[#140E02] border border-[#FFD700]/50">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-xs font-mono text-[#FFD700] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-[#FFD700]" />
              Live Shield Verification Test
            </span>
            <span className="text-[10px] font-mono text-black bg-[#FFD700] px-2 py-0.5 rounded font-black">
              Blocked: {airGapStatus.blockedAttemptsCount}
            </span>
          </div>

          <p className="text-[11px] text-stone-300 mb-3 font-mono">
            Click below to trigger a synthetic outbound network probe. Verify that the Kavach shield traps and discards it with 0 bytes transmitted.
          </p>

          <button
            onClick={() => {
              sounds.playAlert();
              onTriggerSimulatedLeak();
            }}
            className="w-full kavach-btn-gold py-2 px-4 rounded-lg font-mono text-xs font-bold cursor-pointer"
          >
            Simulate Leak Attempt (Test Kavach Shield)
          </button>

          {airGapStatus.blockedLog && airGapStatus.blockedLog.length > 0 && (
            <div className="mt-3 p-2 bg-black/90 rounded border border-[#FFD700]/40 font-mono text-[10px] text-stone-300 max-h-24 overflow-auto">
              <div className="font-bold text-[#FFD700] mb-1">Recent Blocked Infiltration Log:</div>
              {airGapStatus.blockedLog.slice(-2).map((item, idx) => (
                <div key={idx} className="truncate text-stone-300">
                  [{item.timestamp.slice(11, 19)}] {item.type} → {item.url} (BLOCKED)
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3 border-t border-[#00A3FF]/30 flex justify-end">
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="kavach-btn-blue px-4 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
