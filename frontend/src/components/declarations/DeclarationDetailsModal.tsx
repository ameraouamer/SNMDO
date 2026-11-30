import React from 'react';
import { Modal } from '../common/Modal';
import { Declaration } from '../../types/declaration';
import { Calendar, User, Clock, ShieldAlert, Activity, MapPin, CheckCircle2, Hospital } from 'lucide-react';
import { Badge } from '../common/Badge';

interface DetailsProps {
  declaration: Declaration | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DeclarationDetailsModal: React.FC<DetailsProps> = ({
  declaration,
  isOpen,
  onClose,
}) => {
  if (!declaration) return null;

  const clinical = declaration.clinical_data || {};
  const epi = declaration.epidemiological_data || {};

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Dossier MDO — ${declaration.declaration_code}`}
      maxWidth="2xl"
    >
      <div className="space-y-5 text-xs text-slate-300">
        {/* Header summary card with dark surface & glow */}
        <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-inner">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Maladie Déclarée
              </span>
              <h3 className="text-base font-bold text-slate-100">
                {declaration.disease_name || declaration.disease_code}
              </h3>
              <span className="text-[11px] font-mono text-brand-400">
                Code MDO: {declaration.disease_code}
              </span>
            </div>
          </div>

          <div className="text-end rtl:text-start flex flex-col items-end rtl:items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
              Statut du dossier
            </span>
            <Badge variant="status" value={declaration.status} size="md" dot pulse />
          </div>
        </div>

        {/* Reviewer Notes banner (from Hygiene Bureau) */}
        {declaration.review_notes && (
          <div className="bg-amber-500/10 border border-amber-500/25 p-4 rounded-xl text-amber-200">
            <div className="flex items-center space-x-2 rtl:space-x-reverse font-bold mb-1.5 text-amber-300">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Avis & Décision du Bureau d'Hygiène Hospitalière :</span>
            </div>
            <p className="italic text-xs leading-relaxed text-amber-100/90">
              « {declaration.review_notes} »
            </p>
            {declaration.reviewed_at && (
              <span className="text-[10px] text-amber-400/80 mt-2 block">
                Instruction validée le {new Date(declaration.reviewed_at).toLocaleString()}
              </span>
            )}
          </div>
        )}

        {/* Clinical section */}
        <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-4 space-y-3">
          <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] flex items-center space-x-2 rtl:space-x-reverse">
            <User className="w-4 h-4 text-brand-400" />
            <span>Données Cliniques & Patient</span>
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">ID Patient</span>
              <span className="font-semibold text-slate-200 font-mono">
                {declaration.patient_identifier || '-'}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Âge / Genre</span>
              <span className="font-semibold text-slate-200">
                {clinical.age ? `${clinical.age} ans` : '-'} / {clinical.gender || '-'}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Début symptômes</span>
              <span className="font-semibold text-slate-200">
                {clinical.onset_date || '-'}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Hospitalisé</span>
              <span className="font-semibold text-slate-200 flex items-center space-x-1 rtl:space-x-reverse">
                <Hospital className="w-3.5 h-3.5 text-slate-400" />
                <span>{clinical.hospitalized ? 'Oui' : 'Non (Ambulatoire)'}</span>
              </span>
            </div>
          </div>

          {clinical.symptoms && clinical.symptoms.length > 0 && (
            <div className="pt-2">
              <span className="text-slate-400 text-[11px] block mb-1.5 font-medium">
                Signes cliniques identifiés :
              </span>
              <div className="flex flex-wrap gap-1.5">
                {clinical.symptoms.map((s: string) => (
                  <span
                    key={s}
                    className="bg-brand-500/10 text-brand-300 border border-brand-500/20 px-2 py-0.5 rounded text-[11px] font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {clinical.clinical_notes && (
            <div className="pt-2">
              <span className="text-slate-400 text-[11px] block mb-1 font-medium">
                Description clinique libre :
              </span>
              <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04] text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                {clinical.clinical_notes}
              </div>
            </div>
          )}
        </div>

        {/* Epidemiological section */}
        <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-4 space-y-3">
          <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] flex items-center space-x-2 rtl:space-x-reverse">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Investigation Épidémiologique</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1">
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Wilaya / Commune</span>
              <span className="font-semibold text-slate-200">
                {epi.wilaya || '-'} {epi.commune ? `(${epi.commune})` : ''}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Contact avec un cas</span>
              <span className="font-semibold text-slate-200 capitalize">
                {epi.contact_with_case === 'yes'
                  ? 'Oui (Cas confirmé)'
                  : epi.contact_with_case === 'no'
                  ? 'Non'
                  : 'Inconnu'}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Statut vaccinal</span>
              <span className="font-semibold text-slate-200 capitalize">
                {epi.vaccinated === 'yes'
                  ? 'Vacciné(e)'
                  : epi.vaccinated === 'no'
                  ? 'Non vacciné(e)'
                  : 'Inconnu'}
              </span>
            </div>
          </div>
          {epi.travel_history && (
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">
                Séjour ou déplacement récent
              </span>
              <span className="font-medium text-slate-200">{epi.travel_history}</span>
            </div>
          )}
        </div>

        {/* Audit History Timeline */}
        {declaration.history && declaration.history.length > 0 && (
          <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-4 space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] flex items-center space-x-2 rtl:space-x-reverse mb-3">
              <Clock className="w-4 h-4 text-violet-400" />
              <span>Traçabilité & Historique d'Audit</span>
            </h4>
            <div className="space-y-3 border-s-2 border-white/[0.08] ps-4 ms-2">
              {declaration.history.map((hist) => (
                <div key={hist.id} className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-brand-500 border-2 border-[#161b27]" />
                  <div className="text-[11px] font-semibold text-slate-200 flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="uppercase text-brand-300 font-mono">
                      {hist.to_status}
                    </span>
                    <span className="text-[10px] text-slate-500 font-normal">
                      {new Date(hist.created_at).toLocaleString()}
                    </span>
                  </div>
                  {hist.notes && (
                    <p className="text-[11px] text-slate-400 italic mt-0.5">
                      {hist.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
