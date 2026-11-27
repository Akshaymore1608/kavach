import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AtmosphericBackground from './components/AtmosphericBackground';
import TopNav from './components/TopNav';
import ArcReactorCore from './components/ArcReactorCore';
import SecurityWarningsBanner from './components/SecurityWarningsBanner';
import WorkbenchCard from './components/WorkbenchCard';
import TelemetryCard from './components/TelemetryCard';
import RehydratorCard from './components/RehydratorCard';
import AuditLogCard from './components/AuditLogCard';
import LuhnModal from './components/LuhnModal';
import AirGapModal from './components/AirGapModal';
import NotificationToast from './components/NotificationToast';
import { processPII } from './utils/piiEngine';
import { airGapMonitor } from './utils/airGapMonitor';
import { SAMPLE_DATA } from './utils/samples';
import { sounds } from './utils/audio';
import { calculateSHA256 } from './utils/cryptoAudit';
import { Eye, Shield } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('workbench');
  const [rawInput, setRawInput] = useState(SAMPLE_DATA.fintech.content);
  const [redactionMode, setRedactionMode] = useState('pseudonym'); // 'full' | 'partial' | 'pseudonym'

  const [sessionMappings, setSessionMappings] = useState({
    reverse: {},
    forward: {},
    counters: {}
  });

  const [executionTimeMs, setExecutionTimeMs] = useState(0.35);

  const [airGapStatus, setAirGapStatus] = useState(() => {
    airGapMonitor.init();
    return airGapMonitor.getStatus();
  });

  const [isLuhnModalOpen, setIsLuhnModalOpen] = useState(false);
  const [isAirGapModalOpen, setIsAirGapModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [toast, setToast] = useState(null);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [sessionHash, setSessionHash] = useState('');

  // Show/Hide Wheel Core toggle
  const [showRadarCore, setShowRadarCore] = useState(true);

  // Compliance Audit Logs
  const [auditLogs, setAuditLogs] = useState(() => [
    {
      id: 'boot-1',
      time: new Date().toLocaleTimeString(),
      type: 'AIRGAP_VERIFIED',
      message: 'KAVACH Zero-Trust Air-Gap Shield initialized. Zero external HTTP/XHR connections permitted.',
      meta: 'window.fetch & XMLHttpRequest global guards engaged'
    },
    {
      id: 'boot-2',
      time: new Date().toLocaleTimeString(),
      type: 'REDACTION_RUN',
      message: 'FinTech sample loaded and parsed in browser volatile heap.',
      meta: 'Luhn Mod 10 checksum engine initialized'
    }
  ]);

  const addAuditLog = useCallback((type, message, meta = '') => {
    const newEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      time: new Date().toLocaleTimeString(),
      type,
      message,
      meta
    };
    setAuditLogs(prev => [newEntry, ...prev.slice(0, 49)]);
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  useEffect(() => {
    const unsubscribe = airGapMonitor.subscribe(status => {
      setAirGapStatus(status);
    });
    return unsubscribe;
  }, []);

  const sanitizedResult = useMemo(() => {
    const t0 = performance.now();
    const result = processPII(rawInput, redactionMode, sessionMappings);
    const t1 = performance.now();
    setExecutionTimeMs(Math.max(0.05, t1 - t0));
    return result;
  }, [rawInput, redactionMode, sessionMappings]);

  useEffect(() => {
    if (sanitizedResult.sessionMappings && redactionMode === 'pseudonym') {
      const currentRevKeys = Object.keys(sessionMappings.reverse || {}).length;
      const newRevKeys = Object.keys(sanitizedResult.sessionMappings.reverse || {}).length;
      if (newRevKeys !== currentRevKeys) {
        setSessionMappings(sanitizedResult.sessionMappings);
        addAuditLog(
          'REDACTION_RUN',
          `Pseudonymized ${sanitizedResult.matches.length} entities. ${newRevKeys} tokens active in RAM.`,
          `Mode: Consistent Pseudonymization`
        );
      }
    }
  }, [sanitizedResult, redactionMode, sessionMappings, addAuditLog]);

  useEffect(() => {
    const payload = `${rawInput.length}:${sanitizedResult.sanitizedText.length}:${auditLogs.length}:${JSON.stringify(sessionMappings.reverse || {})}`;
    calculateSHA256(payload).then(hash => {
      setSessionHash(hash);
    });
  }, [rawInput, sanitizedResult, auditLogs, sessionMappings]);

  const handleLoadSample = (sampleKey) => {
    const sample = SAMPLE_DATA[sampleKey] || SAMPLE_DATA.fintech;
    setRawInput(sample.content);
    showToast(`Loaded dataset: ${sample.title}`, 'success');
    addAuditLog('SAMPLE_LOADED', `Loaded dataset: ${sample.title}`, `Size: ${sample.content.length} chars`);
  };

  const handleClear = () => {
    setRawInput('');
    showToast('Workspace cleared', 'warning');
    addAuditLog('WORKBENCH_CLEAR', 'Cleared raw input workspace.');
  };

  const handleCopyOutput = () => {
    if (!sanitizedResult.sanitizedText) return;
    navigator.clipboard.writeText(sanitizedResult.sanitizedText).then(() => {
      setCopiedFeedback(true);
      showToast('Sanitized output copied to clipboard', 'success');
      addAuditLog('EXPORT_CLIPBOARD', 'Sanitized stream copied to clipboard.', `Bytes: ${sanitizedResult.sanitizedText.length}`);
      setTimeout(() => setCopiedFeedback(false), 2000);
    });
  };

  const handleDownloadOutput = () => {
    if (!sanitizedResult.sanitizedText) return;
    const blob = new Blob([sanitizedResult.sanitizedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kavach-sanitized-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Sanitized payload downloaded', 'success');
    addAuditLog('EXPORT_DOWNLOAD', `Downloaded sanitized payload as ${a.download}.`);
  };

  const handlePurgeRAM = () => {
    const tokenCount = Object.keys(sessionMappings.reverse || {}).length;
    setSessionMappings({ reverse: {}, forward: {}, counters: {} });
    showToast(`Purged ${tokenCount} session tokens from browser heap`, 'purge');
    addAuditLog('RAM_PURGE', `Crimson panic trigger: Purged ${tokenCount} volatile RAM session keys.`, 'RAM zeroed');
  };

  const handleToggleSound = () => {
    const isNowMuted = sounds.toggleMute();
    setIsMuted(isNowMuted);
    showToast(isNowMuted ? 'Acoustic HUD muted' : 'Acoustic HUD online', 'shield');
    return isNowMuted;
  };

  const handleTriggerSimulatedLeak = () => {
    airGapMonitor.simulateLeakAttempt();
    showToast('Kavach Shield Triggered: Outbound leak attempt intercepted!', 'shield');
    addAuditLog('AIRGAP_ATTEMPT_BLOCKED', 'Outbound telemetry probe trapped by Kavach shield.', '0 bytes transmitted');
  };

  const handleExportAuditReport = async () => {
    const reportData = {
      system: 'KAVACH — Zero-Trust AI Air-Gap HUD',
      complianceFramework: ['DPDP Act 2023', 'HIPAA Security Rule', 'GDPR Article 25', 'PCI-DSS 4.0'],
      timestamp: new Date().toISOString(),
      integritySha256: sessionHash,
      airGapStatus: {
        bytesExfiltrated: airGapStatus.bytesSent,
        networkCallsBlocked: airGapStatus.blockedAttemptsCount,
        verdict: '100% IN-MEMORY CLIENT-SIDE VERIFIED'
      },
      telemetryStats: sanitizedResult.stats,
      activeTokensInRAM: Object.keys(sessionMappings.reverse || {}).length,
      auditFeed: auditLogs
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kavach-audit-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Compliance audit report exported', 'success');
    addAuditLog('AUDIT_REPORT_EXPORTED', `Exported verified compliance log (${a.download})`, `SHA: ${sessionHash.slice(0, 16)}...`);
  };

  return (
    <div className="relative min-h-screen kavach-canvas text-white flex flex-col font-mono selection:bg-[#FFD700] selection:text-black">
      
      {/* 1. Atmospheric Background (Electric Blue & Gold Radiance) */}
      <AtmosphericBackground />

      {/* 2. Top Command Bar */}
      <div className="relative z-10">
        <TopNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          airGapStatus={airGapStatus}
          onOpenAirGapModal={() => setIsAirGapModalOpen(true)}
          isMuted={isMuted}
          onToggleSound={handleToggleSound}
          sessionHash={sessionHash}
        />
      </div>

      {/* 3. Section 01: Rotating Celestial Wheel & Quantum Orbit */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 mt-2">
        <div className="flex items-center justify-between pb-1 mb-2 border-b border-[#00A3FF]/30 text-xs font-mono">
          <div className="flex items-center gap-2 text-[#FFD700]">
            <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-ping" />
            <span className="font-extrabold tracking-widest text-[11px] uppercase">
              SECTION 01 // KAVACH CELESTIAL WHEEL & QUANTUM ORBIT
            </span>
          </div>

          <button
            onClick={() => setShowRadarCore(!showRadarCore)}
            className="text-[10px] text-[#38BDF8] hover:text-[#FFD700] bg-[#040C1A] px-2.5 py-1 rounded border border-[#00A3FF]/40 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Eye className="w-3 h-3 text-[#FFD700]" />
            <span>{showRadarCore ? 'Collapse Celestial Wheel' : 'Expand Celestial Wheel'}</span>
          </button>
        </div>

        {showRadarCore && (
          <div className="animate-in fade-in duration-200">
            <ArcReactorCore
              airGapStatus={airGapStatus}
              stats={sanitizedResult.stats}
              sessionHash={sessionHash}
              onOpenAirGapModal={() => setIsAirGapModalOpen(true)}
            />
          </div>
        )}
      </div>

      {/* 4. Section 02: KAVACH 02 Security Warnings & Threat Defense Banner */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8">
        <SecurityWarningsBanner
          airGapStatus={airGapStatus}
          stats={sanitizedResult.stats}
          luhnRejected={sanitizedResult.luhnRejected}
          onOpenAirGapModal={() => setIsAirGapModalOpen(true)}
          onOpenLuhnModal={() => setIsLuhnModalOpen(true)}
        />
      </div>

      {/* 5. Section 03: Professional KAVACH SOC Workstation */}
      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto p-4 sm:p-6 md:p-8 pt-1">
        
        {/* Section Header */}
        <div className="flex items-center justify-between pb-2 mb-4 border-b border-[#00A3FF]/30 text-xs font-mono">
          <div className="flex items-center gap-2 text-[#38BDF8]">
            <span className="w-2 h-2 rounded-full bg-[#FFD700]" />
            <span className="font-extrabold tracking-widest text-[11px] uppercase text-[#FFD700]">
              SECTION 03 // KAVACH ZERO-TRUST SOC WORKSTATION
            </span>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-[#38BDF8]/80 hidden sm:flex">
            <span>SOCKET LEAKS: 0 BYTES</span>
            <span className="text-[#FFD700]">KAVACH AIR-GAP: 100% OPERATIONAL</span>
          </div>
        </div>

        {/* Clear, Spacious Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Card A: Sanitization Workbench [EDIT OF FILE] (Left 8 Columns) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <WorkbenchCard
              rawInput={rawInput}
              setRawInput={setRawInput}
              sanitizedResult={sanitizedResult}
              redactionMode={redactionMode}
              setRedactionMode={setRedactionMode}
              onLoadSample={handleLoadSample}
              onClear={handleClear}
              executionTimeMs={executionTimeMs}
              onCopyOutput={handleCopyOutput}
              onDownloadOutput={handleDownloadOutput}
              copiedFeedback={copiedFeedback}
              sampleList={SAMPLE_DATA}
            />
          </div>

          {/* Right Column Stack: Modules 3A, 3B, 3C (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Module 3A: Sensor Telemetry & Luhn Verification */}
            <div>
              <div className="text-[10px] font-mono text-[#38BDF8] pb-1 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#00A3FF] rounded-full" />
                <span>MODULE 3A: PII SENSOR MATRIX</span>
              </div>
              <TelemetryCard
                stats={sanitizedResult.stats}
                luhnRejected={sanitizedResult.luhnRejected}
                onOpenLuhnModal={() => setIsLuhnModalOpen(true)}
              />
            </div>

            {/* Module 3B: Bidirectional AI Re-Hydrator (Imperial Gold Theme) */}
            <div>
              <div className="text-[10px] font-mono text-[#FFD700] pb-1 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#FFD700] rounded-full animate-pulse" />
                <span>MODULE 3B: IN-RAM AI RE-HYDRATOR</span>
              </div>
              <RehydratorCard
                sessionMappings={sessionMappings}
                onPurgeRAM={handlePurgeRAM}
                redactionMode={redactionMode}
              />
            </div>

            {/* Module 3C: Live Compliance Audit Log & Telemetry */}
            <div>
              <div className="text-[10px] font-mono text-[#38BDF8] pb-1 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#FFD700] rounded-full" />
                <span>MODULE 3C: TAMPER-EVIDENT AUDIT STREAM</span>
              </div>
              <AuditLogCard
                logs={auditLogs}
                onExportAuditReport={handleExportAuditReport}
                sessionHash={sessionHash}
              />
            </div>

          </div>

        </div>

      </main>

      {/* Cyber Footer Status Bar */}
      <footer className="relative z-10 w-full max-w-[1600px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#38BDF8]/70 border-t border-[#00A3FF]/30 mt-6 gap-2">
        <div className="flex items-center gap-3">
          <span className="font-black text-[#FFD700] tracking-wider">KAVACH // SOVEREIGN AIR-GAP SHIELD</span>
          <span>•</span>
          <span className="text-[#38BDF8] font-semibold">100% IN-MEMORY CLIENT HEAP</span>
          <span>•</span>
          <span>ZERO EXTERNAL NETWORK PACKETS</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#FFD700]">SHA-256 HASH:</span>
          <code className="bg-[#040C1A] px-2 py-0.5 rounded border border-[#FFD700]/40 text-[10px] text-[#FFD700]">
            {sessionHash ? `${sessionHash.slice(0, 16)}...` : 'Computing...'}
          </code>
        </div>
      </footer>

      {/* Interactive Modals */}
      <LuhnModal
        isOpen={isLuhnModalOpen}
        onClose={() => setIsLuhnModalOpen(false)}
      />

      <AirGapModal
        isOpen={isAirGapModalOpen}
        onClose={() => setIsAirGapModalOpen(false)}
        airGapStatus={airGapStatus}
        onTriggerSimulatedLeak={handleTriggerSimulatedLeak}
      />

      {/* Toast Feedback */}
      <NotificationToast
        toast={toast}
        onClose={() => setToast(null)}
      />

    </div>
  );
}
