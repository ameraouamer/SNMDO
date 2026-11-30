import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Activity,
  Menu,
  X,
  LayoutDashboard,
  FilePlus,
  Inbox,
  Printer,
  Users,
  Building2,
  LineChart,
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

type NavItem = {
  key: string;
  label: string;
  icon: React.ReactNode;
  activeClass: string;
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onNavigate,
  collapsed,
  onToggle,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const roleAccent: Record<string, string> = {
    service: 'bg-blue-500/15 text-blue-400',
    hygienist: 'bg-emerald-500/15 text-emerald-400',
    director: 'bg-indigo-500/15 text-indigo-400',
    admin: 'bg-violet-500/15 text-violet-400',
  };

  const getNavItems = (): NavItem[] => {
    const accent = roleAccent[user?.role ?? ''] ?? 'bg-blue-500/15 text-blue-400';
    switch (user?.role) {
      case 'service':
        return [
          {
            key: 'service-dashboard',
            label: t('dashboard'),
            icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
          {
            key: 'service-new',
            label: t('new_declaration'),
            icon: <FilePlus className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
        ];
      case 'hygienist':
        return [
          {
            key: 'hygienist-dashboard',
            label: t('triage_inbox'),
            icon: <Inbox className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
          {
            key: 'hygienist-print',
            label: t('print_bulletin'),
            icon: <Printer className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
        ];
      case 'director':
        return [
          {
            key: 'director-dashboard',
            label: t('dashboard'),
            icon: <LineChart className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
        ];
      case 'admin':
        return [
          {
            key: 'admin-dashboard',
            label: t('system_health'),
            icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
          {
            key: 'admin-users',
            label: t('user_management'),
            icon: <Users className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
          {
            key: 'admin-services',
            label: t('service_management'),
            icon: <Building2 className="w-4 h-4 shrink-0" />,
            activeClass: accent,
          },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:flex relative flex-col bg-[#111827] border-e border-white/[0.08] transition-all duration-300 ease-in-out shrink-0 no-print select-none ${
          collapsed ? 'w-[64px]' : 'w-[240px]'
        }`}
      >
        {/* Top Left Brand & Bar Icon Header */}
        <div
          className={`flex items-center h-14 border-b border-white/[0.08] px-3.5 ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          {!collapsed ? (
            <>
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
                <div className="w-7 h-7 bg-blue-600/20 border border-blue-500/40 rounded-lg flex items-center justify-center shrink-0 shadow-inner">
                  <Activity className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-sm font-bold tracking-tight text-slate-100 truncate">
                  SNMDO
                </span>
              </div>

              {/* Bar / Menu toggle icon button */}
              <button
                onClick={onToggle}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors"
                title="Réduire le menu latéral"
              >
                <Menu className="w-4 h-4" />
              </button>
            </>
          ) : (
            /* When collapsed, clicking the bar icon reopens the sidebar */
            <button
              onClick={onToggle}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors flex items-center justify-center"
              title="Ouvrir le menu latéral"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {!collapsed && (
            <p className="px-2.5 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Navigation
            </p>
          )}
          {navItems.map((item) => {
            const isActive = currentTab === item.key;
            return (
              <div key={item.key} className="relative group">
                <button
                  onClick={() => onNavigate(item.key)}
                  className={`w-full flex items-center rounded-xl text-xs font-medium transition-all duration-150 ${
                    collapsed
                      ? 'justify-center px-0 py-2.5'
                      : 'space-x-3 rtl:space-x-reverse px-3 py-2.5'
                  } ${
                    isActive
                      ? item.activeClass
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
                  }`}
                >
                  {item.icon}
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>

                {/* Tooltip for collapsed state */}
                {collapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-[#1e2436] border border-white/10 text-slate-200 text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50 shadow-xl">
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex no-print select-none">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-64 max-w-[80vw] bg-[#111827] border-e border-white/[0.08] flex flex-col h-full shadow-2xl z-10">
            <div className="flex items-center justify-between h-14 border-b border-white/[0.08] px-4">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
                <div className="w-7 h-7 bg-blue-600/20 border border-blue-500/40 rounded-lg flex items-center justify-center shrink-0 shadow-inner">
                  <Activity className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-sm font-bold tracking-tight text-slate-100 truncate">
                  SNMDO
                </span>
              </div>
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] transition-colors"
                aria-label="Fermer le menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-1">
              <p className="px-2.5 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Navigation
              </p>
              {navItems.map((item) => {
                const isActive = currentTab === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => {
                      onNavigate(item.key);
                      onCloseMobile?.();
                    }}
                    className={`w-full flex items-center space-x-3 rtl:space-x-reverse px-3 py-3 rounded-xl text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? item.activeClass
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
