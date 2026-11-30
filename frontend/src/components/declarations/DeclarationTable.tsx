import React, { useState } from 'react';
import { Declaration, DeclarationStatus } from '../../types/declaration';
import { useLanguage } from '../../context/LanguageContext';
import { Search, Eye, Send, FileText, ArrowUpDown, Filter, Calendar, User } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { EmptyState } from '../common/EmptyState';

interface TableProps {
  declarations: Declaration[];
  onViewDetails: (declaration: Declaration) => void;
  onSubmitDraft?: (id: number) => void;
  onRefresh?: () => void;
}

export const DeclarationTable: React.FC<TableProps> = ({
  declarations,
  onViewDetails,
  onSubmitDraft,
}) => {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filtered = declarations.filter((d) => {
    const matchesSearch =
      d.declaration_code.toLowerCase().includes(search.toLowerCase()) ||
      (d.disease_name && d.disease_name.toLowerCase().includes(search.toLowerCase())) ||
      d.disease_code.toLowerCase().includes(search.toLowerCase()) ||
      (d.patient_identifier && d.patient_identifier.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filterTabs = [
    { id: 'ALL', label: 'Toutes' },
    { id: 'draft', label: t('draft') },
    { id: 'submitted', label: t('submitted') },
    { id: 'under_review', label: t('under_review') },
    { id: 'approved', label: t('accepted') },
    { id: 'rejected', label: t('rejected_count') },
  ];

  return (
    <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl shadow-card overflow-hidden">
      {/* Search & Filter Toolbar */}
      <div className="p-4 border-b border-white/[0.06] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white/[0.01]">
        {/* Search input with sleek dark styling */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-2.5" />
          <input
            type="text"
            placeholder="Rechercher code, maladie, patient..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full ps-9 pe-3 py-1.5 text-xs bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] text-slate-100 placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2.5 rtl:right-auto rtl:left-2.5 top-2 text-[10px] text-slate-400 hover:text-slate-200"
            >
              Effacer
            </button>
          )}
        </div>

        {/* Status filters (Segmented Pill Bar) */}
        <div className="flex items-center space-x-1 rtl:space-x-reverse overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {filterTabs.map((tab) => {
            const count =
              tab.id === 'ALL'
                ? declarations.length
                : declarations.filter((d) => d.status === tab.id).length;

            const isActive = statusFilter === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all shrink-0 flex items-center space-x-1.5 rtl:space-x-reverse ${
                  isActive
                    ? 'bg-brand-500/15 border border-brand-500/30 text-brand-300 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive
                      ? 'bg-brand-500/30 text-brand-200'
                      : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="md:hidden divide-y divide-white/[0.06]">
        {filtered.length === 0 ? (
          <div className="px-4 py-10">
            <EmptyState
              icon={FileText}
              title="Aucune déclaration trouvée"
              description={
                search || statusFilter !== 'ALL'
                  ? 'Modifiez vos filtres ou termes de recherche pour afficher les résultats.'
                  : 'Aucune maladie à déclaration obligatoire enregistrée pour le moment.'
              }
            />
          </div>
        ) : (
          filtered.map((dec) => (
            <div key={dec.id} className="p-4 space-y-3 hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20 font-mono text-xs font-semibold text-brand-400">
                  {dec.declaration_code}
                </span>
                <Badge variant="status" value={dec.status} size="sm" dot />
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-100">
                  {dec.disease_name || dec.disease_code}
                </p>
                <span className="text-[11px] text-slate-400 font-mono">
                  {dec.disease_code}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-slate-300">
                  <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>{dec.patient_identifier || 'Anonyme'}</span>
                </div>
                <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                  <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>{new Date(dec.created_at).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Button
                  variant="secondary"
                  size="xs"
                  onClick={() => onViewDetails(dec)}
                  className="flex-1 justify-center"
                >
                  <Eye className="w-3.5 h-3.5 mr-1" />
                  <span>Détails</span>
                </Button>
                {dec.status === 'draft' && onSubmitDraft && (
                  <Button
                    variant="success"
                    size="xs"
                    onClick={() => onSubmitDraft(dec.id)}
                    className="flex-1 justify-center"
                  >
                    <Send className="w-3.5 h-3.5 mr-1" />
                    <span>Soumettre</span>
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Main Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-xs text-start">
          <thead className="bg-white/[0.02] text-slate-400 font-semibold uppercase tracking-wider text-[11px] border-b border-white/[0.06]">
            <tr>
              <th className="px-4 py-3 text-start">Code ID</th>
              <th className="px-4 py-3 text-start">{t('disease')}</th>
              <th className="px-4 py-3 text-start">{t('patient_id')}</th>
              <th className="px-4 py-3 text-start">{t('status')}</th>
              <th className="px-4 py-3 text-start">{t('date')}</th>
              <th className="px-4 py-3 text-end">{t('actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12">
                  <EmptyState
                    icon={FileText}
                    title="Aucune déclaration trouvée"
                    description={
                      search || statusFilter !== 'ALL'
                        ? 'Modifiez vos filtres ou termes de recherche pour afficher les résultats.'
                        : 'Aucune maladie à déclaration obligatoire enregistrée pour le moment.'
                    }
                  />
                </td>
              </tr>
            ) : (
              filtered.map((dec) => (
                <tr
                  key={dec.id}
                  className="hover:bg-white/[0.03] transition-colors group"
                >
                  {/* Code */}
                  <td className="px-4 py-3 font-mono font-semibold text-brand-400">
                    <span className="px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20">
                      {dec.declaration_code}
                    </span>
                  </td>

                  {/* Disease */}
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-100 block group-hover:text-brand-300 transition-colors">
                      {dec.disease_name || dec.disease_code}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {dec.disease_code}
                    </span>
                  </td>

                  {/* Patient Identifier */}
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-slate-300">
                      <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="font-medium">
                        {dec.patient_identifier || 'Anonyme'}
                      </span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="px-4 py-3">
                    <Badge variant="status" value={dec.status} size="sm" dot />
                  </td>

                  {/* Date */}
                  <td className="px-4 py-3 text-slate-400">
                    <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                      <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{new Date(dec.created_at).toLocaleDateString()}</span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 text-end">
                    <div className="flex items-center justify-end space-x-1.5 rtl:space-x-reverse">
                      <Button
                        variant="secondary"
                        size="xs"
                        onClick={() => onViewDetails(dec)}
                        title={t('view_details')}
                      >
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        <span>Détails</span>
                      </Button>

                      {dec.status === 'draft' && onSubmitDraft && (
                        <Button
                          variant="success"
                          size="xs"
                          onClick={() => onSubmitDraft(dec.id)}
                          title={t('submit_electronically')}
                        >
                          <Send className="w-3.5 h-3.5 mr-1" />
                          <span>Soumettre</span>
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
