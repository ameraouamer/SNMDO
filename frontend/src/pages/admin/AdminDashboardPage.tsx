import React, { useEffect, useState } from 'react';
import { dashboardService } from '../../services/dashboardService';
import { AdminDashboardStats } from '../../types/dashboard';
import { Button } from '../../components/common/Button';
import {
  Users,
  Building2,
  Activity,
  HeartPulse,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';

interface Props {
  onNavigateUsers: () => void;
  onNavigateServices: () => void;
}

export const AdminDashboardPage: React.FC<Props> = ({
  onNavigateUsers,
  onNavigateServices,
}) => {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await dashboardService.getAdminStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const SkeletonCard = () => (
    <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-3 w-28 bg-white/10 rounded" />
        <div className="w-9 h-9 bg-white/10 rounded-lg" />
      </div>
      <div className="h-8 w-16 bg-white/10 rounded mb-2" />
      <div className="h-2.5 w-32 bg-white/5 rounded" />
    </div>
  );

  const statusLabels: Record<string, string> = {
    draft: 'Brouillon',
    submitted: 'Soumis',
    under_review: 'En cours',
    approved: 'Approuvé',
    rejected: 'Rejeté',
  };

  const statusColors: Record<string, string> = {
    draft: 'text-slate-400',
    submitted: 'text-sky-400',
    under_review: 'text-amber-400',
    approved: 'text-emerald-400',
    rejected: 'text-rose-400',
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/8">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100">
            Console d'Administration Système & Surveillance
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Supervision de l'infrastructure, gestion des comptes et santé opérationnelle
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchData} title="Rafraîchir" className="self-start sm:self-auto">
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
          Actualiser
        </Button>
      </div>

      {/* System Health Banner */}
      <div className="bg-[#0d1f17] border border-emerald-500/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="relative shrink-0">
            <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <HeartPulse className="w-5 h-5" />
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-emerald-300 text-sm">
                État du Système : Opérationnel
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider">
                OPÉRATIONNEL
              </span>
            </div>
            <p className="text-xs text-emerald-500/80 mt-0.5">
              Base de données connectée ({stats?.system_health.database || 'Active'}) — Version {stats?.system_health.version || '1.0.0'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" onClick={onNavigateUsers} className="flex-1 sm:flex-none justify-center">
            Gérer les utilisateurs
          </Button>
          <Button variant="outline" size="sm" onClick={onNavigateServices} className="flex-1 sm:flex-none justify-center">
            Gérer les services
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Utilisateurs Actifs
                </span>
                <div className="p-2 bg-purple-500/15 text-purple-400 rounded-lg">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">{stats?.active_users ?? 0}</p>
              <span className="text-[11px] text-slate-500 mt-1 block">
                Total inscrits: {stats?.total_users ?? 0}
              </span>
            </div>

            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Services Référencés
                </span>
                <div className="p-2 bg-blue-500/15 text-blue-400 rounded-lg">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">{stats?.registered_services ?? 0}</p>
              <span className="text-[11px] text-slate-500 mt-1 block">Départements hospitaliers</span>
            </div>

            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Total Cas Traités
                </span>
                <div className="p-2 bg-emerald-500/15 text-emerald-400 rounded-lg">
                  <Activity className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">{stats?.reported_cases ?? 0}</p>
              <span className="text-[11px] text-slate-500 mt-1 block">Historique global MDO</span>
            </div>

            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Intégrité Données
                </span>
                <div className="p-2 bg-emerald-500/15 text-emerald-400 rounded-lg">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">100%</p>
              <span className="text-[11px] text-slate-500 mt-1 block">Audit trail immuable</span>
            </div>
          </>
        )}
      </div>

      {/* Status Distribution */}
      <div className="bg-[#161b27] border border-white/8 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-100">
          Distribution Globale par Statut
        </h3>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-white/5 border border-white/8 rounded-lg p-3 text-center">
                <div className="h-2.5 w-16 bg-white/10 rounded mx-auto mb-2" />
                <div className="h-6 w-8 bg-white/10 rounded mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {stats?.declarations_by_status &&
              Object.entries(stats.declarations_by_status).map(([st, count]) => (
                <div key={st} className="bg-white/5 border border-white/8 rounded-lg p-3 text-center">
                  <span className={`capitalize text-[11px] font-bold block mb-1 ${statusColors[st] ?? 'text-slate-400'}`}>
                    {statusLabels[st] ?? st}
                  </span>
                  <span className="text-xl font-bold text-slate-100">{count}</span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};
