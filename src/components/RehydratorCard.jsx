import React, { useState } from 'react';
import {
  RotateCcw,
  Trash2,
  Bot,
  Zap,
  KeyRound,
  ShieldCheck,
  Shield
} from 'lucide-react';
import { rehydrateText } from '../utils/piiEngine';
import { sounds } from '../utils/audio';

export default function RehydratorCard({
  sessionMappings,
  onPurgeRAM,
  redactionMode
}) {
  const [llmPromptInput, setLlmPromptInput] = useState(
    'Refund of INR 14,500 has been verified and approved for customer USER_01. A confirmation SMS was dispatched to PHONE_01. Reversal to credit card CARD_01 will settle in 48 hours for PAN_01.'
  );

  const activeTokensCount = Object.keys(sessionMappings.reverse || {}).length;
  const rehydrationResult = rehydrateText(llmPromptInput, sessionMappings.reverse || {});

  const handleLoadSimulatedReply = (type) => {
    sounds.playClick();
    if (type === 'refund') {
      setLlmPromptInput(
        'Dear Compliance Desk: Refund of INR 14,500 approved for customer USER_01 (KYC Verified under PAN_01). Card account CARD_01 will receive the credit. Audit notification sent to billing node IP_01.'
      );
    } else if (type === 'clinic') {
      setLlmPromptInput(
        'Clinical Telehealth Assessment for USER_01: Patient vitals verified against UID AADHAAR_01. Follow-up SMS transmitted to PHONE_01 with electronic prescription issued by clinic server IP_01.'
      );
    }
  };

  return (
    <section id="section-rehydrator" className="hud-panel-gold rounded-2xl p-5 text-white corner-bracket-gold flex flex-col justify-between">
      
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#FFD700]/30">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#FFD700] fill-[#FFD700]/40 animate-pulse" />
            <h3 className="text-sm font-extrabold font-mono tracking-wider text-[#FFD700]">
              IN-RAM AI RE-HYDRATOR
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-[#FFD700]">
            <KeyRound className="w-3.5 h-3.5 text-[#FFD700]" />
            <span className="font-bold">{activeTokensCount}</span>
            <span className="text-stone-300">In RAM</span>
          </div>
        </div>

        <p className="text-[11px] text-stone-300 mt-2 font-mono leading-relaxed">
          Paste untrusted external LLM replies with <code className="text-[#FFD700] font-bold">USER_01</code> or <code className="text-[#FFD700] font-bold">CARD_01</code>. Real customer data is restored strictly inside client RAM without contacting cloud APIs.
        </p>

        {/* Quick Simulator Buttons */}
        <div className="flex items-center gap-2 mt-3 mb-2 flex-wrap">
          <span className="text-[10px] font-mono text-[#38BDF8]">Simulate LLM:</span>
          <button
            onClick={() => handleLoadSimulatedReply('refund')}
            className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-[#040C1A] hover:bg-[#FFD700] hover:text-black text-[#FFD700] border border-[#FFD700]/40 transition-colors cursor-pointer flex items-center gap-1"
          >
            <Bot className="w-3 h-3 text-[#FFD700]" />
            FinTech Reply
          </button>
          <button
            onClick={() => handleLoadSimulatedReply('clinic')}
            className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-[#040C1A] hover:bg-[#FFD700] hover:text-black text-[#FFD700] border border-[#FFD700]/40 transition-colors cursor-pointer flex items-center gap-1"
          >
            <Bot className="w-3 h-3 text-[#FFD700]" />
            Clinical Reply
          </button>
        </div>

        {/* LLM Response Input */}
        <div className="mt-2">
          <label className="block text-[10px] font-mono text-[#FFD700]/90 mb-1">
            EXTERNAL LLM GENERATED TEXT (CONTAINS PSEUDONYMS):
          </label>
          <textarea
            value={llmPromptInput}
            onChange={(e) => setLlmPromptInput(e.target.value)}
            rows={3}
            placeholder="Paste LLM output containing USER_01, CARD_01, PAN_01..."
            className="w-full bg-[#02050B] border border-[#FFD700]/30 rounded-xl p-2.5 font-mono text-xs text-stone-200 focus:outline-none focus:border-[#FFD700] resize-none custom-scrollbar-kavach"
          />
        </div>

        {/* Restored Output Box */}
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-mono text-[#FFD700] font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#FFD700]" />
              RESTORED TRUE CLIENT DATA [BROWSER HEAP]:
            </span>
            <span className="text-[9px] font-mono text-[#38BDF8]">
              {rehydrationResult.replacedCount} restored
            </span>
          </div>

          <div className="bg-[#02050B] border border-[#FFD700]/40 rounded-xl p-2.5 font-mono text-xs leading-relaxed text-[#FFD700] min-h-[75px] max-h-[110px] overflow-auto custom-scrollbar-kavach select-text shadow-[inset_0_0_15px_rgba(255,215,0,0.1)]">
            {activeTokensCount === 0 ? (
              <span className="text-stone-400 italic">
                (No active RAM mappings found. Use "Consistent Pseudonymization" mode in the Workbench to generate deterministic RAM keys.)
              </span>
            ) : (
              rehydrationResult.restoredText
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Panic Vault Purge Session RAM */}
      <div className="mt-4 pt-3 border-t border-[#FFD700]/20 flex items-center justify-between gap-3">
        <div className="text-[10px] font-mono text-stone-300 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>RAM volatile cache (auto-wiped on close)</span>
        </div>

        <button
          onClick={() => {
            sounds.playPurge();
            onPurgeRAM();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold cursor-pointer border border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)] active:scale-95 transition-all"
          title="Instantly wipe all session mappings from memory"
        >
          <Trash2 className="w-3.5 h-3.5 text-white" />
          <span>Purge Session RAM</span>
        </button>
      </div>

    </section>
  );
}
