import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { NOTIFIABLE_DISEASES } from '../../utils/constants';
import { declarationService } from '../../services/declarationService';
import { authService } from '../../services/authService';
import { Declaration } from '../../types/declaration';
import { User, Service } from '../../types/user';
import {
  Search,
  User as UserIcon,
  FileText,
  Building2,
  Activity,
  ArrowRight,
  Shield,
  Filter,
} from 'lucide-react';
import { Badge } from './Badge';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
}

interface SearchResult {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  // Load strictly scoped data according to user role
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);

      const loadScopedData = async () => {
        setLoading(true);
        try {
          const role = user?.role;

          if (role === 'service') {
            // Service doctor: only declarations from their own service
            const allDecs = await declarationService.list().catch(() => []);
            const userSvcId = user?.service_id ?? user?.service?.id;
            const userSvcName = user?.service?.name;
            const scopedDecs = allDecs.filter(
              (d) =>
                (userSvcId && d.service_id === userSvcId) ||
                (userSvcName && d.service?.name === userSvcName)
            );
            setDeclarations(scopedDecs);
            setServices([]);
            setUsers([]);
          } else if (role === 'hygienist') {
            // Hygienist: triage declarations and hospital services
            const [decs, svcs] = await Promise.all([
              declarationService.list().catch(() => []),
              authService.getServices().catch(() => []),
            ]);
            setDeclarations(decs);
            setServices(svcs);
            setUsers([]);
          } else if (role === 'director') {
            // Director: declarations (validated/epidemiological) and services
            const [decs, svcs] = await Promise.all([
              declarationService.list().catch(() => []),
              authService.getServices().catch(() => []),
            ]);
            setDeclarations(decs);
            setServices(svcs);
            setUsers([]);
          } else if (role === 'admin') {
            // Admin: accounts and services management (no confidential patient clinical files)
            const [usersData, svcs] = await Promise.all([
              authService.getUsers().catch(() => []),
              authService.getServices().catch(() => []),
            ]);
            setUsers(usersData);
            setServices(svcs);
            setDeclarations([]);
          }
        } catch {
          // silently handle
        } finally {
          setLoading(false);
        }
      };

      loadScopedData();
    }
  }, [isOpen, user]);

  const results: SearchResult[] = [];
  const q = query.trim().toLowerCase();
  const role = user?.role;

  // 1. Role = 'admin': Search users & accounts
  if (role === 'admin') {
    users.forEach((u) => {
      const fullName = u.full_name || '';
      const email = u.email || '';
      const serviceName = u.service?.name || '';
      if (
        !q ||
        fullName.toLowerCase().includes(q) ||
        email.toLowerCase().includes(q) ||
        serviceName.toLowerCase().includes(q)
      ) {
        results.push({
          id: `user-${u.id}`,
          category: 'Comptes Utilisateurs & Praticiens',
          title: fullName || 'Utilisateur sans nom',
          subtitle: `${email} • ${serviceName || 'Sans affectation'}`,
          badge: u.role,
          icon: <UserIcon className="w-4 h-4 text-violet-400" />,
          action: () => {
            onNavigate('admin-users');
          },
        });
      }
    });

    services.forEach((s) => {
      if (!q || s.name.toLowerCase().includes(q)) {
        results.push({
          id: `service-${s.id}`,
          category: 'Services Hospitaliers',
          title: s.name,
          subtitle: 'Département hospitalier configuré',
          icon: <Building2 className="w-4 h-4 text-emerald-400" />,
          action: () => {
            onNavigate('admin-services');
          },
        });
      }
    });
  }

  // 2. Role = 'service': Search only their service's dossiers & notifiable diseases catalog
  if (role === 'service') {
    declarations.forEach((dec) => {
      const decCode = dec.declaration_code || '';
      const patientId = dec.patient_identifier || '';
      const diseaseName = dec.disease_name || dec.disease_code || '';

      if (
        !q ||
        decCode.toLowerCase().includes(q) ||
        patientId.toLowerCase().includes(q) ||
        diseaseName.toLowerCase().includes(q)
      ) {
        results.push({
          id: `dec-${dec.id}`,
          category: 'Dossiers Patients du Service',
          title: `${patientId ? `Patient [${patientId}]` : 'Patient'} — ${diseaseName}`,
          subtitle: `N° ${decCode} • Déclaré le ${new Date(dec.created_at).toLocaleDateString()}`,
          badge: dec.status,
          icon: <FileText className="w-4 h-4 text-blue-400" />,
          action: () => {
            onNavigate('service-dashboard');
          },
        });
      }
    });

    NOTIFIABLE_DISEASES.forEach((dis) => {
      if (
        !q ||
        dis.name_fr.toLowerCase().includes(q) ||
        dis.name_ar.includes(q) ||
        dis.code.toLowerCase().includes(q)
      ) {
        results.push({
          id: `disease-${dis.code}`,
          category: 'Nomenclature des Pathologies MDO',
          title: `${dis.name_fr} (${dis.code})`,
          subtitle: `${dis.name_ar} • Déclarer un nouveau cas`,
          icon: <Activity className="w-4 h-4 text-rose-400" />,
          action: () => {
            onNavigate('service-new');
          },
        });
      }
    });
  }

  // 3. Role = 'hygienist': Search hospital triage queue, reporting services & diseases
  if (role === 'hygienist') {
    declarations.forEach((dec) => {
      const decCode = dec.declaration_code || '';
      const patientId = dec.patient_identifier || '';
      const diseaseName = dec.disease_name || dec.disease_code || '';
      const serviceName = dec.service?.name || '';

      if (
        !q ||
        decCode.toLowerCase().includes(q) ||
        patientId.toLowerCase().includes(q) ||
        diseaseName.toLowerCase().includes(q) ||
        serviceName.toLowerCase().includes(q)
      ) {
        results.push({
          id: `dec-${dec.id}`,
          category: 'Dossiers MDO à Instruire',
          title: `${patientId ? `Patient [${patientId}]` : 'Patient'} — ${diseaseName}`,
          subtitle: `${serviceName ? `Origine: ${serviceName} • ` : ''}N° ${decCode}`,
          badge: dec.status,
          icon: <FileText className="w-4 h-4 text-emerald-400" />,
          action: () => {
            onNavigate('hygienist-dashboard');
          },
        });
      }
    });

    services.forEach((s) => {
      if (!q || s.name.toLowerCase().includes(q)) {
        results.push({
          id: `service-${s.id}`,
          category: 'Services Déclarants',
          title: s.name,
          subtitle: 'Service hospitalier source de signalement',
          icon: <Building2 className="w-4 h-4 text-cyan-400" />,
          action: () => {
            onNavigate('hygienist-dashboard');
          },
        });
      }
    });

    NOTIFIABLE_DISEASES.forEach((dis) => {
      if (
        !q ||
        dis.name_fr.toLowerCase().includes(q) ||
        dis.name_ar.includes(q) ||
        dis.code.toLowerCase().includes(q)
      ) {
        results.push({
          id: `disease-${dis.code}`,
          category: 'Pathologies Surveillées',
          title: `${dis.name_fr} (${dis.code})`,
          subtitle: `${dis.name_ar} • Surveillance épidémiologique active`,
          icon: <Activity className="w-4 h-4 text-amber-400" />,
          action: () => {
            onNavigate('hygienist-dashboard');
          },
        });
      }
    });
  }

  // 4. Role = 'director': Search validated declarations, services & diseases
  if (role === 'director') {
    declarations.forEach((dec) => {
      const decCode = dec.declaration_code || '';
      const diseaseName = dec.disease_name || dec.disease_code || '';
      const serviceName = dec.service?.name || '';

      if (
        !q ||
        decCode.toLowerCase().includes(q) ||
        diseaseName.toLowerCase().includes(q) ||
        serviceName.toLowerCase().includes(q)
      ) {
        results.push({
          id: `dec-${dec.id}`,
          category: 'Dossiers Épidémiologiques Hospitaliers',
          title: `${diseaseName} — Dossier N° ${decCode}`,
          subtitle: `${serviceName ? `Service : ${serviceName} • ` : ''}Statut : ${dec.status}`,
          badge: dec.status,
          icon: <FileText className="w-4 h-4 text-indigo-400" />,
          action: () => {
            onNavigate('director-dashboard');
          },
        });
      }
    });

    services.forEach((s) => {
      if (!q || s.name.toLowerCase().includes(q)) {
        results.push({
          id: `service-${s.id}`,
          category: 'Pôles & Services d’Hospitalisation',
          title: s.name,
          subtitle: 'Activité de surveillance et déclarations MDO',
          icon: <Building2 className="w-4 h-4 text-indigo-400" />,
          action: () => {
            onNavigate('director-dashboard');
          },
        });
      }
    });

    NOTIFIABLE_DISEASES.forEach((dis) => {
      if (
        !q ||
        dis.name_fr.toLowerCase().includes(q) ||
        dis.name_ar.includes(q) ||
        dis.code.toLowerCase().includes(q)
      ) {
        results.push({
          id: `disease-${dis.code}`,
          category: 'Pathologies MDO',
          title: `${dis.name_fr} (${dis.code})`,
          subtitle: `${dis.name_ar} • Indicateur épidémiologique hospitalier`,
          icon: <Activity className="w-4 h-4 text-rose-400" />,
          action: () => {
            onNavigate('director-dashboard');
          },
        });
      }
    });
  }

  const getPlaceholder = () => {
    switch (role) {
      case 'service':
        return 'Rechercher un dossier du service, patient, maladie MDO...';
      case 'hygienist':
        return 'Rechercher un dossier en triage, service déclarant, pathologie...';
      case 'director':
        return 'Rechercher un dossier épidémiologique, pathologie, service...';
      case 'admin':
        return 'Rechercher un utilisateur, praticien ou service hospitalier...';
      default:
        return 'Rechercher...';
    }
  };

  const getScopeBadge = () => {
    switch (role) {
      case 'service':
        return `Périmètre : Service ${user?.service?.name || 'Médical'}`;
      case 'hygienist':
        return 'Périmètre : Cellule d’Hygiène & Triage';
      case 'director':
        return 'Périmètre : Direction & Veille Épidémiologique';
      case 'admin':
        return 'Périmètre : Administration des Comptes & Services';
      default:
        return 'Périmètre sécurisé';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev === 0 ? results.length - 1 : prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        results[selectedIndex].action();
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Search dialog */}
      <div className="relative w-full max-w-xl bg-[#161b27] border border-white/[0.12] rounded-2xl shadow-modal overflow-hidden z-10 animate-modal-enter">
        {/* Search Input bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/[0.08] gap-3 bg-white/[0.01]">
          <Search className="w-5 h-5 text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder={getPlaceholder()}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-white/[0.06] border border-white/[0.08] rounded">
            ESC
          </kbd>
        </div>

        {/* Scope notification indicator */}
        <div className="px-4 py-1.5 bg-white/[0.02] border-b border-white/[0.04] flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <Shield className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-medium text-slate-300">{getScopeBadge()}</span>
          </div>
          <span>{results.length} résultat(s)</span>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Chargement des éléments autorisés...
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Aucun résultat correspondant dans votre périmètre d’habilitation.
            </div>
          ) : (
            results.slice(0, 30).map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-start transition-all ${
                    isSelected
                      ? 'bg-blue-600/15 border border-blue-500/30 text-white'
                      : 'text-slate-300 hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse min-w-0">
                    <span className="p-2 rounded-lg bg-white/[0.05] shrink-0">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <span className="text-xs font-semibold text-slate-100 truncate">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          • {item.category}
                        </span>
                      </div>
                      {item.subtitle && (
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 rtl:space-x-reverse shrink-0 ml-2">
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/[0.06] border border-white/[0.1] text-slate-300">
                        {item.badge}
                      </span>
                    )}
                    {isSelected && (
                      <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-white/[0.02] border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
          <span>Sélection restreinte à votre rôle</span>
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <span>↑↓ Déplacer</span>
            <span>↵ Ouvrir</span>
          </div>
        </div>
      </div>
    </div>
  );
};
