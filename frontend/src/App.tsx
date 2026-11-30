import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './components/common/Toast';
import { LoginPage } from './pages/auth/LoginPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ServiceDashboardPage } from './pages/service/ServiceDashboardPage';
import { NewDeclarationPage } from './pages/service/NewDeclarationPage';
import { HygienistDashboardPage } from './pages/hygienist/HygienistDashboardPage';
import { PrintStatisticsPage } from './pages/hygienist/PrintStatisticsPage';
import { DirectorDashboardPage } from './pages/director/DirectorDashboardPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { UserManagementPage } from './pages/admin/UserManagementPage';
import { ServiceManagementPage } from './pages/admin/ServiceManagementPage';
import { Activity, Shield } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user, loading, isAuthenticated } = useAuth();
  const [currentTab, setCurrentTab] = useState<string>('');

  // Auto-redirect to the user's role-specific view upon login
  useEffect(() => {
    if (user) {
      switch (user.role) {
        case 'service':
          setCurrentTab('service-dashboard');
          break;
        case 'hygienist':
          setCurrentTab('hygienist-dashboard');
          break;
        case 'director':
          setCurrentTab('director-dashboard');
          break;
        case 'admin':
          setCurrentTab('admin-dashboard');
          break;
        default:
          setCurrentTab('service-dashboard');
      }
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0d14] flex flex-col items-center justify-center space-y-4">
        <div className="relative">
          <div className="w-14 h-14 bg-brand-600/20 border border-brand-500/40 rounded-2xl flex items-center justify-center text-brand-400 shadow-glow-brand animate-pulse">
            <Activity className="w-7 h-7" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center text-emerald-400">
            <Shield className="w-3 h-3" />
          </div>
        </div>
        <div className="text-center space-y-1">
          <h1 className="text-sm font-bold tracking-tight text-slate-100">
            SNMDO
          </h1>
          <p className="text-xs text-slate-400 tracking-wide">
            Initialisation du portail épidémiologique sécurisé...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <DashboardLayout currentTab={currentTab} onNavigate={(tab) => setCurrentTab(tab)}>
      {currentTab === 'service-dashboard' && (
        <ServiceDashboardPage onNewDeclaration={() => setCurrentTab('service-new')} />
      )}
      {currentTab === 'service-new' && (
        <NewDeclarationPage
          onSuccess={() => setCurrentTab('service-dashboard')}
          onCancel={() => setCurrentTab('service-dashboard')}
        />
      )}
      {currentTab === 'hygienist-dashboard' && (
        <HygienistDashboardPage onGoToPrint={() => setCurrentTab('hygienist-print')} />
      )}
      {currentTab === 'hygienist-print' && (
        <PrintStatisticsPage onBack={() => setCurrentTab('hygienist-dashboard')} />
      )}
      {currentTab === 'director-dashboard' && <DirectorDashboardPage />}
      {currentTab === 'admin-dashboard' && (
        <AdminDashboardPage
          onNavigateUsers={() => setCurrentTab('admin-users')}
          onNavigateServices={() => setCurrentTab('admin-services')}
        />
      )}
      {currentTab === 'admin-users' && <UserManagementPage />}
      {currentTab === 'admin-services' && <ServiceManagementPage />}
    </DashboardLayout>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
