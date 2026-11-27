import React, { useState, useRef, useMemo } from 'react';
import {
  Copy,
  Download,
  Upload,
  Trash2,
  Eye,
  FileCode,
  Sparkles,
  Zap,
  Check,
  Terminal,
  Crosshair,
  Shield
} from 'lucide-react';
import { sounds } from '../utils/audio';

export default function WorkbenchCard({
  rawInput,
  setRawInput,
  sanitizedResult,
  redactionMode,
  setRedactionMode,
  onLoadSample,
  onClear,
  executionTimeMs,
  onCopyOutput,
  onDownloadOutput,
  copiedFeedback,
  sampleList
}) {
  const [outputView, setOutputView] = useState('diff'); // 'diff' | 'clean'
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const inputLines = useMemo(() => {
    return rawInput.split('\n');
  }, [rawInput]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      readFile(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      readFile(file);
    }
  };

  const readFile = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        setRawInput(content);
        sounds.playSuccess();
      }
    };
    reader.readAsText(file);
  };

  const renderHighlightedDiff = () => {
    const text = rawInput;
    const matches = sanitizedResult.matches || [];

    if (!text) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-[#38BDF8]/40 py-16 text-center select-none font-mono text-xs">
          <Crosshair className="w-8 h-8 mb-2 stroke-1 animate-spin-slow text-[#FFD700]/40" />
          <span>[KAVACH STANDBY]: Paste customer telemetry or click 'Load Noisy Sample'</span>
        </div>
      );
    }

    if (matches.length === 0) {
      return (
        <pre className="font-mono text-xs text-stone-200 whitespace-pre-wrap leading-relaxed select-text">
          {sanitizedResult.sanitizedText}
        </pre>
      );
    }

    const segments = [];
    let cursor = 0;

    matches.forEach((m, idx) => {
      if (m.start > cursor) {
        segments.push({
          type: 'text',
          text: text.substring(cursor, m.start),
          key: `txt-${cursor}-${m.start}`
        });
      }

      segments.push({
        type: 'match',
        data: m,
        key: `match-${m.start}-${m.end}-${idx}`
      });

      cursor = m.end;
    });

    if (cursor < text.length) {
      segments.push({
        type: 'text',
        text: text.substring(cursor),
        key: `txt-${cursor}-end`
      });
    }

    return (
      <div className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-all select-text">
        {segments.map((seg) => {
          if (seg.type === 'text') {
            return <span key={seg.key} className="text-stone-300">{seg.text}</span>;
          }

          const m = seg.data;
          let chipColor = 'bg-[#002B4D] text-[#38BDF8] border-[#00A3FF]/70 shadow-[0_0_10px_rgba(0,163,255,0.4)]';
          if (m.type === 'CARD') chipColor = 'bg-[#2A1802] text-[#FFD700] border-[#FFD700] shadow-[0_0_12px_rgba(255,215,0,0.5)]';
          else if (m.type === 'PAN') chipColor = 'bg-[#251503] text-[#FFAA00] border-[#FFAA00]/70 shadow-[0_0_10px_rgba(255,170,0,0.4)]';
          else if (m.type === 'AADHAAR') chipColor = 'bg-[#1C0F2B] text-[#D8B4FE] border-[#C084FC]/70 shadow-[0_0_10px_rgba(192,132,252,0.4)]';
          else if (m.type === 'EMAIL') chipColor = 'bg-[#062419] text-[#6EE7B7] border-[#34D399]/70 shadow-[0_0_10px_rgba(52,211,153,0.4)]';
          else if (m.type === 'PHONE') chipColor = 'bg-[#042044] text-[#60A5FA] border-[#3B82F6]/70 shadow-[0_0_10px_rgba(59,130,246,0.4)]';
          else if (m.type === 'IP') chipColor = 'bg-[#042730] text-[#5EEAD4] border-[#2DD4BF]/70 shadow-[0_0_10px_rgba(45,212,191,0.4)]';
          else if (m.type === 'SECRET') chipColor = 'bg-[#2D0A1C] text-[#F472B6] border-[#F43F5E]/70 shadow-[0_0_10px_rgba(244,63,94,0.4)]';

          return (
            <span
              key={seg.key}
              onMouseEnter={() => setActiveTooltip(m)}
              onMouseLeave={() => setActiveTooltip(null)}
              className={`relative inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded border font-mono font-bold text-[11px] cursor-help transition-all hover:scale-105 ${chipColor}`}
            >
              <span>{m.replacement}</span>
              {m.luhnValid && (
                <span className="ml-1 text-[9px] bg-[#FFD700] text-black px-1 rounded font-black">
                  LUHN ✓
                </span>
              )}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <section id="section-workbench" className="hud-panel-kavach rounded-2xl p-5 text-white corner-bracket-blue">
      
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-[#00A3FF]/30">
        
        {/* Title */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 pr-3 border-r border-[#00A3FF]/30">
            <span className="text-[11px] font-mono text-[#000000] bg-[#FFD700] px-2 py-0.5 rounded font-black tracking-widest shadow-[0_0_12px_rgba(255,215,0,0.5)]">
              [EDIT OF FILE]
            </span>
            <h2 className="text-base font-extrabold tracking-wider font-mono text-white">
              KAVACH WORKBENCH
            </h2>
          </div>

          {/* Mode Switcher Pills */}
          <div className="inline-flex bg-[#02050B] p-1 rounded-xl border border-[#00A3FF]/40">
            {[
              { id: 'full', label: 'Full Mask' },
              { id: 'partial', label: 'Partial Mask' },
              { id: 'pseudonym', label: 'Consistent Pseudonymization' }
            ].map(mode => {
              const isActive = redactionMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    sounds.playModeSwitch();
                    setRedactionMode(mode.id);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFD700] text-[#000000] shadow-[0_0_15px_rgba(255,215,0,0.6)]'
                      : 'text-[#38BDF8]/70 hover:text-[#FFD700] hover:bg-[#00A3FF]/15'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-start lg:justify-end">
          
          <button
            onClick={() => onLoadSample('fintech')}
            className="kavach-btn-gold flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer"
            title="Load FinTech Logs with Luhn Trap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Noisy Sample</span>
          </button>

          <div className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => onLoadSample('clinic')}
              className="px-2 py-1 text-[11px] font-mono bg-[#040C1A] hover:bg-[#00A3FF]/20 border border-[#00A3FF]/30 text-[#38BDF8] rounded-lg transition-colors cursor-pointer"
            >
              Clinic
            </button>
            <button
              onClick={() => onLoadSample('devops')}
              className="px-2 py-1 text-[11px] font-mono bg-[#040C1A] hover:bg-[#00A3FF]/20 border border-[#00A3FF]/30 text-[#38BDF8] rounded-lg transition-colors cursor-pointer"
            >
              DevOps
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.csv,.json,.log"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="kavach-btn-blue flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload .txt / .csv</span>
          </button>

          {rawInput && (
            <button
              onClick={() => {
                sounds.playPurge();
                onClear();
              }}
              className="p-1.5 rounded-lg border border-red-500/40 text-red-400 hover:bg-red-950/40 transition-colors"
              title="Clear Editor"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

        </div>

      </div>

      {/* Dual Cyber Editor Windows in Black & Blue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        
        {/* Left Window: RAW INPUT */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative bg-[#02050B]/90 rounded-xl border border-[#00A3FF]/40 p-3 flex flex-col h-[460px] transition-all shadow-[inset_0_0_20px_rgba(0,0,0,0.9)] ${
            isDragging ? 'ring-2 ring-[#FFD700] bg-[#140E02]' : ''
          }`}
        >
          {/* Header of Left Window */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#00A3FF]/30 text-xs font-mono">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Terminal className="w-3.5 h-3.5 text-[#FFD700]" />
              <span className="font-bold tracking-wider">INPUT_STREAM [RAW]</span>
              <span className="text-[10px] text-[#38BDF8]/60">
                ({inputLines.length} lines, {rawInput.length} chars)
              </span>
            </div>

            <span className="text-[10px] bg-[#02182B] px-2 py-0.5 rounded border border-[#00A3FF]/40 text-[#38BDF8]">
              DROPZONE READY
            </span>
          </div>

          {/* Text Area with Line Numbers */}
          <div className="flex-1 flex overflow-hidden relative">
            <div className="w-8 py-2 pr-2 select-none text-right font-mono text-[11px] text-[#00A3FF]/40 overflow-hidden border-r border-[#00A3FF]/20 hidden sm:block">
              {inputLines.map((_, i) => (
                <div key={i} className="leading-5 h-5">{i + 1}</div>
              ))}
            </div>

            <textarea
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="Paste raw telemetry, customer logs, patient files, or CSV rows here..."
              className="flex-1 w-full p-2 font-mono text-xs leading-5 resize-none bg-transparent focus:outline-none custom-scrollbar-kavach text-[#F1F5F9]"
              spellCheck={false}
            />
          </div>

          {isDragging && (
            <div className="absolute inset-0 bg-[#02050B]/95 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-[#FFD700] z-20 pointer-events-none">
              <Upload className="w-10 h-10 mb-2 animate-bounce text-[#FFD700]" />
              <span className="font-bold text-sm text-[#FFD700] font-mono">IMPORT FILE INTO KAVACH AIR-GAP</span>
            </div>
          )}
        </div>

        {/* Right Window: LIVE DIFF & OUTPUT */}
        <div className="relative bg-[#02050B]/90 rounded-xl border border-[#00A3FF]/40 p-3 flex flex-col h-[460px] shadow-[inset_0_0_20px_rgba(0,0,0,0.9)]">
          
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#00A3FF]/30 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#FFD700] tracking-wider">
                {outputView === 'diff' ? 'HIGHLIGHTED_DIFF [REAL-TIME]' : 'CLEAN_OUTPUT [EXPORT]'}
              </span>
              <span className="text-[10px] text-black bg-[#FFD700] font-black px-2 py-0.5 rounded shadow-[0_0_8px_rgba(255,215,0,0.5)]">
                {sanitizedResult.matches?.length || 0} REDACTED
              </span>
            </div>

            <div className="inline-flex bg-[#02050B] p-0.5 rounded-lg border border-[#00A3FF]/40">
              <button
                onClick={() => {
                  sounds.playClick();
                  setOutputView('diff');
                }}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                  outputView === 'diff'
                    ? 'bg-[#FFD700] text-[#000000]'
                    : 'text-[#38BDF8]/70 hover:text-[#FFD700]'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Diff</span>
              </button>
              <button
                onClick={() => {
                  sounds.playClick();
                  setOutputView('clean');
                }}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                  outputView === 'clean'
                    ? 'bg-[#FFD700] text-[#000000]'
                    : 'text-[#38BDF8]/70 hover:text-[#FFD700]'
                }`}
              >
                <FileCode className="w-3 h-3" />
                <span>Clean</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-2 custom-scrollbar-kavach relative">
            {outputView === 'diff' ? (
              renderHighlightedDiff()
            ) : (
              <pre className="font-mono text-xs text-stone-200 leading-5 whitespace-pre-wrap select-text">
                {sanitizedResult.sanitizedText || (
                  <span className="text-[#38BDF8]/40">[CLEAN STREAM]: Awaiting input processing...</span>
                )}
              </pre>
            )}

            {activeTooltip && (
              <div className="fixed z-50 pointer-events-none -translate-y-full -translate-x-1/2 p-2.5 bg-[#040C1A] text-white rounded-xl text-xs font-mono shadow-[0_0_25px_rgba(255,215,0,0.4)] border border-[#FFD700] max-w-xs animate-in fade-in duration-150">
                <div className="flex items-center justify-between gap-2 border-b border-[#FFD700]/40 pb-1 mb-1 font-bold text-[#FFD700]">
                  <span>{activeTooltip.label}</span>
                  <span className="text-[10px] bg-[#1A1202] px-1 rounded border border-[#FFD700]/50 text-[#FFD700]">{activeTooltip.type}</span>
                </div>
                <div className="text-[11px] text-stone-300">
                  <span className="text-stone-400">Original:</span> <span className="text-white font-semibold">{activeTooltip.value}</span>
                </div>
                <div className="text-[11px] text-stone-300">
                  <span className="text-stone-400">Replaced:</span> <span className="text-[#FFD700] font-semibold">{activeTooltip.replacement}</span>
                </div>
                {activeTooltip.details && (
                  <div className="text-[10px] text-[#38BDF8] mt-1 italic">
                    {activeTooltip.details}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Bottom Action Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-3 border-t border-[#00A3FF]/30">
        
        <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8]/90">
          <Zap className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>Kavach Latency:</span>
          <span className="font-bold text-[#FFD700] bg-[#02050B] px-2 py-0.5 rounded border border-[#FFD700]/40">
            {executionTimeMs < 0.1 ? '< 0.1ms' : `${executionTimeMs.toFixed(2)}ms`}
          </span>
          <span className="hidden md:inline-block text-[#38BDF8]/60">| 100% In-Memory Browser Execution</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          
          <button
            onClick={() => {
              sounds.playSuccess();
              onCopyOutput();
            }}
            disabled={!sanitizedResult.sanitizedText}
            className="kavach-btn-blue flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono font-bold cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
          >
            {copiedFeedback ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#FFD700]" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Output</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              sounds.playSuccess();
              onDownloadOutput();
            }}
            disabled={!sanitizedResult.sanitizedText}
            className="kavach-btn-gold flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono font-bold cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download (.txt / .csv)</span>
          </button>

        </div>

      </div>

    </section>
  );
}
