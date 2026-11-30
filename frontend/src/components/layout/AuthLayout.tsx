import React from 'react';
import { Activity } from 'lucide-react';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0a0d14] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Radial gradient halo behind card */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          style={{
            width: '600px',
            height: '500px',
            background:
              'radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, rgba(59,130,246,0.03) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Top right language switcher */}
      <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-10">
        <LanguageSwitcher />
      </div>

      {/* Logo area */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <div className="mx-auto w-14 h-14 bg-blue-600/20 border border-blue-500/30 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/10">
          <Activity className="w-7 h-7 text-blue-400" />
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-100">
          {t('app_title')}
        </h2>
        <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
          {t('app_subtitle')}
        </p>
      </div>

      {/* Card */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0 relative z-10">
        <div
          className="bg-[#161b27] border border-white/10 rounded-2xl shadow-2xl py-8 px-6"
          style={{ animation: 'authCardIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both' }}
        >
          {children}
        </div>
      </div>

      <style>{`
        @keyframes authCardIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};
