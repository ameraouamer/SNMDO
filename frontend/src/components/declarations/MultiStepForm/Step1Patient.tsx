import React from 'react';
import { Input } from '../../common/Input';
import { useLanguage } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import { DeclarationCreateInput } from '../../../types/declaration';
import { User, Shield, Info } from 'lucide-react';

interface Step1Props {
  formData: DeclarationCreateInput;
  onChange: (data: Partial<DeclarationCreateInput>) => void;
}

export const Step1Patient: React.FC<Step1Props> = ({ formData, onChange }) => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const clinical = formData.clinical_data || {};

  const handleClinicalChange = (field: string, value: any) => {
    onChange({
      clinical_data: {
        ...clinical,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Informative Security Banner */}
      <div className="bg-brand-500/10 border border-brand-500/20 p-4 rounded-xl text-xs text-brand-300 flex items-start space-x-3 rtl:space-x-reverse">
        <Shield className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-100 block mb-0.5">
            Étape 1 : Identification du Patient et Rattachement Hospitalier
          </span>
          <p className="text-slate-300 leading-relaxed">
            Les données nominatives et le secret médical sont garantis par le chiffrement
            du réseau hospitalier SNMDO. Renseignez l'identifiant patient unique ou le numéro
            d'admission.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Service Déclarant (Readonly) */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Service Déclarant
          </label>
          <input
            type="text"
            disabled
            value={user?.service?.name || 'Service hospitalier'}
            className="w-full px-3.5 py-2.5 text-xs bg-white/[0.04] border border-white/[0.08] rounded-xl text-slate-400 cursor-not-allowed"
          />
        </div>

        {/* Patient Identifier */}
        <Input
          label={t('patient_id') + ' *'}
          placeholder="ex: PAT-2026-9912 ou N° Dossier"
          value={formData.patient_identifier || ''}
          onChange={(e) => onChange({ patient_identifier: e.target.value })}
          required
        />

        {/* Patient Age */}
        <Input
          type="number"
          min="0"
          max="130"
          step="1"
          label="Âge du patient (ans)"
          placeholder="Âge (nombre positif, ex: 28)"
          value={clinical.age ?? ''}
          onKeyDown={(e) => {
            // Prevent negative signs, decimals, exponent signs
            if (['-', '+', 'e', 'E', '.'].includes(e.key)) {
              e.preventDefault();
            }
          }}
          onChange={(e) => {
            const val = e.target.value;
            if (val === '') {
              handleClinicalChange('age', '');
              return;
            }
            const num = parseInt(val, 10);
            if (!isNaN(num) && num >= 0) {
              handleClinicalChange('age', Math.min(130, num));
            }
          }}
          helperText="Entrez un nombre entier positif (ex: 28). 0 pour les nourrissons de moins d’un an."
        />

        {/* Gender Choice Segmented Buttons */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Genre du Patient
          </label>
          <div className="grid grid-cols-2 gap-3 h-10">
            <button
              type="button"
              onClick={() => handleClinicalChange('gender', 'M')}
              className={`flex items-center justify-center space-x-2 rtl:space-x-reverse rounded-xl border text-xs font-medium transition-all ${
                clinical.gender === 'M'
                  ? 'bg-brand-500/15 border-brand-500/50 text-brand-200 ring-1 ring-brand-500/40'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <span>Masculin (M)</span>
            </button>
            <button
              type="button"
              onClick={() => handleClinicalChange('gender', 'F')}
              className={`flex items-center justify-center space-x-2 rtl:space-x-reverse rounded-xl border text-xs font-medium transition-all ${
                clinical.gender === 'F'
                  ? 'bg-brand-500/15 border-brand-500/50 text-brand-200 ring-1 ring-brand-500/40'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <span>Féminin (F)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
