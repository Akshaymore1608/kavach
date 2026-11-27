import React from 'react';
import { ShieldCheck, Volume2, VolumeX, Cpu, Terminal, Radio, Shield } from 'lucide-react';
import { sounds } from '../utils/audio';

export default function TopNav({
  activeTab,
  setActiveTab,
  airGapStatus,
  onOpenAirGapModal,
  isMuted,
  onToggleSound,
  sessionHash
}) {
  const tabs = [
    { id: 'workbench', label: 'WORKBENCH' },
    { id: 'rehydrator', label: 'AI RE-HYDRATOR' },
    { id: 'audit', label: 'AUDIT TELEMETRY' }
  ];

  return (
    <header className="w-full pt-4 pb-2 px-4 sm:px-6 md:px-8 max-w-[1600px] mx-auto">
      {/* Sci-Fi Golden & Blue Command Bar */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-3 bg-[#040914]/90 backdrop-blur-xl border border-[#00A3FF]/40 rounded-2xl px-5 py-3 shadow-[0_0_30px_rgba(0,163,255,0.15)] corner-bracket-blue">
        
        {/* Left: Brand Identity (KAVACH) */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2 pr-3 border-r border-[#00A3FF]/30">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00A3FF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
          </div>

          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white text-base tracking-widest font-mono flex items-center gap-1.5">
              <span className="bg-[#FFD700] text-[#000000] px-2.5 py-0.5 rounded text-xs font-black tracking-widest shadow-[0_0_15px_rgba(255,215,0,0.6)] flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 fill-black" />
                KAVACH
              </span>
              <span className="text-[#38BDF8] drop-shadow-[0_0_8px_rgba(0,163,255,0.6)] font-bold">AIR-GAP</span>
            </span>
            <span className="text-[10px] font-mono text-[#FFD700]/80 hidden sm:inline-block">
              // SOVEREIGN DEFENSE SHIELD
            </span>
          </div>

          {/* Mobile Air-Gap Button */}
          <button
            onClick={onOpenAirGapModal}
            className="md:hidden flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#022038] border border-[#00A3FF]/50 text-[10px] font-mono text-[#38BDF8]"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse" />
            0 BYTES SENT
          </button>
        </div>

        {/* Center: Blue & Gold Navigation Tabs */}
        <nav className="flex items-center bg-[#02050B]/80 p-1 rounded-xl border border-[#00A3FF]/30">
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  setActiveTab(tab.id);
                  const el = document.getElementById(`section-${tab.id}`);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#FFD700] text-[#000000] shadow-[0_0_18px_rgba(255,215,0,0.6)]'
                    : 'text-[#38BDF8]/70 hover:text-[#FFD700] hover:bg-[#00A3FF]/15'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Telemetry Indicators */}
        <div className="hidden md:flex items-center gap-3">
          {/* Sound Mute Toggle */}
          <button
            onClick={() => {
              const muted = onToggleSound();
              if (!muted) sounds.playClick();
            }}
            title={isMuted ? 'Unmute Acoustic HUD' : 'Mute Acoustic HUD'}
            className="p-1.5 rounded-lg border border-[#00A3FF]/40 bg-[#021020] text-[#38BDF8] hover:border-[#FFD700] hover:text-[#FFD700] transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-stone-500" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          {/* Session SHA-256 Integrity */}
          {sessionHash && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#02050B] border border-[#FFD700]/40 text-[10px] font-mono text-[#FFD700]"
              title={`RAM Session Integrity Hash: ${sessionHash}`}
            >
              <Cpu className="w-3 h-3 text-[#FFD700]" />
              <span className="font-bold">SHA:</span>
              <span>{sessionHash.slice(0, 6)}...</span>
            </div>
          )}

          {/* Live Air-Gap Badge */}
          <button
            onClick={onOpenAirGapModal}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#02182B] border border-[#00A3FF] text-[#38BDF8] text-xs font-mono font-bold tracking-tight shadow-[0_0_20px_rgba(0,163,255,0.3)] hover:border-[#FFD700] hover:text-[#FFD700] active:scale-95 transition-all cursor-pointer"
            title="Inspect Air-Gap Defense Architecture"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] animate-pulse shadow-[0_0_8px_#FFD700]" />
            <span>KAVACH: {airGapStatus.bytesSent} BYTES SENT</span>
            <ShieldCheck className="w-3.5 h-3.5 ml-0.5 text-[#FFD700]" />
          </button>
        </div>

      </div>
    </header>
  );
}
