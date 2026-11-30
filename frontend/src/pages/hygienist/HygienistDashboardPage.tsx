import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { dashboardService } from '../../services/dashboardService';
import { declarationService } from '../../services/declarationService';
import { ReviewDeclarationModal } from './ReviewDeclarationModal';
import { DeclarationDetailsModal } from '../../components/declarations/DeclarationDetailsModal';
import { Button } from '../../components/common/Button';
import { Declaration } from '../../types/declaration';
import { HygienistDashboardStats } from '../../types/dashboard';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { Skeleton } from '../../components/common/Spinner';
import {
  Inbox,
  Clock,
  CheckCircle2,
  AlertOctagon,
  Printer,
  RotateCcw,
  ShieldCheck,
  Eye,
  Shield,
  Search,
} from 'lucide-react';

interface Props {
  onGoToPrint: () => void;
}

export const HygienistDashboardPage: React.FC<Props> = ({ onGoToPrint }) => {
  const { t } = useLanguage();

  const [stats, setStats] = useState<HygienistDashboardStats | null>(null);
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedReviewDec, setSelectedReviewDec] = useState<Declaration | null>(null);
  const [selectedDetailsDec, setSelectedDetailsDec] = useState<Declaration | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('triage');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fetchData = async () => {
    setLoading(true);
    setRefreshing(true);
    try {
      const [statsData, decsData] = await Promise.all([
        dashboardService.getHygienistStats(),
        declarationService.list(),
      ]);
      setStats(statsData);
      setDeclarations(decsData);
    } catch (err) {
      console.error('Failed to load hygienist data:', err);
    } finally {
      setLoading(false);
      setTimeout(() => setRefreshing(false), 500);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const triageDeclarations = declarations.filter((d) => {
    const matchesFilter =
      filterStatus === 'triage'
        ? d.status === 'submitted' || d.status === 'under_review'
        : filterStatus === 'approved'
        ? d.status === 'approved'
        : filterStatus === 'rejected'
        ? d.status === 'rejected'
        : d.status !== 'draft';

    const matchesSearch =
      !searchQuery.trim() ||
      d.declaration_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.disease_name && d.disease_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      d.disease_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.service?.name && d.service.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (d.patient_identifier && d.patient_identifier.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="p-1 rounded bg-emerald-500/10 text-emerald-400">
              <Shield className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-100">
              Bureau d'Hygiène Hospitalière — File de Triage & Instruction
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Validation épidémiologique, confirmation microbiologique et instruction des cas
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <Button variant="secondary" size="sm" onClick={fetchData} title="Rafraîchir" className="flex-1 sm:flex-none justify-center">
            <RotateCcw
              className={`w-3.5 h-3.5 mr-1.5 ${refreshing ? 'animate-spin text-emerald-400' : ''}`}
            />
            <span>Actualiser</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={onGoToPrint}
            className="flex-1 sm:flex-none justify-center bg-emerald-600 hover:bg-emerald-500 text-white shadow-glow-brand"
          >
            <Printer className="w-4 h-4 mr-1.5" />
            <span>{t('print_bulletin')}</span>
          </Button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Pending Submitted */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Nouvelles Soumissions
            </span>
            <div className="p-2 bg-sky-500/10 text-sky-400 rounded-xl border border-sky-500/20">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-sky-400 mt-2 font-mono">
              {stats?.pending_submitted ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">À instruire en priorité</span>
        </div>

        {/* Under Review */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              En cours d'examen
            </span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-amber-400 mt-2 font-mono">
              {stats?.under_review ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">Attente résultats labo</span>
        </div>

        {/* Approved */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Confirmées
            </span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-emerald-400 mt-2 font-mono">
              {stats?.approved_total ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">Certifiées épidémiologiquement</span>
        </div>

        {/* Rejected */}
        <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 shadow-card hover:border-white/[0.16] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Rejetées / Infirmées
            </span>
            <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          {loading ? (
            <Skeleton className="h-8 w-16 mt-2" />
          ) : (
            <p className="text-2xl font-bold text-rose-400 mt-2 font-mono">
              {stats?.rejected_total ?? 0}
            </p>
          )}
          <span className="text-[10px] text-slate-500 mt-0.5 block">Diagnostic écarté</span>
        </div>
      </div>

      {/* Triage Queue Table */}
      <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl shadow-card overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/[0.06] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white/[0.01]">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-2.5" />
            <input
              type="text"
              placeholder="Rechercher code, maladie, service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-9 pe-3 py-1.5 text-xs bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] text-slate-100 placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-colors"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-xs overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setFilterStatus('triage')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                filterStatus === 'triage'
                  ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              À traiter ({(stats?.pending_submitted ?? 0) + (stats?.under_review ?? 0)})
            </button>

            <button
              onClick={() => setFilterStatus('approved')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                filterStatus === 'approved'
                  ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              Confirmées ({stats?.approved_total ?? 0})
            </button>

            <button
              onClick={() => setFilterStatus('rejected')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                filterStatus === 'rejected'
                  ? 'bg-rose-500/15 border border-rose-500/30 text-rose-300 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              Rejetées ({stats?.rejected_total ?? 0})
            </button>

            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all shrink-0 ${
                filterStatus === 'all'
                  ? 'bg-white/[0.10] text-slate-200 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              Toutes
            </button>
          </div>
        </div>

        {/* Mobile Card List */}
        <div className="md:hidden divide-y divide-white/[0.06]">
          {triageDeclarations.length === 0 ? (
            <div className="px-4 py-10">
              <EmptyState
                icon={Inbox}
                title="File de triage vide"
                description="Aucun dossier n'est en attente d'instruction pour les critères sélectionnés."
              />
            </div>
          ) : (
            triageDeclarations.map((d) => (
              <div key={d.id} className="p-4 space-y-3 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20 font-mono text-xs font-semibold text-brand-400">
                    {d.declaration_code}
                  </span>
                  <Badge variant="status" value={d.status} size="sm" dot />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {d.disease_name || d.disease_code}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {d.service?.name || `Service #${d.service_id}`} •{' '}
                    <span className="font-mono">{d.disease_code}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono text-slate-300">
                    Patient: {d.patient_identifier || 'Anonyme'}
                  </span>
                  <span>
                    {d.submitted_at
                      ? new Date(d.submitted_at).toLocaleDateString()
                      : new Date(d.created_at).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Button
                    variant="secondary"
                    size="xs"
                    onClick={() => setSelectedDetailsDec(d)}
                    className="flex-1 justify-center"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1" />
                    <span>Dossier</span>
                  </Button>
                  <Button
                    variant="primary"
                    size="xs"
                    onClick={() => setSelectedReviewDec(d)}
                    className="flex-1 justify-center bg-emerald-600 hover:bg-emerald-500 shadow-sm"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                    <span>Statuer</span>
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-xs text-start">
            <thead className="bg-white/[0.02] text-slate-400 font-semibold uppercase tracking-wider text-[11px] border-b border-white/[0.06]">
              <tr>
                <th className="px-4 py-3 text-start">Code ID</th>
                <th className="px-4 py-3 text-start">Service Source</th>
                <th className="px-4 py-3 text-start">Maladie Notifiée</th>
                <th className="px-4 py-3 text-start">Patient</th>
                <th className="px-4 py-3 text-start">Date Soumission</th>
                <th className="px-4 py-3 text-start">Statut</th>
                <th className="px-4 py-3 text-end">Instruction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {triageDeclarations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12">
                    <EmptyState
                      icon={Inbox}
                      title="File de triage vide"
                      description="Aucun dossier n'est en attente d'instruction pour les critères sélectionnés."
                    />
                  </td>
                </tr>
              ) : (
                triageDeclarations.map((d) => (
                  <tr
                    key={d.id}
                    className="hover:bg-white/[0.03] transition-colors group"
                  >
                    <td className="px-4 py-3 font-mono font-semibold text-brand-400">
                      <span className="px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20">
                        {d.declaration_code}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-200">
                      {d.service?.name || `Service #${d.service_id}`}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-slate-100 block group-hover:text-emerald-300 transition-colors">
                        {d.disease_name || d.disease_code}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {d.disease_code}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300 font-mono">
                      {d.patient_identifier || 'Anonyme'}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {d.submitted_at
                        ? new Date(d.submitted_at).toLocaleDateString()
                        : new Date(d.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="status" value={d.status} size="sm" dot />
                    </td>
                    <td className="px-4 py-3 text-end">
                      <div className="flex items-center justify-end space-x-1.5 rtl:space-x-reverse">
                        <Button
                          variant="secondary"
                          size="xs"
                          onClick={() => setSelectedDetailsDec(d)}
                          title="Consulter le dossier complet"
                        >
                          <Eye className="w-3.5 h-3.5 mr-1" />
                          <span>Dossier</span>
                        </Button>

                        <Button
                          variant="primary"
                          size="xs"
                          onClick={() => setSelectedReviewDec(d)}
                          className="bg-emerald-600 hover:bg-emerald-500 shadow-sm"
                          title="Statuer sur ce cas"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                          <span>Statuer</span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Action Modal */}
      <ReviewDeclarationModal
        declaration={selectedReviewDec}
        isOpen={!!selectedReviewDec}
        onClose={() => setSelectedReviewDec(null)}
        onSuccess={fetchData}
      />

      {/* Inspection Modal */}
      <DeclarationDetailsModal
        declaration={selectedDetailsDec}
        isOpen={!!selectedDetailsDec}
        onClose={() => setSelectedDetailsDec(null)}
      />
    </div>
  );
};
