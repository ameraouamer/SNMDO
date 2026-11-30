import React, { useState, useEffect } from 'react';
import { Navbar } from '../common/Navbar';
import { Sidebar } from '../common/Sidebar';
import { GlobalSearchModal } from '../common/GlobalSearchModal';
import { StatusBar } from '../common/StatusBar';
import { KeyboardShortcutsModal } from '../common/KeyboardShortcutsModal';
import { ProfileModal } from '../common/ProfileModal';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentTab: string;
  onNavigate: (tab: string) => void;
}

const SIDEBAR_STORAGE_KEY = 'snmdo_sidebar_collapsed';

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  currentTab,
  onNavigate,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const handleNavigate = (tab: string) => {
    setMobileMenuOpen(false);
    onNavigate(tab);
  };

  const handleToggle = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarCollapsed));
    } catch {
      // ignore
    }
  }, [sidebarCollapsed]);

  // Global Keyboard shortcuts handler (Cmd+K / Ctrl+K, ?)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // Cmd+K / Ctrl+K opens Search Modal
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
        return;
      }

      if (isInput) return;

      // '?' opens shortcuts modal
      if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setShortcutsModalOpen((prev) => !prev);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen h-dvh overflow-hidden bg-[#0f1117]">
      {/* Sidebar with top-left logo and bar toggle icon (desktop + mobile drawer) */}
      <Sidebar
        currentTab={currentTab}
        onNavigate={handleNavigate}
        collapsed={sidebarCollapsed}
        onToggle={handleToggle}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Navbar */}
        <Navbar
          onToggleSidebar={handleToggle}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          onOpenSearch={() => setSearchModalOpen(true)}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenShortcuts={() => setShortcutsModalOpen(true)}
        />

        {/* Scrollable main content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-3.5 sm:p-6 lg:p-8">
          {children}
        </main>

        {/* Bottom Status Bar (without search button and without english sign) */}
        <StatusBar onOpenShortcuts={() => setShortcutsModalOpen(true)} />
      </div>

      {/* Global Search Modal for names, users, patients, dossiers */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* User Profile & Permissions Modal */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={shortcutsModalOpen}
        onClose={() => setShortcutsModalOpen(false)}
      />
    </div>
  );
};
