import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { dashboardService } from '../../services/dashboardService';
import { declarationService } from '../../services/declarationService';
import { DeclarationTable } from '../../components/declarations/DeclarationTable';
import { DeclarationDetailsModal } from '../../components/declarations/DeclarationDetailsModal';
import { Button } from '../../components/common/Button';
import { Declaration } from '../../types/declaration';
import { ServiceDashboardStats } from '../../types/dashboard';
import {
  FilePlus,
  Send,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Activity,
  Layers,
} from 'lucide-react';
import { useToast } from '../../components/common/Toast';
import { Skeleton } from '../../components/common/Spinner';

interface Props {
  onNewDeclaration: () => void;
}

export const ServiceDashboardPage: React.FC<Props> = ({ onNewDeclaration }) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { success: showSuccess, error: showError } = useToast();

  const [stats, setStats] = useState<ServiceDashboardStats | null>(null);
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedDeclaration, setSelectedDeclaration] = useState<Declaration | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setRefreshing(true);
    try {
      const [statsData, decsData] = await Promise.all([
        dashboardService.getServiceStats(),
        declarationService.list(),
      ]);
      setStats(statsData);
      setDeclarations(decsData);
    } catch (err: any) {
      console.error('Failed to load service dashboard data:', err);
      showError('Erreur de chargement', 'Impossible de récupérer les statistiques du service.');
    } finally {
      setLoading(false);
      setTimeout(() => setRefreshing(false), 500);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmitDraft = async (id: number) => {
    try {
      await declarationService.submit(id);
      showSuccess('Déclaration soumise', 'Le dossier a été transmis au Bureau d’Hygiène.');
      fetchData();
    } catch (err: any) {
      console.error('Failed to submit draft:', err);
      showError('Erreur de soumission', err?.data?.detail || err?.message || 'Échec de la soumission');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Service Identity & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="p-1 rounded bg-brand-500/10 text-brand-400">
              <Activity className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-100">
              {t('dashboard')} — {user?.service?.name || 'Service déclarant'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Surveillance épidémiologique active et notification rapide des MDO hospitalières
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={fetchData}
            title="Rafraîchir les données"
            className="flex-1 sm:flex-none justify-center"
          >
            <RotateCcw
              className={`w-3.5 h-3.5 mr-1.5 ${refreshing ? 'animate-spin text-brand-400' : ''}`}
            />
            <span>Actualiser</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={onNewDeclaration}
            className="flex-1 sm:flex-none justify-center bg-brand-600 hover:bg-brand-500 shadow-glow-brand"
          >
            <FilePlus className="w-4 h-4 mr-1.5" />
            <span>{t('new_declaration')}</span>
          </Button>
        </div>
      </div>

      {/* KPI Counters (Dark Surface Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Submitted */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {t('total_submitted')}
            </span>
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <Send className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-slate-100 mt-2 font-mono">
              {stats?.total_submitted ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Dossiers transmis à ce jour
          </span>
        </div>

        {/* Pending Review */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {t('pending')}
            </span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-amber-400 mt-2 font-mono">
              {stats?.pending_review ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Instruction en cours
          </span>
        </div>

        {/* Accepted / Approved */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {t('accepted')}
            </span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-emerald-400 mt-2 font-mono">
              {stats?.accepted ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Confirmées par l'hygiène
          </span>
        </div>

        {/* Rejected */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {t('rejected_count')}
            </span>
            <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-rose-400 mt-2 font-mono">
              {stats?.rejected ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Rejetées ou infirmées
          </span>
        </div>
      </div>

      {/* Main Declarations Table Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2 rtl:space-x-reverse">
              <Layers className="w-4 h-4 text-brand-400" />
              <span>Historique des Déclarations du Service</span>
            </h3>
            <p className="text-xs text-slate-400">
              Consultez le statut en temps réel et les avis émis par le Bureau d'Hygiène Hospitalière
            </p>
          </div>
        </div>

        <DeclarationTable
          declarations={declarations}
          onViewDetails={(dec) => setSelectedDeclaration(dec)}
          onSubmitDraft={handleSubmitDraft}
          onRefresh={fetchData}
        />
      </div>

      {/* Details Modal */}
      <DeclarationDetailsModal
        declaration={selectedDeclaration}
        isOpen={!!selectedDeclaration}
        onClose={() => setSelectedDeclaration(null)}
      />
    </div>
  );
};
