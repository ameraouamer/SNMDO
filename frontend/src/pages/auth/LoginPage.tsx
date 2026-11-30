import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Eye, EyeOff, AlertCircle, ChevronDown } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError(t('login_desc') ? 'Veuillez remplir tous les champs obligatoires' : 'Please fill all required fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await login(email.trim(), password);
    } catch (err: any) {
      setError(
        err?.data?.detail ||
          err?.message ||
          'Identifiants invalides ou champs manquants / Invalid credentials'
      );
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setShowDemo(false);
  };

  return (
    <AuthLayout>
      {/* Heading */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-100">
          {t('login_title')}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          {t('login_desc')}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-lg flex items-start space-x-2 rtl:space-x-reverse">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          label={t('email')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ex: urgences@snmdo.dz"
          required
          autoFocus
        />

        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            label={t('password')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-7 right-3 rtl:right-auto rtl:left-3 text-slate-500 hover:text-slate-300 focus:outline-none transition-colors duration-150"
            title={showPassword ? t('hide_password') : t('show_password')}
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2"
          isLoading={loading}
        >
          {loading ? t('logging_in') : t('sign_in')}
        </Button>
      </form>

      {/* Demo credentials collapsible pill */}
      <div className="mt-6 pt-4 border-t border-white/[0.08]">
        <button
          type="button"
          onClick={() => setShowDemo(!showDemo)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[0.07] transition-all duration-150"
        >
          <span className="font-medium">Comptes de démonstration / Demo accounts</span>
          <ChevronDown
            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
              showDemo ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showDemo && (
          <div className="mt-2 p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-2 text-[11px]">
            {[
              {
                role: 'Service',
                email: 'urgences@snmdo.dz',
                password: 'UserPassword123!',
                color: 'text-blue-400',
              },
              {
                role: 'Hygiéniste',
                email: 'hygiene@snmdo.dz',
                password: 'HygienistPassword123!',
                color: 'text-emerald-400',
              },
              {
                role: 'Admin',
                email: 'admin@snmdo.dz',
                password: 'AdminPassword123!',
                color: 'text-violet-400',
              },
            ].map(({ role, email: demoEmail, password: demoPass, color }) => (
              <button
                key={demoEmail}
                type="button"
                onClick={() => fillDemo(demoEmail, demoPass)}
                className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-white/[0.06] transition-colors duration-150 text-left group"
              >
                <span className="text-slate-500">
                  <span className={`font-semibold ${color} mr-1.5`}>{role}:</span>
                  <span className="font-mono">{demoEmail}</span>
                </span>
                <span className="text-slate-600 group-hover:text-slate-400 text-[10px]">
                  Utiliser →
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </AuthLayout>
  );
};
