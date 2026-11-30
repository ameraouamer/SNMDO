import React from 'react';
import { Modal } from './Modal';
import { useAuth } from '../../context/AuthContext';
import { Badge } from './Badge';
import {
  User as UserIcon,
  Building2,
  ShieldCheck,
  Calendar,
  Mail,
  Lock,
  CheckCircle2,
  Shield,
} from 'lucide-react';
import { Button } from './Button';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  if (!user) return null;

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'service':
        return {
          title: 'Médecin Praticien Déclarant',
          desc: 'Habilité à initier, renseigner et soumettre des déclarations électroniques de Maladies à Déclaration Obligatoire (MDO) pour le compte de son service hospitalier.',
          permissions: [
            'Création et soumission des dossiers MDO',
            'Enregistrement de brouillons et suivi des états',
            'Consultation des avis et instructions du Bureau d’Hygiène',
          ],
        };
      case 'hygienist':
        return {
          title: 'Médecin Épidémiologiste / Bureau d’Hygiène',
          desc: 'Habilité à instruire la file de triage, valider les résultats de laboratoire, confirmer ou rejeter les cas et éditer le bulletin épidémiologique périodique.',
          permissions: [
            'Validation biologique et épidémiologique des cas',
            'Attribution des statuts (Confirmé, En examen, Rejeté)',
            'Génération et impression des bulletins officiels',
          ],
        };
      case 'director':
        return {
          title: 'Direction Médicale & Veille Épidémiologique',
          desc: 'Accès stratégique aux tableaux de bord d’incidence, répartition nosologique et indicateurs de surveillance hospitalière.',
          permissions: [
            'Supervision globale de l’établissement',
            'Indicateurs statistiques et répartition mensuelle',
            'Suivi de la couverture déclarative des services',
          ],
        };
      case 'admin':
        return {
          title: 'Administrateur Système & Sécurité',
          desc: 'Gestion des comptes utilisateurs, affectation des rôles et services, surveillance de l’infrastructure et du chiffrement.',
          permissions: [
            'Gestion des comptes et attribution des habilitations',
            'Création et référencement des services hospitaliers',
            'Supervision de l’infrastructure et des flux de données',
          ],
        };
      default:
        return {
          title: 'Utilisateur Réseau',
          desc: 'Accès standard au portail SNMDO.',
          permissions: ['Accès en consultation'],
        };
    }
  };

  const roleInfo = getRoleDescription(user.role);

  const getInitials = (name?: string): string => {
    if (!name) return '?';
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Profil Utilisateur & Habilitations"
      maxWidth="lg"
    >
      <div className="space-y-5 text-xs text-slate-300">
        {/* User Identity Card */}
        <div className="bg-[#121622] border border-white/[0.08] rounded-2xl p-5 flex items-center space-x-4 rtl:space-x-reverse shadow-inner">
          <div className="w-14 h-14 rounded-2xl bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-lg font-bold text-brand-300 shadow-glow-brand shrink-0">
            {getInitials(user.full_name)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
              <h3 className="text-base font-bold text-slate-100 truncate">
                {user.full_name}
              </h3>
              <Badge variant="role" value={user.role as any} size="sm" />
            </div>
            <p className="text-xs text-slate-400 flex items-center space-x-1.5 rtl:space-x-reverse truncate">
              <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{user.email}</span>
            </p>
          </div>
        </div>

        {/* Assigned Department */}
        <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-4 space-y-2">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-slate-200 font-semibold">
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span>Service Hospitalier de Rattachement</span>
          </div>
          <p className="text-slate-300 text-xs ps-6 rtl:ps-0 rtl:pe-6">
            {user.service?.name ? (
              <span className="font-medium text-slate-100">{user.service.name}</span>
            ) : (
              <span className="text-slate-400">Direction générale / Bureau d'Hygiène central</span>
            )}
          </p>
        </div>

        {/* Permissions & Scope */}
        <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-4 space-y-3">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-slate-200 font-semibold">
            <ShieldCheck className="w-4 h-4 text-brand-400" />
            <span>Habilitations & Rôle : {roleInfo.title}</span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed ps-6 rtl:ps-0 rtl:pe-6">
            {roleInfo.desc}
          </p>
          <div className="ps-6 rtl:ps-0 rtl:pe-6 space-y-1.5 pt-1">
            {roleInfo.permissions.map((perm, i) => (
              <div
                key={i}
                className="flex items-center space-x-2 rtl:space-x-reverse text-slate-300 text-[11px]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{perm}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security & Cryptographic Session */}
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-3.5 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Session sécurisée JWT (Chiffrement conforme Secret Médical)</span>
          </div>
          <span className="text-emerald-400 font-medium">Actif</span>
        </div>

        {/* Close action */}
        <div className="flex justify-end pt-2">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Fermer
          </Button>
        </div>
      </div>
    </Modal>
  );
};
