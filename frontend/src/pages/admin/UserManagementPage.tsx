import React, { useEffect, useState } from 'react';
import { authService } from '../../services/authService';
import { User, Service } from '../../types/user';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';
import { UserPlus, RotateCcw, Users, AlertCircle } from 'lucide-react';

export const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // New user form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('service');
  const [serviceId, setServiceId] = useState<number | ''>('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersData, servicesData] = await Promise.all([
        authService.getUsers(),
        authService.getServices(),
      ]);
      setUsers(usersData);
      setServices(servicesData);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      await authService.createUser({
        full_name: fullName.trim(),
        email: email.trim(),
        password: password.trim(),
        role,
        service_id: role === 'service' && serviceId ? Number(serviceId) : null,
      });
      setModalOpen(false);
      setFullName('');
      setEmail('');
      setPassword('');
      setServiceId('');
      fetchData();
    } catch (err: any) {
      setError(err?.data?.detail || err?.message || 'Erreur lors de la création');
    } finally {
      setSaving(false);
    }
  };

  const roleBadgeClass = (r: string) => {
    switch (r) {
      case 'admin':
        return 'bg-violet-500/15 text-violet-300 border border-violet-500/25';
      case 'director':
        return 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25';
      case 'hygienist':
        return 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25';
      default:
        return 'bg-blue-500/15 text-blue-300 border border-blue-500/25';
    }
  };

  const SkeletonRow = () => (
    <tr className="border-b border-white/5 animate-pulse">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-3 bg-white/8 rounded" style={{ width: `${60 + Math.random() * 30}%` }} />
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
            Gestion des Utilisateurs & Rôles
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Création de comptes, affectation des services et attribution des habilitations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchData} title="Rafraîchir">
            <RotateCcw className="w-3.5 h-3.5" />
          </Button>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)} className="flex-1 sm:flex-none justify-center">
            <UserPlus className="w-4 h-4 mr-1.5" />
            Nouvel Utilisateur
          </Button>
        </div>
      </div>

      {/* Users List (Mobile Cards + Desktop Table) */}
      <div className="bg-[#161b27] border border-white/8 rounded-xl overflow-hidden">
        {/* Mobile Card List */}
        <div className="md:hidden divide-y divide-white/5">
          {loading ? (
            <div className="p-4 space-y-3 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2 py-2">
                  <div className="h-4 w-32 bg-white/10 rounded" />
                  <div className="h-3 w-48 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          ) : users.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <div className="flex flex-col items-center space-y-2">
                <Users className="w-8 h-8 text-slate-600" />
                <p className="text-slate-500 text-xs">Aucun utilisateur trouvé</p>
              </div>
            </div>
          ) : (
            users.map((u) => (
              <div key={u.id} className="p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-100 text-sm truncate">
                    {u.full_name}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 ${roleBadgeClass(u.role)}`}
                  >
                    {u.role}
                  </span>
                </div>
                <p className="text-slate-400 truncate">{u.email}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                  <span className="text-slate-400">
                    {u.service?.name || 'Aucun service'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2 py-0.5 rounded text-[10px] font-semibold">
                      Actif
                    </span>
                    <span className="text-slate-500 font-mono">
                      {new Date(u.created_at).toLocaleDateString()}
                    </span>
                  </div>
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
                  Nom complet
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Adresse e-mail
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Rôle
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Service affecté
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Statut
                </th>
                <th className="px-4 py-3 text-start text-slate-400 uppercase text-[11px] tracking-wider font-semibold">
                  Date de création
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
                  <SkeletonRow />
                </>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center space-y-2">
                      <Users className="w-8 h-8 text-slate-600" />
                      <p className="text-slate-500 text-xs">Aucun utilisateur trouvé</p>
                    </div>
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors last:border-0"
                  >
                    <td className="px-4 py-3 font-semibold text-slate-100">
                      {u.full_name}
                    </td>
                    <td className="px-4 py-3 text-slate-400">{u.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${roleBadgeClass(u.role)}`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {u.service?.name || <span className="text-slate-600">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2 py-0.5 rounded text-[10px] font-semibold">
                        Actif
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 font-mono">
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create User Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Créer un nouvel utilisateur"
      >
        <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
              <span className="text-rose-300">{error}</span>
            </div>
          )}

          <Input
            label="Nom complet *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Dr. Prénom Nom"
            required
          />

          <Input
            type="email"
            label="Adresse e-mail *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="utilisateur@snmdo.dz"
            required
          />

          <Input
            type="password"
            label="Mot de passe provisoire *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Rôle attribué *
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs bg-[#1a2035] border border-white/15 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="service">Service déclarant (Médecin de service)</option>
              <option value="hygienist">Bureau d'Hygiène (Médecin Épidémiologiste)</option>
              <option value="director">Directeur d'établissement / DSP</option>
              <option value="admin">Administrateur Système</option>
            </select>
          </div>

          {role === 'service' && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Département / Service de rattachement
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value ? Number(e.target.value) : '')}
                className="w-full px-3.5 py-2.5 text-xs bg-[#1a2035] border border-white/15 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              >
                <option value="">Sélectionnez un service...</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}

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
              Créer le compte
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
