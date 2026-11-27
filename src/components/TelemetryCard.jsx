import React from 'react';
import {
  Mail,
  Phone,
  Globe,
  FileCheck2,
  Fingerprint,
  CreditCard,
  CheckCircle2,
  Shield
} from 'lucide-react';
import { sounds } from '../utils/audio';

export default function TelemetryCard({
  stats,
  luhnRejected,
  onOpenLuhnModal
}) {
  const entityItems = [
    {
      id: 'emails',
      label: 'Emails',
      count: stats.emails || 0,
      icon: <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />,
      badge: 'RFC-5322',
      color: 'border-[#00A3FF]/40 text-[#38BDF8]'
    },
    {
      id: 'phones',
      label: 'Indian Phones',
      count: stats.phones || 0,
      icon: <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />,
      badge: '+91 / 10-D',
      color: 'border-blue-500/40 text-blue-400'
    },
    {
      id: 'ips',
      label: 'IP Addresses',
      count: stats.ips || 0,
      icon: <Globe className="w-3.5 h-3.5 text-[#5EEAD4]" />,
      badge: 'IPv4/v6',
      color: 'border-teal-500/40 text-teal-300'
    },
    {
      id: 'pans',
      label: 'Indian PAN',
      count: stats.pans || 0,
      icon: <FileCheck2 className="w-3.5 h-3.5 text-[#FFB800]" />,
      badge: '5L-4D-1L',
      color: 'border-amber-500/40 text-[#FFB800]'
    },
    {
      id: 'aadhaar',
      label: 'Aadhaar IDs',
      count: stats.aadhaar || 0,
      icon: <Fingerprint className="w-3.5 h-3.5 text-[#D8B4FE]" />,
      badge: '12-D UID',
      color: 'border-purple-500/40 text-purple-300'
    },
    {
      id: 'cards',
      label: 'Credit Cards',
      count: stats.cards || 0,
      icon: <CreditCard className="w-3.5 h-3.5 text-[#FFD700]" />,
      badge: 'Luhn Mod 10',
      color: 'border-[#FFD700]/50 text-[#FFD700]'
    }
  ];

  return (
    <section className="hud-panel-kavach rounded-2xl p-5 text-white corner-bracket-blue flex flex-col justify-between">
      
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#00A3FF]/30">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse" />
            <h3 className="text-sm font-extrabold font-mono tracking-wider text-[#FFD700]">
              PII SENSOR TELEMETRY
            </h3>
          </div>

          <div className="text-right font-mono">
            <span className="text-[11px] text-[#38BDF8]/70">Detected: </span>
            <span className="font-extrabold text-sm text-[#FFD700] bg-[#02050B] px-2 py-0.5 rounded border border-[#FFD700]/50">
              {stats.total || 0}
            </span>
          </div>
        </div>

        {/* 2x3 Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-4">
          {entityItems.map(item => (
            <div
              key={item.id}
              className={`p-3 rounded-xl border bg-[#02050B]/80 flex flex-col justify-between transition-all hover:border-[#FFD700] hover:shadow-[0_0_15px_rgba(255,215,0,0.25)] ${item.color}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="p-1 rounded bg-[#040C1A] border border-[#00A3FF]/30">
                  {item.icon}
                </span>
                <span className="text-[9px] font-mono font-bold text-stone-300 bg-black/60 px-1 py-0.5 rounded border border-white/10">
                  {item.badge}
                </span>
              </div>

              <div className="mt-1">
                <div className="text-2xl font-black font-mono tracking-tight text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                  {String(item.count).padStart(2, '0')}
                </div>
                <div className="text-[11px] font-mono text-[#38BDF8] truncate">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Signature Luhn False-Positive Proof Pill */}
      <div className="mt-2 pt-3 border-t border-[#00A3FF]/30">
        <button
          onClick={() => {
            sounds.playClick();
            onOpenLuhnModal();
          }}
          className="w-full text-left p-3 rounded-xl bg-[#02050B] border border-[#FFD700]/50 shadow-[0_0_20px_rgba(255,215,0,0.18)] hover:border-[#FFD700] hover:bg-[#140E02] transition-all group cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] animate-ping" />
              <span className="text-xs font-mono font-bold text-[#FFD700] tracking-tight">
                16-Digit Non-Cards Ignored (Luhn): {stats.luhnRejectedCount || 0}
              </span>
            </div>

            <span className="text-[10px] font-mono text-[#38BDF8] bg-[#041224] px-2 py-0.5 rounded border border-[#00A3FF]/40 group-hover:bg-[#FFD700] group-hover:text-black transition-colors">
              Inspect Math
            </span>
          </div>

          <p className="text-[11px] text-stone-300 mt-1.5 font-mono leading-normal">
            Preserves authentic 16-digit order keys (<code className="text-[#FFD700] font-bold">TXN-9876543210123456</code>) while redacting verified cards.
          </p>

          {luhnRejected && luhnRejected.length > 0 && (
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#FFD700]">
              <span className="flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                Latest: {luhnRejected[0].value} preserved safely
              </span>
              <span className="underline text-[#38BDF8]">View Breakdown →</span>
            </div>
          )}
        </button>
      </div>

    </section>
  );
}
