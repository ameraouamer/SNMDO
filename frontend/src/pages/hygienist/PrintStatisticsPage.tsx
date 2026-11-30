import React, { useEffect, useState } from 'react';
import { dashboardService } from '../../services/dashboardService';
import { HygienistDashboardStats } from '../../types/dashboard';
import { Button } from '../../components/common/Button';
import { Printer, ArrowLeft, FileText, Activity, Shield } from 'lucide-react';
import { Skeleton } from '../../components/common/Spinner';

interface Props {
  onBack: () => void;
}

export const PrintStatisticsPage: React.FC<Props> = ({ onBack }) => {
  const [stats, setStats] = useState<HygienistDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await dashboardService.getHygienistStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats for print:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalCases = stats?.approved_total ?? 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top action toolbar (hidden during printing) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08] no-print">
        <Button variant="secondary" size="sm" onClick={onBack} className="flex-1 sm:flex-none justify-center">
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          <span>Retour au tableau de bord</span>
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => window.print()}
          className="flex-1 sm:flex-none justify-center bg-brand-600 hover:bg-brand-500 shadow-glow-brand"
        >
          <Printer className="w-4 h-4 mr-1.5" />
          <span>Imprimer le bulletin officiel</span>
        </Button>
      </div>

      {/* Printable Document Sheet (Keeps standard clean white sheet formatting for real paper printing) */}
      <div className="bg-white text-slate-900 border border-slate-300 rounded-2xl p-4 sm:p-8 md:p-12 shadow-2xl space-y-6 print:border-none print:shadow-none print:p-0 print:rounded-none">
        {/* Official Header */}
        <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
          <div className="flex justify-center items-center space-x-2 text-slate-900 font-bold text-sm tracking-wide">
            <Activity className="w-5 h-5 text-blue-700" />
            <span>RÉPUBLIQUE ALGÉRIENNE DÉMOCRATIQUE ET POPULAIRE</span>
          </div>
          <p className="text-xs text-slate-700 font-medium">
            MINISTÈRE DE LA SANTÉ — DIRECTION DE LA SANTÉ ET DE LA POPULATION
          </p>
          <p className="text-xs font-semibold text-slate-900">
            ÉTABLISSEMENT HOSPITALIER — SERVICE D’ÉPIDÉMIOLOGIE ET D’HYGIÈNE HOSPITALIÈRE (SEH)
          </p>
          <h1 className="text-xl font-extrabold text-slate-950 pt-3 tracking-wide uppercase">
            Bulletin Épidémiologique Périodique des MDO
          </h1>
          <p className="text-[11px] text-slate-600 font-mono">
            Édité le :{' '}
            {new Date().toLocaleDateString('fr-FR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Executive summary boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
          <div className="border border-slate-300 rounded-xl p-4 bg-slate-50">
            <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
              Total Cas Confirmés
            </span>
            <span className="text-3xl font-extrabold text-emerald-700 font-mono">
              {stats?.approved_total ?? 0}
            </span>
          </div>
          <div className="border border-slate-300 rounded-xl p-4 bg-slate-50">
            <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
              Dossiers en Instruction
            </span>
            <span className="text-3xl font-extrabold text-amber-700 font-mono">
              {(stats?.pending_submitted ?? 0) + (stats?.under_review ?? 0)}
            </span>
          </div>
          <div className="border border-slate-300 rounded-xl p-4 bg-slate-50">
            <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
              Cas Infirmés / Rejetés
            </span>
            <span className="text-3xl font-extrabold text-rose-700 font-mono">
              {stats?.rejected_total ?? 0}
            </span>
          </div>
        </div>

        {/* Disease distribution breakdown */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-blue-700" />
            <span>1. Répartition des cas par Maladie à Déclaration Obligatoire</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border border-slate-300">
            <thead className="bg-slate-100 text-slate-800 font-semibold border-b border-slate-300">
              <tr>
                <th className="px-3 py-2 text-start">Code & Pathologie MDO</th>
                <th className="px-3 py-2 text-center">Nombre de cas</th>
                <th className="px-3 py-2 text-end">Pourcentage (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {!stats?.disease_distribution || stats.disease_distribution.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-3 py-4 text-center text-slate-500">
                    Aucune maladie déclarée sur la période
                  </td>
                </tr>
              ) : (
                stats.disease_distribution.map((d) => {
                  const pct =
                    totalCases > 0 ? ((d.count / totalCases) * 100).toFixed(1) : '0.0';
                  return (
                    <tr key={d.disease_code}>
                      <td className="px-3 py-2 font-medium text-slate-900">
                        {d.disease_code}
                      </td>
                      <td className="px-3 py-2 text-center font-bold text-slate-800 font-mono">
                        {d.count}
                      </td>
                      <td className="px-3 py-2 text-end font-mono text-slate-700">
                        {pct}%
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            </table>
          </div>
        </div>

        {/* Services breakdown */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-emerald-700" />
            <span>2. Répartition par Service Hospitalier déclarant</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border border-slate-300">
            <thead className="bg-slate-100 text-slate-800 font-semibold border-b border-slate-300">
              <tr>
                <th className="px-3 py-2 text-start">Service hospitalier</th>
                <th className="px-3 py-2 text-end">Cas notifiés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {!stats?.service_distribution || stats.service_distribution.length === 0 ? (
                <tr>
                  <td colSpan={2} className="px-3 py-4 text-center text-slate-500">
                    Aucun service n'a notifié de cas
                  </td>
                </tr>
              ) : (
                stats.service_distribution.map((s) => (
                  <tr key={s.service_name}>
                    <td className="px-3 py-2 font-medium text-slate-900">
                      {s.service_name}
                    </td>
                    <td className="px-3 py-2 text-end font-bold text-blue-800 font-mono">
                      {s.count}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            </table>
          </div>
        </div>

        {/* Signatures section for paper verification */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-4 text-center text-xs text-slate-800 border-t border-slate-300">
          <div>
            <p className="font-semibold">Le Médecin Hygiéniste / Épidémiologiste</p>
            <p className="text-[10px] text-slate-500 mt-0.5">(Cachet et Signature)</p>
            <div className="h-16" />
          </div>
          <div>
            <p className="font-semibold">Le Directeur de l’Établissement</p>
            <p className="text-[10px] text-slate-500 mt-0.5">(Visa de transmission)</p>
            <div className="h-16" />
          </div>
        </div>
      </div>
    </div>
  );
};
