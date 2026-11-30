import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import { Button } from '../../common/Button';
import { DeclarationCreateInput } from '../../../types/declaration';
import { CheckCircle2, Save, Send, User, Activity, MapPin } from 'lucide-react';

interface Step4Props {
  formData: DeclarationCreateInput;
  onSaveDraft: () => void;
  onSubmitElectronic: () => void;
  loading: boolean;
}

export const Step4Review: React.FC<Step4Props> = ({
  formData,
  onSaveDraft,
  onSubmitElectronic,
  loading,
}) => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const clinical = formData.clinical_data || {};
  const epi = formData.epidemiological_data || {};

  return (
    <div className="space-y-6">
      {/* Verification notice */}
      <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-xs text-emerald-300 flex items-start space-x-3 rtl:space-x-reverse">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-100 block mb-0.5">
            Étape 4 : Synthèse et Validation Finale
          </span>
          <p className="text-slate-300 leading-relaxed">
            Relisez scrupuleusement les informations avant transmission. Vous pouvez sauvegarder
            en brouillon ou soumettre directement au Bureau d'Hygiène Hospitalière pour instruction.
          </p>
        </div>
      </div>

      <div className="bg-[#121622] border border-white/[0.08] rounded-xl p-5 space-y-5 text-xs">
        {/* Patient & Service summary */}
        <div className="border-b border-white/[0.06] pb-4">
          <h4 className="font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5 rtl:space-x-reverse">
            <User className="w-3.5 h-3.5 text-brand-400" />
            <span>1. Patient & Service Déclarant</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Service</span>
              <span className="font-semibold text-slate-200">{user?.service?.name || 'N/A'}</span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">ID Patient</span>
              <span className="font-semibold text-slate-200 font-mono">
                {formData.patient_identifier || 'Non renseigné'}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Âge / Genre</span>
              <span className="font-semibold text-slate-200">
                {clinical.age ? `${clinical.age} ans` : '-'} / {clinical.gender || '-'}
              </span>
            </div>
          </div>
        </div>

        {/* Clinical summary */}
        <div className="border-b border-white/[0.06] pb-4">
          <h4 className="font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5 rtl:space-x-reverse">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>2. Données Cliniques & MDO</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Maladie MDO</span>
              <span className="font-bold text-brand-300">
                {formData.disease_name || formData.disease_code}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Début symptômes</span>
              <span className="font-semibold text-slate-200">{clinical.onset_date || 'N/A'}</span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Prise en charge</span>
              <span className="font-semibold text-slate-200">
                {clinical.hospitalized ? 'Hospitalisé' : 'Ambulatoire'}
              </span>
            </div>
          </div>
          {clinical.symptoms && clinical.symptoms.length > 0 && (
            <div className="mt-3">
              <span className="text-slate-400 block mb-1 text-[11px]">Signes cliniques:</span>
              <div className="flex flex-wrap gap-1.5">
                {clinical.symptoms.map((s: string) => (
                  <span
                    key={s}
                    className="bg-brand-500/10 border border-brand-500/20 text-brand-300 px-2 py-0.5 rounded text-[11px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
          {clinical.clinical_notes && (
            <div className="mt-3 bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-400 block mb-1 text-[11px] font-medium">Description clinique libre :</span>
              <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                {clinical.clinical_notes}
              </p>
            </div>
          )}
        </div>

        {/* Epidemiological summary */}
        <div>
          <h4 className="font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5 rtl:space-x-reverse">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>3. Épidémiologie & Localisation</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Wilaya / Commune</span>
              <span className="font-semibold text-slate-200">
                {epi.wilaya || '-'} {epi.commune ? `(${epi.commune})` : ''}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Contact cas</span>
              <span className="font-semibold text-slate-200 capitalize">
                {epi.contact_with_case === 'yes' ? 'Oui' : epi.contact_with_case === 'no' ? 'Non' : 'Inconnu'}
              </span>
            </div>
            <div className="bg-white/[0.02] p-2.5 rounded-lg border border-white/[0.04]">
              <span className="text-slate-500 text-[10px] uppercase block">Statut vaccinal</span>
              <span className="font-semibold text-slate-200 capitalize">
                {epi.vaccinated === 'yes' ? 'Vacciné(e)' : epi.vaccinated === 'no' ? 'Non vacciné' : 'Inconnu'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onSaveDraft}
          isLoading={loading}
          className="w-full sm:w-auto"
        >
          <Save className="w-4 h-4 mr-2" />
          <span>{t('save_draft')}</span>
        </Button>

        <Button
          type="button"
          variant="primary"
          onClick={onSubmitElectronic}
          isLoading={loading}
          className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white shadow-glow-brand"
        >
          <Send className="w-4 h-4 mr-2" />
          <span>{t('submit_electronically')}</span>
        </Button>
      </div>
    </div>
  );
};
