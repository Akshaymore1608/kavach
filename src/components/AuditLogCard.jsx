import React, { useState } from 'react';
import {
  Download,
  Filter,
  ShieldCheck,
  Clock,
  Terminal,
  Activity,
  Shield
} from 'lucide-react';
import { sounds } from '../utils/audio';

export default function AuditLogCard({
  logs,
  onExportAuditReport,
  sessionHash
}) {
  const [filter, setFilter] = useState('ALL');

  const filteredLogs = logs.filter(log => {
    if (filter === 'ALL') return true;
    if (filter === 'REDACT') return log.type === 'REDACTION_RUN';
    if (filter === 'LUHN') return log.type === 'LUHN_BYPASS';
    if (filter === 'SECURITY') return log.type.includes('AIRGAP') || log.type.includes('RAM_PURGE');
    return true;
  });

  return (
    <section id="section-audit" className="hud-panel-kavach rounded-2xl p-5 text-white corner-bracket-blue flex flex-col justify-between">
      
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#00A3FF]/30">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#00A3FF]" />
            <h3 className="text-sm font-extrabold font-mono tracking-wider text-[#38BDF8]">
              AUDIT TELEMETRY STREAM
            </h3>
          </div>

          <button
            onClick={() => {
              sounds.playSuccess();
              onExportAuditReport();
            }}
            className="kavach-btn-gold flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer"
            title="Download cryptographically verified audit log"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between gap-2 mt-3 mb-2">
          <div className="flex items-center gap-1">
            {[
              { id: 'ALL', label: 'All' },
              { id: 'REDACT', label: 'Redactions' },
              { id: 'LUHN', label: 'Luhn Traps' },
              { id: 'SECURITY', label: 'Security' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => {
                  sounds.playClick();
                  setFilter(f.id);
                }}
                className={`text-[10px] font-mono px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#FFD700] text-black font-bold shadow-[0_0_10px_rgba(255,215,0,0.5)]'
                    : 'bg-[#02050B] text-[#38BDF8]/70 hover:text-[#FFD700] border border-[#00A3FF]/30'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <span className="text-[10px] font-mono text-[#FFD700]/70">
            {filteredLogs.length} events logged
          </span>
        </div>

        {/* Monospace Timestamped Feed */}
        <div className="bg-[#02050B]/90 border border-[#00A3FF]/30 rounded-xl p-3 h-[210px] overflow-auto font-mono text-[11px] custom-scrollbar-kavach flex flex-col gap-2 shadow-[inset_0_0_20px_rgba(0,0,0,0.95)]">
          {filteredLogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-[#38BDF8]/40">
              <Terminal className="w-6 h-6 mb-1 opacity-50 text-[#FFD700]" />
              <span>No telemetry records matching filter</span>
            </div>
          ) : (
            filteredLogs.map((log) => {
              let badgeStyle = 'bg-stone-800 text-stone-300 border-stone-600';
              if (log.type === 'REDACTION_RUN') badgeStyle = 'bg-[#032014] text-[#6EE7B7] border-emerald-500/50';
              else if (log.type === 'LUHN_BYPASS') badgeStyle = 'bg-[#251503] text-[#FFD700] border-[#FFD700]/60';
              else if (log.type === 'RAM_PURGE') badgeStyle = 'bg-[#290808] text-rose-300 border-rose-500/50';
              else if (log.type.includes('AIRGAP')) badgeStyle = 'bg-[#02182B] text-[#38BDF8] border-[#00A3FF]/60';

              return (
                <div
                  key={log.id}
                  className="bg-[#040C1A]/80 p-2 rounded-lg border border-[#00A3FF]/20 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between text-[10px] text-[#38BDF8]/70">
                    <span className="flex items-center gap-1 font-semibold text-stone-300">
                      <Clock className="w-2.5 h-2.5 text-[#FFD700]" />
                      {log.time}
                    </span>
                    <span className={`px-1.5 py-0.2 rounded text-[9px] uppercase tracking-wider border ${badgeStyle}`}>
                      {log.type}
                    </span>
                  </div>
                  <div className="text-stone-200 text-[11px] leading-tight">
                    {log.message}
                  </div>
                  {log.meta && (
                    <div className="text-[9px] text-[#38BDF8]/60 font-mono">
                      {log.meta}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Compliance Strip */}
      <div className="mt-3 pt-3 border-t border-[#00A3FF]/25 flex items-center justify-between text-[10px] font-mono text-[#38BDF8]/80">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>DPDP Act 2023 • HIPAA • GDPR Art 25 • PCI-DSS 4.0</span>
        </div>

        <span className="font-bold text-[#FFD700]">Zero Cloud Footprint</span>
      </div>

    </section>
  );
}
