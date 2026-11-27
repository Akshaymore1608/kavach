import React from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, Trash2, X, Shield } from 'lucide-react';

export default function NotificationToast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />,
    warning: <AlertTriangle className="w-4 h-4 text-[#FFB800]" />,
    shield: <Shield className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />,
    purge: <Trash2 className="w-4 h-4 text-red-400" />
  };

  const bgStyles = {
    success: 'bg-[#040C1A] text-[#FFD700] border-[#FFD700] shadow-[0_0_25px_rgba(255,215,0,0.4)]',
    warning: 'bg-[#181002] text-[#FFB800] border-[#FFB800] shadow-[0_0_25px_rgba(255,184,0,0.4)]',
    shield: 'bg-[#02182B] text-[#38BDF8] border-[#00A3FF] shadow-[0_0_25px_rgba(0,163,255,0.4)]',
    purge: 'bg-[#1A0808] text-red-300 border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.4)]'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 transition-all duration-200 animate-in fade-in slide-in-from-bottom-3">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-mono text-xs ${bgStyles[toast.type] || bgStyles.success}`}>
        {icons[toast.type] || icons.success}
        <span className="font-semibold tracking-tight">{toast.message}</span>
        <button
          onClick={onClose}
          className="ml-2 p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="w-3.5 h-3.5 text-stone-400" />
        </button>
      </div>
    </div>
  );
}
