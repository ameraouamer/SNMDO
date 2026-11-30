import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shield, Keyboard, CheckCircle2 } from 'lucide-react';

interface StatusBarProps {
  onOpenShortcuts: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ onOpenShortcuts }) => {
  const { user } = useAuth();

  return (
    <footer className="h-7 bg-[#0b0e14] border-t border-white/[0.06] px-3.5 flex items-center justify-between text-[11px] text-slate-400 select-none shrink-0 no-print">
      {/* Left items: System state & service */}
      <div className="flex items-center space-x-3 rtl:space-x-reverse">
        <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium text-slate-300">SNMDO Opérationnel</span>
        </div>
        <span className="text-white/20">•</span>
        <div className="hidden sm:flex items-center space-x-1.5 rtl:space-x-reverse text-slate-400">
          <Shield className="w-3 h-3 text-slate-500" />
          <span>Réseau Hospitalier Sécurisé</span>
        </div>
        {user?.service?.name && (
          <>
            <span className="text-white/20 hidden md:inline">•</span>
            <span className="hidden md:inline text-slate-300 font-medium truncate max-w-xs">
              {user.service.name}
            </span>
          </>
        )}
      </div>

      {/* Right items: Clean keyboard shortcuts trigger only (no english sign, no search button) */}
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <button
          onClick={onOpenShortcuts}
          className="flex items-center space-x-1 rtl:space-x-reverse text-slate-400 hover:text-slate-200 transition-colors px-1.5 py-0.5 rounded hover:bg-white/[0.04]"
          title="Raccourcis clavier (?)"
        >
          <Keyboard className="w-3 h-3 text-slate-400" />
          <span className="font-mono text-[10px]">?</span>
        </button>
      </div>
    </footer>
  );
};
