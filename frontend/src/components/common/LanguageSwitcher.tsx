import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-1 rtl:space-x-reverse bg-slate-100 p-1 rounded-lg border border-slate-200">
      <Globe className="w-4 h-4 text-slate-500 ms-1" />
      <button
        onClick={() => setLanguage('fr')}
        className={`px-2 py-1 text-xs font-semibold rounded transition-colors ${
          language === 'fr'
            ? 'bg-white text-blue-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        FR
      </button>
      <button
        onClick={() => setLanguage('ar')}
        className={`px-2 py-1 text-xs font-semibold rounded font-arabic transition-colors ${
          language === 'ar'
            ? 'bg-white text-blue-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        عربي
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 text-xs font-semibold rounded transition-colors ${
          language === 'en'
            ? 'bg-white text-blue-700 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
    </div>
  );
};
