import React from 'react';

export default function AtmosphericBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      
      {/* 1. Electric Blue Atmospheric Aurora Wash (Top-Left) */}
      <div 
        className="absolute -top-[12%] -left-[10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full blur-[100px] opacity-75"
        style={{
          background: 'radial-gradient(circle, rgba(0, 163, 255, 0.5) 0%, rgba(0, 102, 255, 0.3) 38%, rgba(2, 20, 60, 0.1) 75%, transparent 100%)'
        }}
      />

      {/* 2. Imperial Golden Core Radiance (Center/Right) */}
      <div 
        className="absolute top-[30%] left-[25%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full blur-[120px] opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.45) 0%, rgba(255, 160, 0, 0.2) 45%, transparent 75%)'
        }}
      />

      {/* 3. Top-Right Cluster of Overlapping Golden & Blue Hexagons */}
      <div className="absolute top-6 right-8 hidden lg:block opacity-75">
        <svg width="240" height="150" viewBox="0 0 240 150" fill="none">
          <polygon points="170,10 215,36 215,88 170,114 125,88 125,36" stroke="#FFD700" strokeWidth="1.5" />
          <polygon points="170,16 210,40 210,84 170,108 130,84 130,40" stroke="rgba(255, 215, 0, 0.4)" strokeWidth="0.8" strokeDasharray="3 3" />
          <polygon points="100,20 135,40 135,80 100,100 65,80 65,40" stroke="#00A3FF" strokeWidth="1.2" />
          <polygon points="205,80 235,97 235,132 205,149 175,132 175,97" stroke="rgba(0,163,255,0.7)" strokeWidth="1.2" />
          <polygon points="150,85 180,102 180,137 150,154 120,137 120,102" stroke="rgba(255,215,0,0.5)" strokeWidth="0.8" />
        </svg>
      </div>

      {/* 4. Top-Right Horizontal Millimeter Calibration Scale in Gold & Blue */}
      <div className="absolute top-36 right-12 hidden xl:flex items-center gap-1 opacity-70">
        <svg width="340" height="24" viewBox="0 0 340 24" fill="none">
          <line x1="0" y1="12" x2="340" y2="12" stroke="rgba(0, 163, 255, 0.45)" strokeWidth="1" />
          {Array.from({ length: 35 }).map((_, i) => {
            const x = i * 10;
            const isMajor = i % 5 === 0;
            const height = isMajor ? 12 : 6;
            return (
              <line
                key={i}
                x1={x}
                y1={12 - height / 2}
                x2={x}
                y2={12 + height / 2}
                stroke={isMajor ? "#FFD700" : "rgba(0, 163, 255, 0.35)"}
                strokeWidth={isMajor ? "1.5" : "0.75"}
              />
            );
          })}
          <polygon points="170,2 176,10 164,10" fill="#FFD700" />
        </svg>
      </div>

      {/* 5. Top-Left Server Node #34 on the Trajectory Orbit */}
      <div className="absolute top-16 left-8 hidden lg:flex items-center gap-2.5 opacity-85 font-mono text-[10px] text-[#38BDF8]">
        <div className="relative w-8 h-8 rounded-full border border-[#FFD700] flex items-center justify-center bg-[#051528] shadow-[0_0_15px_rgba(255,215,0,0.5)]">
          <span className="w-3 h-3 rounded-full bg-[#FFD700] animate-pulse" />
        </div>
        <div className="bg-[#040C1A]/90 px-2.5 py-1 rounded border border-[#00A3FF]/40 text-white">
          <span className="font-bold text-[#FFD700]">SERVER #34 - IP: 124.345.23.19</span>
          <span className="ml-1 text-[#00A3FF]">&gt;</span>
        </div>
      </div>

      {/* 6. Center-Right KAVACH 02 Alert Window */}
      <div className="absolute top-28 right-40 hidden 2xl:flex flex-col p-2.5 rounded-xl bg-[#040C1A]/90 border border-[#FFD700]/50 shadow-[0_0_25px_rgba(255,215,0,0.25)] font-mono text-[10px] w-56 opacity-90">
        <div className="flex items-center justify-between border-b border-[#FFD700]/30 pb-1 mb-1.5 text-[#FFD700]">
          <span className="font-bold">KAVACH 02 - IP: 89.24.103.302</span>
        </div>
        <div className="flex items-center justify-center py-1">
          <div className="p-1 rounded bg-[#1A1202] border border-[#FFD700] text-[#FFD700] text-xs font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,215,0,0.4)]">
            <span>🛡️</span> ZERO-TRUST AIR-GAP
          </div>
        </div>
        <div className="text-[9px] text-[#38BDF8] mt-1 leading-tight">
          if state == 1 then<br/>
          &nbsp;&nbsp;kavach_seal = true<br/>
          end if
        </div>
      </div>

      {/* 7. Bottom-Left Circuit Pipe Nodes in Gold & Electric Blue */}
      <div className="absolute bottom-6 left-8 hidden lg:flex items-center gap-4 opacity-80 font-mono text-[#00A3FF]">
        <svg width="220" height="60" viewBox="0 0 220 60" fill="none">
          <circle cx="25" cy="35" r="18" stroke="#00A3FF" strokeWidth="1.5" />
          <circle cx="25" cy="35" r="8" fill="#FFD700" />
          <circle cx="75" cy="35" r="16" stroke="rgba(255, 215, 0, 0.7)" strokeWidth="1" />
          <circle cx="120" cy="35" r="20" stroke="#00A3FF" strokeWidth="1.2" strokeDasharray="4 2" />
          <circle cx="120" cy="35" r="9" stroke="#FFD700" strokeWidth="1.5" />
          <line x1="0" y1="35" x2="200" y2="35" stroke="rgba(0,163,255,0.7)" strokeWidth="1.5" />
          <line x1="75" y1="35" x2="75" y2="10" stroke="rgba(0,163,255,0.7)" strokeWidth="1.5" />
          <line x1="75" y1="10" x2="160" y2="10" stroke="rgba(255,215,0,0.7)" strokeWidth="1.5" />
          <rect x="35" y="15" width="20" height="6" fill="#FFD700" rx="1" />
        </svg>
        <span className="text-xl font-bold font-mono text-[#FFD700] tracking-widest drop-shadow-[0_0_10px_rgba(255,215,0,0.6)]">
          0:20
        </span>
      </div>

      {/* 8. Bottom Callout Badges */}
      <div className="absolute bottom-6 right-8 hidden md:flex items-center gap-4 font-mono text-xs">
        <div className="px-2.5 py-1 rounded bg-[#040C1A] border border-[#FFD700]/50 text-[#FFD700] flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,215,0,0.3)]">
          <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
          <span className="font-bold">KAVACH CORE: ONLINE</span>
        </div>
        <div className="px-2.5 py-1 rounded bg-[#040C1A] border border-[#00A3FF]/40 text-[#38BDF8]">
          <span>Air-Gap Sentinel: ACTIVE</span>
        </div>
      </div>

    </div>
  );
}
