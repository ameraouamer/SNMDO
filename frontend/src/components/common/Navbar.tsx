import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import {
  Menu,
  Search,
  User as UserIcon,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { Badge } from './Badge';

interface NavbarProps {
  onToggleSidebar?: () => void;
  onOpenMobileMenu?: () => void;
  sidebarCollapsed?: boolean;
  onOpenSearch?: () => void;
  onOpenProfile?: () => void;
  onOpenShortcuts?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMobileMenu,
  onOpenSearch,
  onOpenProfile,
  onOpenShortcuts,
}) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };
    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuOpen]);

  const getRoleBadge = (role?: string) => {
    if (!role) return null;
    return <Badge variant="role" value={role as any} size="sm" />;
  };

  const getInitials = (name?: string): string => {
    if (!name) return '?';
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');
  };

  const avatarColors: Record<string, string> = {
    admin: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    director: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    hygienist: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    service: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  };
  const avatarClass =
    (user?.role && avatarColors[user.role]) ||
    'bg-slate-700 text-slate-300 border-white/10';

  return (
    <header className="sticky top-0 z-30 h-14 bg-[#111827] border-b border-white/[0.08] flex items-center no-print shrink-0">
      <div className="flex items-center justify-between w-full px-3 sm:px-4 gap-2">
        {/* Top-Left: Mobile drawer trigger + user role badge and service name */}
        <div className="flex items-center space-x-2 sm:space-x-2.5 rtl:space-x-reverse min-w-0">
          {onOpenMobileMenu && (
            <button
              onClick={onOpenMobileMenu}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors shrink-0"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          {user && getRoleBadge(user.role)}
          {user?.service?.name && (
            <span className="text-xs text-slate-400 hidden sm:inline truncate max-w-xs">
              • {user.service.name}
            </span>
          )}
        </div>

        {/* Center: Search for patients, users, dossiers, services */}
        {onOpenSearch && (
          <button
            onClick={onOpenSearch}
            className="hidden md:flex items-center space-x-2.5 rtl:space-x-reverse px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] text-slate-400 hover:text-slate-200 text-xs transition-all w-72 justify-between group"
          >
            <div className="flex items-center space-x-2 rtl:space-x-reverse min-w-0">
              <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-400 transition-colors shrink-0" />
              <span className="truncate">Rechercher un praticien, patient...</span>
            </div>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white/[0.06] border border-white/[0.08] rounded shrink-0">
              ⌘K
            </kbd>
          </button>
        )}

        {/* Right Tools: Mobile Search, Language & Interactive User Profile Dropdown */}
        <div className="flex items-center space-x-2 sm:space-x-3 rtl:space-x-reverse shrink-0">
          {onOpenSearch && (
            <button
              onClick={onOpenSearch}
              className="md:hidden p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors"
              aria-label="Rechercher"
            >
              <Search className="w-4 h-4" />
            </button>
          )}
          <LanguageSwitcher />

          {user && (
            <div className="relative" ref={profileMenuRef}>
              {/* Interactive Profile Pill Trigger */}
              <button
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className={`flex items-center space-x-2.5 rtl:space-x-reverse p-1.5 rounded-xl border transition-all ${
                  profileMenuOpen
                    ? 'bg-white/[0.08] border-white/[0.20]'
                    : 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.14]'
                }`}
                title="Menu profil et compte"
              >
                {/* Avatar with initials */}
                <div
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold shrink-0 ${avatarClass}`}
                >
                  {getInitials(user.full_name)}
                </div>

                {/* Name & Role preview */}
                <div className="hidden sm:flex flex-col text-start rtl:text-end pe-1">
                  <span className="text-xs font-semibold text-slate-200 leading-tight truncate max-w-[130px]">
                    {user.full_name}
                  </span>
                  <span className="text-[10px] text-slate-400 leading-none truncate max-w-[130px]">
                    {user.service?.name || user.email}
                  </span>
                </div>

                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                    profileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Rich Profile Dropdown Menu */}
              {profileMenuOpen && (
                <div className="absolute right-0 rtl:right-auto rtl:left-0 top-full mt-2 w-72 bg-[#161b27] border border-white/[0.12] rounded-2xl shadow-modal overflow-hidden z-50 animate-modal-enter text-xs">
                  {/* User summary header */}
                  <div className="p-4 border-b border-white/[0.08] bg-white/[0.02]">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm font-bold shrink-0 ${avatarClass}`}
                      >
                        {getInitials(user.full_name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-100 truncate text-xs">
                          {user.full_name}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                      {getRoleBadge(user.role)}
                      <div className="flex items-center space-x-1 rtl:space-x-reverse text-[10px] text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Session active</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions list */}
                  <div className="p-2 space-y-0.5">
                    {/* View Profile */}
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        onOpenProfile?.();
                      }}
                      className="w-full flex items-center space-x-2.5 rtl:space-x-reverse px-3 py-2 rounded-xl text-slate-300 hover:text-slate-100 hover:bg-white/[0.06] transition-colors text-start"
                    >
                      <UserIcon className="w-4 h-4 text-brand-400 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <span className="block font-medium">Mon Profil & Habilitations</span>
                        <span className="block text-[10px] text-slate-500">
                          Détails du compte et droits d'accès
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Logout section */}
                  <div className="p-2 border-t border-white/[0.08] bg-white/[0.01]">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center space-x-2.5 rtl:space-x-reverse px-3 py-2 rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors text-start font-medium"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                      <span>{t('logout')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
