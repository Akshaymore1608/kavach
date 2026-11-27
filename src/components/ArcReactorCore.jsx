import React from 'react';
import { ShieldCheck, Zap, Cpu, Radio, Shield } from 'lucide-react';

export default function ArcReactorCore({
  airGapStatus,
  stats,
  sessionHash,
  onOpenAirGapModal
}) {
  return (
    <div className="relative w-full flex flex-col items-center justify-center py-6 select-none overflow-visible">
      
      {/* Background Orbital inclined ellipses & trajectory paths in Gold & Blue */}
      <div className="relative w-full max-w-[900px] h-[480px] sm:h-[540px] flex items-center justify-center">
        
        {/* ==================================================================== */}
        {/* 1. GIANT TILTED ORBITAL ELLIPSE (Gold & Blue Trajectory)             */}
        {/* ==================================================================== */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" 
          viewBox="0 0 900 540" 
          fill="none"
        >
          <defs>
            <linearGradient id="orbitGoldBlueGrad" x1="150" y1="20" x2="750" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#00A3FF" stopOpacity="0.5" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0.9" />
            </linearGradient>

            <filter id="glowGold" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="glowBlue" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Primary Giant Orbital Ellipse - Tilted -28 degrees */}
          <g transform="translate(450, 270) rotate(-28) translate(-450, -270)">
            <ellipse 
              cx="450" 
              cy="270" 
              rx="410" 
              ry="130" 
              stroke="url(#orbitGoldBlueGrad)" 
              strokeWidth="1.8" 
              strokeDasharray="6 3 24 3"
              filter="url(#glowGold)"
            />
            {/* Secondary Inner Elliptical Trajectory Track */}
            <ellipse 
              cx="450" 
              cy="270" 
              rx="390" 
              ry="115" 
              stroke="rgba(0, 163, 255, 0.35)" 
              strokeWidth="1" 
              strokeDasharray="2 4"
            />
            {/* Tertiary Inner Orbit */}
            <ellipse 
              cx="450" 
              cy="270" 
              rx="320" 
              ry="90" 
              stroke="rgba(255, 215, 0, 0.25)" 
              strokeWidth="0.75" 
            />

            {/* Orbiting Imperial Golden Satellite (Upper Left) */}
            <g transform="translate(140, 210)">
              <circle cx="0" cy="0" r="16" fill="rgba(255, 215, 0, 0.3)" filter="url(#glowGold)" />
              <circle cx="0" cy="0" r="8" fill="#FFD700" />
              <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
              <circle cx="0" cy="0" r="22" stroke="rgba(255, 215, 0, 0.7)" strokeWidth="1" strokeDasharray="3 3" />
            </g>

            {/* Orbiting Sapphire Blue Node (Lower Right) */}
            <g transform="translate(760, 330)">
              <circle cx="0" cy="0" r="18" fill="rgba(0, 163, 255, 0.3)" filter="url(#glowBlue)" />
              <circle cx="0" cy="0" r="9" fill="#00A3FF" />
              <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
              <circle cx="0" cy="0" r="24" stroke="rgba(0, 163, 255, 0.8)" strokeWidth="1" strokeDasharray="4 2" />
            </g>
          </g>

          {/* Electric Blue Area Wave Curve at Bottom Right */}
          <g transform="translate(520, 380)">
            <path 
              d="M 0,35 Q 40,-15 80,15 T 160,0 T 240,35 Z" 
              fill="rgba(0, 163, 255, 0.35)" 
              stroke="#00A3FF" 
              strokeWidth="1.5"
              filter="url(#glowBlue)"
            />
            <line x1="-10" y1="35" x2="260" y2="35" stroke="#FFD700" strokeWidth="1" />
          </g>

          {/* Honeycomb Hexagon Cluster (Gold & Electric Blue) */}
          <g transform="translate(130, 350)">
            <polygon points="20,0 35,9 35,26 20,35 5,26 5,9" fill="rgba(255, 215, 0, 0.3)" stroke="#FFD700" strokeWidth="1.2" />
            <polygon points="50,0 65,9 65,26 50,35 35,26 35,9" fill="none" stroke="#00A3FF" strokeWidth="1" />
            <polygon points="35,26 50,35 50,52 35,61 20,52 20,35" fill="none" stroke="#00A3FF" strokeWidth="1" />
            <polygon points="65,26 80,35 80,52 65,61 50,52 50,35" fill="none" stroke="#FFD700" strokeWidth="1" />
            <rect x="90" y="24" width="120" height="10" rx="3" fill="none" stroke="#FFD700" strokeWidth="1.2" />
            <rect x="92" y="26" width="70" height="6" rx="2" fill="#FFD700" />
          </g>
        </svg>

        {/* ==================================================================== */}
        {/* 2. THE CENTRAL ROTATING GOLDEN WHEEL & CELESTIAL CIRCLE              */}
        {/* ==================================================================== */}
        <div 
          onClick={onOpenAirGapModal}
          className="relative z-10 w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center cursor-pointer group"
          title="KAVACH Zero-Trust Core — Click to inspect Air-Gap Shield"
        >
          {/* ---------------------------------------------------------------- */}
          {/* ROTATING WHEEL LAYER 1: Luminous Golden Compass Ring (Slow CW)   */}
          {/* ---------------------------------------------------------------- */}
          <svg 
            className="absolute inset-[-24px] w-[calc(100%+48px)] h-[calc(100%+48px)] animate-spin-slow pointer-events-none" 
            viewBox="0 0 380 380"
          >
            <circle cx="190" cy="190" r="180" fill="none" stroke="rgba(255, 215, 0, 0.35)" strokeWidth="1" strokeDasharray="3 6" />
            
            {/* Degree ticks */}
            {Array.from({ length: 36 }).map((_, i) => {
              const angle = i * 10;
              const rad = (angle * Math.PI) / 180;
              const isMajor = i % 3 === 0;
              const r1 = 178;
              const r2 = isMajor ? 164 : 172;
              const x1 = 190 + r1 * Math.sin(rad);
              const y1 = 190 - r1 * Math.cos(rad);
              const x2 = 190 + r2 * Math.sin(rad);
              const y2 = 190 - r2 * Math.cos(rad);
              return (
                <line 
                  key={i} 
                  x1={x1} 
                  y1={y1} 
                  x2={x2} 
                  y2={y2} 
                  stroke={isMajor ? "#FFD700" : "rgba(0, 163, 255, 0.45)"} 
                  strokeWidth={isMajor ? "1.8" : "0.75"} 
                />
              );
            })}

            {/* Cardinals N, E, S, W */}
            <text x="190" y="32" fill="#FFD700" fontSize="13" fontWeight="900" fontFamily="monospace" textAnchor="middle">N</text>
            <text x="358" y="195" fill="#00A3FF" fontSize="13" fontWeight="900" fontFamily="monospace" textAnchor="middle">E</text>
            <text x="190" y="360" fill="#FFD700" fontSize="13" fontWeight="900" fontFamily="monospace" textAnchor="middle">S</text>
            <text x="22" y="195" fill="#00A3FF" fontSize="13" fontWeight="900" fontFamily="monospace" textAnchor="middle">W</text>
          </svg>

          {/* ---------------------------------------------------------------- */}
          {/* ROTATING WHEEL LAYER 2: Sapphire Blue & Gold Curved HUD Arcs      */}
          {/* ---------------------------------------------------------------- */}
          <svg 
            className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] animate-spin-reverse-slow pointer-events-none" 
            viewBox="0 0 340 340"
          >
            <circle 
              cx="170" 
              cy="170" 
              r="156" 
              fill="none" 
              stroke="#00A3FF" 
              strokeWidth="2.5" 
              strokeDasharray="70 40 30 20 90 30" 
              strokeLinecap="round"
              filter="drop-shadow(0 0 8px #00A3FF)"
            />
            <circle 
              cx="170" 
              cy="170" 
              r="146" 
              fill="none" 
              stroke="#FFD700" 
              strokeWidth="2" 
              strokeDasharray="50 110" 
              strokeLinecap="round"
              filter="drop-shadow(0 0 8px #FFD700)"
            />
          </svg>

          {/* ---------------------------------------------------------------- */}
          {/* ROTATING WHEEL LAYER 3: Sweeping Radar Scanner                   */}
          {/* ---------------------------------------------------------------- */}
          <div className="absolute inset-4 rounded-full overflow-hidden pointer-events-none opacity-45 z-10">
            <div className="w-full h-full animate-radar-sweep origin-center bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,rgba(0,163,255,0.6)_360deg)] rounded-full" />
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* THE PLANETARY CORE CIRCLE (Imperial Gold & Obsidian Black)        */}
          {/* ---------------------------------------------------------------- */}
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full flex items-center justify-center overflow-hidden shadow-[0_0_70px_rgba(255,215,0,0.85)] border-2 border-[#FFD700]">
            
            {/* Luminous Solar Crest & Deep Volcanic Obsidian Base */}
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                background: `
                  radial-gradient(circle at 50% 18%, #FFFFFF 0%, #FFF380 15%, #FFD700 32%, #FF9500 52%, #4A2800 75%, #050505 100%)
                `
              }}
            />

            {/* Obsidian Texture Overlay */}
            <div 
              className="absolute inset-0 rounded-full mix-blend-color-burn opacity-80 pointer-events-none"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 60% 60%, rgba(0,0,0,0.92) 0%, transparent 70%),
                  radial-gradient(circle at 30% 75%, rgba(0,0,0,0.88) 0%, transparent 60%)
                `
              }}
            />

            {/* Electric Blue Atmospheric Aurora Haze (Top-Left of Sphere) */}
            <div 
              className="absolute -top-6 -left-6 w-32 h-32 rounded-full blur-md opacity-80 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(0, 163, 255, 0.9) 0%, rgba(0, 102, 255, 0.4) 50%, transparent 80%)'
              }}
            />

            {/* Specular White Rim Light across Upper Arc */}
            <div className="absolute -top-6 left-4 right-4 h-24 bg-gradient-to-b from-white via-white/50 to-transparent rounded-full transform -rotate-12 pointer-events-none opacity-85" />

            {/* Inset Golden & Electric Blue Mechanical Calipers */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 200 200">
              <line x1="38" y1="58" x2="65" y2="82" stroke="#FFD700" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="162" y1="58" x2="135" y2="82" stroke="#FFD700" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="58" y1="130" x2="80" y2="108" stroke="#00A3FF" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="142" y1="130" x2="120" y2="108" stroke="#00A3FF" strokeWidth="2.8" strokeLinecap="round" />
              
              {/* Lower HUD Bridge Bracket: \____/ */}
              <polyline 
                points="72,138 88,126 112,126 128,138" 
                fill="none" 
                stroke="#FFD700" 
                strokeWidth="2" 
                strokeLinecap="round" 
              />
              <circle cx="100" cy="100" r="3" fill="#FFFFFF" />
              <line x1="100" y1="90" x2="100" y2="110" stroke="#FFD700" strokeWidth="1" />
              <line x1="90" y1="100" x2="110" y2="100" stroke="#FFD700" strokeWidth="1" />
            </svg>

            {/* Core KAVACH Display */}
            <div className="relative z-30 flex flex-col items-center justify-center text-center p-2">
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-[#FFD700] fill-[#FFD700]/30 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] mb-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-[12px] font-black font-mono tracking-widest text-[#FFD700] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                KAVACH CORE
              </span>
              <span className="text-[9px] font-mono font-bold text-white bg-black/90 px-2.5 py-0.5 rounded-full border border-[#FFD700]/60 mt-1 shadow-md">
                0 BYTES LEAKED
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Live System Diagnostics below wheel */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#040C1A] border border-[#00A3FF]/40 text-[#38BDF8] shadow-[0_0_15px_rgba(0,163,255,0.2)]">
          <Cpu className="w-3.5 h-3.5 text-[#00A3FF]" />
          <span>RAM Volatile Heap:</span>
          <span className="font-bold text-white">100% Client-Side</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#140E02] border border-[#FFD700]/40 text-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.2)]">
          <Zap className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>PII Sanitized:</span>
          <span className="font-bold text-white">{stats.total || 0} entities</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#02182B] border border-[#00A3FF]/50 text-[#38BDF8] shadow-[0_0_15px_rgba(0,163,255,0.2)]">
          <Radio className="w-3.5 h-3.5 text-[#FFD700] animate-pulse" />
          <span>Kavach Air-Gap Shield:</span>
          <span className="font-bold text-[#FFD700]">0 Outbound Packets</span>
        </div>
      </div>

    </div>
  );
}
