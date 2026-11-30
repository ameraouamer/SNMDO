import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Search,
  LayoutDashboard,
  FilePlus,
  Inbox,
  Printer,
  LineChart,
  Users,
  Building2,
  LogOut,
  HelpCircle,
  Activity,
  ArrowRight,
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  onOpenShortcuts: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
  roleRequired?: string[];
  shortcut?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenShortcuts,
}) => {
  const { user, logout } = useAuth();
  const { t, setLanguage, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const items: CommandItem[] = [
    // Service navigation
    {
      id: 'nav-service-dash',
      title: 'Tableau de bord Service (Service Dashboard)',
      category: 'Navigation',
      icon: <LayoutDashboard className="w-4 h-4 text-blue-400" />,
      action: () => onNavigate('service-dashboard'),
      roleRequired: ['service'],
    },
    {
      id: 'nav-new-dec',
      title: 'Nouvelle Déclaration MDO (New Declaration)',
      category: 'Actions',
      icon: <FilePlus className="w-4 h-4 text-emerald-400" />,
      action: () => onNavigate('service-new'),
      roleRequired: ['service'],
      shortcut: 'N',
    },
    // Hygienist navigation
    {
      id: 'nav-hygienist-inbox',
      title: 'File de Triage & Instruction (Hygienist Queue)',
      category: 'Navigation',
      icon: <Inbox className="w-4 h-4 text-emerald-400" />,
      action: () => onNavigate('hygienist-dashboard'),
      roleRequired: ['hygienist'],
    },
    {
      id: 'nav-hygienist-print',
      title: 'Bulletin Épidémiologique Périodique (Print Bulletin)',
      category: 'Actions',
      icon: <Printer className="w-4 h-4 text-sky-400" />,
      action: () => onNavigate('hygienist-print'),
      roleRequired: ['hygienist'],
      shortcut: 'P',
    },
    // Director navigation
    {
      id: 'nav-director-dash',
      title: 'Veille Épidémiologique & Direction (Director Overview)',
      category: 'Navigation',
      icon: <LineChart className="w-4 h-4 text-indigo-400" />,
      action: () => onNavigate('director-dashboard'),
      roleRequired: ['director'],
    },
    // Admin navigation
    {
      id: 'nav-admin-health',
      title: 'Supervision & Santé du Système (System Health)',
      category: 'Navigation',
      icon: <Activity className="w-4 h-4 text-violet-400" />,
      action: () => onNavigate('admin-dashboard'),
      roleRequired: ['admin'],
    },
    {
      id: 'nav-admin-users',
      title: 'Gestion des Utilisateurs & Rôles (User Management)',
      category: 'Administration',
      icon: <Users className="w-4 h-4 text-violet-400" />,
      action: () => onNavigate('admin-users'),
      roleRequired: ['admin'],
    },
    {
      id: 'nav-admin-services',
      title: 'Référentiel des Services Hospitaliers (Services)',
      category: 'Administration',
      icon: <Building2 className="w-4 h-4 text-emerald-400" />,
      action: () => onNavigate('admin-services'),
      roleRequired: ['admin'],
    },
    // General actions
    {
      id: 'lang-fr',
      title: 'Langue: Français (French)',
      category: 'Préférences',
      icon: <span className="text-xs font-bold text-slate-400">FR</span>,
      action: () => setLanguage('fr'),
    },
    {
      id: 'lang-ar',
      title: 'اللغة: العربية (Arabic)',
      category: 'Préférences',
      icon: <span className="text-xs font-bold font-arabic text-emerald-400">عربي</span>,
      action: () => setLanguage('ar'),
    },
    {
      id: 'lang-en',
      title: 'Language: English',
      category: 'Préférences',
      icon: <span className="text-xs font-bold text-slate-400">EN</span>,
      action: () => setLanguage('en'),
    },
    {
      id: 'act-shortcuts',
      title: 'Raccourcis clavier (Keyboard Shortcuts)',
      category: 'Aide',
      icon: <HelpCircle className="w-4 h-4 text-slate-400" />,
      action: onOpenShortcuts,
      shortcut: '?',
    },
    {
      id: 'act-logout',
      title: 'Se déconnecter (Sign out)',
      category: 'Compte',
      icon: <LogOut className="w-4 h-4 text-rose-400" />,
      action: logout,
    },
  ];

  const filteredItems = items.filter((item) => {
    if (item.roleRequired && user?.role && !item.roleRequired.includes(user.role)) {
      return false;
    }
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : prev - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Palette dialog */}
      <div className="relative w-full max-w-xl bg-[#161b27] border border-white/[0.12] rounded-2xl shadow-modal overflow-hidden z-10 animate-modal-enter">
        {/* Search Input bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/[0.08] gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Tapez une commande ou recherchez une action... (ex: Déclaration, Langue)"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-white/[0.06] border border-white/[0.08] rounded">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Aucune commande trouvée pour "{query}"
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs transition-colors text-start ${
                    isSelected
                      ? 'bg-brand-500/15 text-brand-300 font-medium'
                      : 'text-slate-300 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse min-w-0">
                    <div
                      className={`p-1.5 rounded-md ${
                        isSelected ? 'bg-brand-500/20' : 'bg-white/[0.04]'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="truncate">
                      <span className="block text-slate-200">{item.title}</span>
                      <span className="text-[10px] text-slate-500">{item.category}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white/[0.06] border border-white/[0.08] rounded">
                        {item.shortcut}
                      </kbd>
                    )}
                    {isSelected && (
                      <ArrowRight className="w-3.5 h-3.5 text-brand-400" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-white/[0.02] border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <span>↑↓ pour naviguer</span>
            <span>↵ pour exécuter</span>
          </div>
          <span>SNMDO Command Palette</span>
        </div>
      </div>
    </div>
  );
};
