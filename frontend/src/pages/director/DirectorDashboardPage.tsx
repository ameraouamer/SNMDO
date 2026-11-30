import React, { useEffect, useState } from 'react';
import { dashboardService } from '../../services/dashboardService';
import { DirectorDashboardStats } from '../../types/dashboard';
import { Button } from '../../components/common/Button';
import {
  ShieldCheck,
  Calendar,
  Building2,
  Activity,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';

export const DirectorDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DirectorDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [rotating, setRotating] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setRotating(true);
    setTimeout(() => setRotating(false), 600);
    try {
      const data = await dashboardService.getDirectorStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load director stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalApproved = stats?.approved_declarations_total ?? 0;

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

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/8">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100">
            Tableau de Bord de Direction & Veille Épidémiologique
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Indicateurs stratégiques et surveillance des maladies à déclaration obligatoire
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchData} title="Rafraîchir" className="self-start sm:self-auto">
          <RotateCcw
            className={`w-3.5 h-3.5 mr-1.5 transition-transform duration-500 ${rotating ? 'rotate-180' : ''}`}
          />
          Actualiser
        </Button>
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
                  Cas Confirmés Total
                </span>
                <div className="p-2 bg-emerald-500/15 text-emerald-400 rounded-lg">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">
                {stats?.approved_declarations_total ?? 0}
              </p>
              <span className="text-[11px] text-slate-500 mt-1 block">Validés par le Bureau d'Hygiène</span>
            </div>

            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Ce mois-ci
                </span>
                <div className="p-2 bg-blue-500/15 text-blue-400 rounded-lg">
                  <Calendar className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">
                {stats?.declarations_this_month ?? 0}
              </p>
              <span className="text-[11px] text-slate-500 mt-1 block">Nouvelles notifications</span>
            </div>

            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Services Notificateurs
                </span>
                <div className="p-2 bg-indigo-500/15 text-indigo-400 rounded-lg">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">
                {stats?.active_reporting_services ?? 0}
              </p>
              <span className="text-[11px] text-slate-500 mt-1 block">Services hospitaliers actifs</span>
            </div>

            <div className="bg-[#1a2035] border border-white/8 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Maladies Différentes
                </span>
                <div className="p-2 bg-purple-500/15 text-purple-400 rounded-lg">
                  <Activity className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-100">
                {stats?.reported_diseases_count ?? 0}
              </p>
              <span className="text-[11px] text-slate-500 mt-1 block">Pathologies sous surveillance</span>
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Disease distribution chart */}
        <div className="bg-[#161b27] border border-white/8 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Distribution des Maladies Déclarées
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Volume et proportion des cas confirmés
              </p>
            </div>
            <TrendingUp className="w-4 h-4 text-slate-500" />
          </div>

          {loading ? (
            <div className="space-y-3 animate-pulse">
              {[70, 50, 35, 20].map((w, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between">
                    <div className="h-2.5 bg-white/10 rounded" style={{ width: `${w}%` }} />
                    <div className="h-2.5 w-12 bg-white/10 rounded" />
                  </div>
                  <div className="w-full bg-white/8 rounded-full h-2" />
                </div>
              ))}
            </div>
          ) : !stats?.disease_distribution || stats.disease_distribution.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Activity className="w-8 h-8 text-slate-600 mb-2" />
              <p className="text-xs text-slate-500">Aucune donnée disponible</p>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.disease_distribution.map((d) => {
                const percentage =
                  totalApproved > 0 ? Math.round((d.count / totalApproved) * 100) : 0;
                return (
                  <div key={d.disease} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-300">{d.disease}</span>
                      <span className="text-slate-400 font-mono">
                        {d.count} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-white/8 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all duration-700"
                        style={{ width: `${Math.max(percentage, 3)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-[#161b27] border border-white/8 rounded-xl p-5 space-y-4">
          <div className="border-b border-white/5 pb-3">
            <h3 className="text-sm font-bold text-slate-100">
              Activité Récente de Notification
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Derniers cas enregistrés au niveau de l'établissement
            </p>
          </div>

          {loading ? (
            <div className="space-y-0 animate-pulse">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="py-2.5 flex items-center justify-between border-b border-white/5">
                  <div className="space-y-1.5">
                    <div className="h-3 w-20 bg-white/10 rounded" />
                    <div className="h-2.5 w-28 bg-white/5 rounded" />
                  </div>
                  <div className="space-y-1.5 items-end flex flex-col">
                    <div className="h-3 w-16 bg-white/10 rounded" />
                    <div className="h-2.5 w-20 bg-white/5 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : !stats?.recent_activity || stats.recent_activity.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Activity className="w-8 h-8 text-slate-600 mb-2" />
              <p className="text-xs text-slate-500">Aucune activité récente</p>
            </div>
          ) : (
            <div>
              {stats.recent_activity.map((act) => (
                <div key={act.id} className="py-2.5 flex items-center justify-between text-xs border-b border-white/5 last:border-0">
                  <div>
                    <span className="font-bold text-blue-400 block">{act.disease_code}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{act.code}</span>
                  </div>
                  <div className="text-end">
                    <span className="capitalize px-2 py-0.5 rounded text-[10px] font-semibold bg-white/8 text-slate-300 block mb-0.5">
                      {act.status}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(act.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
