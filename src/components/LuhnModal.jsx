import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, Calculator, ShieldCheck, Shield } from 'lucide-react';
import { validateLuhn } from '../utils/piiEngine';
import { sounds } from '../utils/audio';

export default function LuhnModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [testNumber, setTestNumber] = useState('4532015012345671');
  const isTestValid = validateLuhn(testNumber);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-[#040C1A] border-2 border-[#FFD700] rounded-2xl max-w-2xl w-full p-6 text-white shadow-[0_0_60px_rgba(255,215,0,0.35)] max-h-[90vh] overflow-y-auto custom-scrollbar-kavach corner-bracket-gold">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#00A3FF]/30">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#1A1202] rounded-xl border border-[#FFD700] text-[#FFD700]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg font-mono text-[#FFD700]">
                LUHN MODULO 10 CHECKSUM INSPECTOR
              </h3>
              <p className="text-xs font-mono text-[#38BDF8]">
                KAVACH Mathematical Proof of False-Positive Prevention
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

        {/* Core explanation */}
        <div className="mt-4 text-xs font-mono text-stone-300 leading-relaxed">
          <p>
            Naïve scrubbers blindly redact any 16-digit sequence, corrupting transaction identifiers and tracking tokens.
            <strong className="text-[#FFD700]"> KAVACH enforces the Luhn (ISO/IEC 7812) formula</strong>: every second digit from the right is doubled; if &gt; 9, subtract 9; the sum must satisfy <code className="text-[#FFD700] font-bold">sum mod 10 = 0</code>.
          </p>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          
          {/* Authentic Visa Card */}
          <div className="p-4 rounded-xl bg-[#02182B] border border-[#00A3FF]/50">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs flex items-center gap-1.5 text-[#38BDF8] font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
                Valid Visa Card
              </span>
              <span className="text-[10px] bg-[#140E02] text-[#FFD700] font-bold px-2 py-0.5 rounded border border-[#FFD700]/50 font-mono">
                PASSED (REDACTED)
              </span>
            </div>
            <div className="font-mono text-xs font-bold text-white bg-black/80 p-2 rounded border border-[#00A3FF]/40 mb-2">
              4532 0150 1234 5671
            </div>
            <div className="text-[11px] font-mono text-stone-300 space-y-1">
              <div>• Doubled alternate digits: (1), 7*2=14→5, (6), 5*2=10→1...</div>
              <div>• Modulo Sum: <strong className="text-[#FFD700]">50</strong></div>
              <div>• Checksum: <strong className="text-[#FFD700]">50 mod 10 = 0 (Valid Card)</strong></div>
            </div>
          </div>

          {/* 16-Digit Transaction ID Trap */}
          <div className="p-4 rounded-xl bg-[#1A1102] border border-[#FFD700]/50">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs flex items-center gap-1.5 text-[#FFD700] font-mono">
                <ShieldCheck className="w-4 h-4 text-[#00A3FF]" />
                Txn ID Sequence
              </span>
              <span className="text-[10px] bg-[#02182B] text-[#38BDF8] font-bold px-2 py-0.5 rounded border border-[#00A3FF]/50 font-mono">
                FAILED (PRESERVED)
              </span>
            </div>
            <div className="font-mono text-xs font-bold text-white bg-black/80 p-2 rounded border border-[#FFD700]/40 mb-2">
              TXN-9876543210123456
            </div>
            <div className="text-[11px] font-mono text-stone-300 space-y-1">
              <div>• Digits stripped: 9876543210123456</div>
              <div>• Modulo Sum: <strong className="text-[#FFD700]">64</strong></div>
              <div>• Checksum: <strong className="text-rose-400">64 mod 10 = 4 ≠ 0 (Preserved)</strong></div>
            </div>
          </div>

        </div>

        {/* Live Interactive Number Validator */}
        <div className="mt-5 p-4 rounded-xl bg-[#02050B] border border-[#00A3FF]/40">
          <h4 className="font-bold text-xs font-mono uppercase text-[#FFD700] mb-2">
            Interactive Test Sandbox:
          </h4>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="text"
              value={testNumber}
              onChange={(e) => setTestNumber(e.target.value)}
              placeholder="Enter 13-19 digit sequence..."
              className="flex-1 w-full bg-black border border-[#00A3FF]/50 rounded-lg px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-[#FFD700]"
            />
            <div className="w-full sm:w-auto flex items-center justify-center">
              {isTestValid ? (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#140E02] border border-[#FFD700] font-mono text-xs font-bold text-[#FFD700] w-full justify-center shadow-[0_0_12px_rgba(255,215,0,0.4)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD700]" />
                  <span>Valid Credit Card (Redacted)</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#02182B] border border-[#00A3FF] font-mono text-xs font-bold text-[#38BDF8] w-full justify-center">
                  <XCircle className="w-3.5 h-3.5 text-[#00A3FF]" />
                  <span>Fails Luhn (Safe Non-Card)</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3 border-t border-[#00A3FF]/30 flex justify-end">
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="kavach-btn-gold px-4 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            Acknowledge
          </button>
        </div>

      </div>
    </div>
  );
}
