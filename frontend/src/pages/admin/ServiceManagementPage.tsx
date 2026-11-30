import React, { useEffect, useState } from 'react';
import { authService } from '../../services/authService';
import { Service } from '../../types/user';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';
import { Building2, Plus, RotateCcw, AlertCircle } from 'lucide-react';

export const ServiceManagementPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [serviceName, setServiceName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const data = await authService.getServices();
      setServices(data);
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceName.trim()) return;

    setSaving(true);
    setError(null);
    try {
      await authService.createService(serviceName.trim());
      setServiceName('');
      setModalOpen(false);
      fetchServices();
    } catch (err: any) {
      setError(err?.data?.detail || err?.message || 'Erreur lors de la création');
    } finally {
      setSaving(false);
    }
  };

  const SkeletonRow = () => (
    <tr className="border-b border-white/5 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3 bg-white/8 rounded" style={{ width: `${50 + Math.random() * 40}%` }} />
        </td>
      ))}
    </tr>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/8">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100">
            Référentiel des Services Hospitaliers
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Gestion des services et départements émetteurs de déclarations obligatoires
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchServices} title="Rafraîchir">
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)} className="flex-1 sm:flex-none justify-center">
            <Plus className="w-4 h-4 mr-1.5" />
            Nouveau Service
          </Button>
        </div>
      </div>

      {/* Services List (Mobile Cards + Desktop Table) */}
      <div className="bg-[#161b27] border border-white/8 rounded-xl overflow-hidden">
        {/* Mobile Card List */}
        <div className="md:hidden divide-y divide-white/5">
          {loading ? (
            <div className="p-4 space-y-3 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2 py-2">
                  <div className="h-4 w-40 bg-white/10 rounded" />
                  <div className="h-3 w-24 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <div className="flex flex-col items-center space-y-2">
                <Building2 className="w-8 h-8 text-slate-600" />
                <p className="text-slate-500 text-xs">Aucun service enregistré</p>
              </div>
            </div>
          ) : (
            services.map((s) => (
              <div key={s.id} className="p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse min-w-0">
                    <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="font-semibold text-slate-100 text-sm truncate">{s.name}</span>
                  </div>
                  <span className="font-mono text-slate-500 shrink-0">#{s.id}</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                    Actif
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">
                    {new Date(s.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-white/3 border-b border-white/8">
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  ID
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Nom du Service Hospitalier
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Statut
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Date d'enregistrement
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <>
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                </>
              ) : services.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center space-y-2">
                      <Building2 className="w-8 h-8 text-slate-600" />
                      <p className="text-slate-500 text-xs">Aucun service enregistré</p>
                    </div>
                  </td>
                </tr>
              ) : (
                services.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-slate-500">#{s.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span className="font-semibold text-slate-100">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                        Actif
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 font-mono">
                      {new Date(s.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Service Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Ajouter un service hospitalier"
      >
        <form onSubmit={handleCreate} className="space-y-4 text-xs">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
              <span className="text-rose-300">{error}</span>
            </div>
          )}

          <Input
            label="Nom du service *"
            placeholder="ex: Maladies Infectieuses, Pneumologie..."
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            required
            autoFocus
          />

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 pt-4 border-t border-white/8">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalOpen(false)}
              disabled={saving}
            >
              Annuler
            </Button>
            <Button type="submit" variant="primary" isLoading={saving}>
              Enregistrer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
