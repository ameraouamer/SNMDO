import React from 'react';
import { NOTIFIABLE_DISEASES } from '../../../utils/constants';
import { useLanguage } from '../../../context/LanguageContext';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { DeclarationCreateInput } from '../../../types/declaration';
import { Activity, Stethoscope } from 'lucide-react';

interface Step2Props {
  formData: DeclarationCreateInput;
  onChange: (data: Partial<DeclarationCreateInput>) => void;
}

export const Step2Clinical: React.FC<Step2Props> = ({ formData, onChange }) => {
  const { language, t } = useLanguage();
  const clinical = formData.clinical_data || {};

  const handleClinicalChange = (field: string, value: any) => {
    onChange({
      clinical_data: {
        ...clinical,
        [field]: value,
      },
    });
  };

  const handleDiseaseSelect = (code: string) => {
    const selected = NOTIFIABLE_DISEASES.find((d) => d.code === code);
    onChange({
      disease_code: code,
      disease_name: selected
        ? language === 'ar'
          ? selected.name_ar
          : language === 'en'
          ? selected.name_en
          : selected.name_fr
        : code,
    });
  };

  const commonSymptoms = [
    { id: 'fever', label_fr: 'Fièvre ≥ 38.5°C', label_ar: 'حمى ≥ ٣٨.٥°', label_en: 'Fever ≥ 38.5°C' },
    { id: 'rash', label_fr: 'Éruption cutanée (Rash)', label_ar: 'طفح جلدي', label_en: 'Skin Rash' },
    { id: 'cough', label_fr: 'Toux persistante', label_ar: 'سعال مستمر', label_en: 'Persistent Cough' },
    { id: 'diarrhea', label_fr: 'Diarrhée aqueuse', label_ar: 'إسهال حاد', label_en: 'Watery Diarrhea' },
    { id: 'meningeal', label_fr: 'Raideur méningée / Céphalées', label_ar: 'صلابة نقرة / صداع', label_en: 'Meningeal signs' },
    { id: 'jaundice', label_fr: 'Ictère (Jaunisse)', label_ar: 'يرقان (اصفرار)', label_en: 'Jaundice' },
  ];

  const currentSymptoms = clinical.symptoms || [];

  const toggleSymptom = (id: string) => {
    const nextSymptoms = currentSymptoms.includes(id)
      ? currentSymptoms.filter((s) => s !== id)
      : [...currentSymptoms, id];
    handleClinicalChange('symptoms', nextSymptoms);
  };

  const diseaseOptions = [
    { value: '', label: 'Sélectionnez la pathologie à déclaration obligatoire...' },
    ...NOTIFIABLE_DISEASES.map((d) => ({
      value: d.code,
      label: `${
        language === 'ar' ? d.name_ar : language === 'en' ? d.name_en : d.name_fr
      } (${d.code})`,
    })),
  ];

  return (
    <div className="space-y-6">
      <div className="bg-brand-500/10 border border-brand-500/20 p-4 rounded-xl text-xs text-brand-300 flex items-start space-x-3 rtl:space-x-reverse">
        <Stethoscope className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-100 block mb-0.5">
            Étape 2 : Tableau Clinique et Pathologie Notifiée
          </span>
          <p className="text-slate-300 leading-relaxed">
            Sélectionnez la maladie MDO correspondante et précisez les manifestations
            cliniques ainsi que la date précise d'apparition des premiers symptômes.
          </p>
        </div>
      </div>

      {/* Disease Selection with custom styled Select */}
      <Select
        label={t('disease') + ' *'}
        value={formData.disease_code}
        onChange={(e) => handleDiseaseSelect(e.target.value)}
        options={diseaseOptions}
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input
          type="date"
          label="Date de début des symptômes *"
          value={clinical.onset_date || ''}
          onChange={(e) => handleClinicalChange('onset_date', e.target.value)}
          required
        />

        {/* Hospitalized Segmented Buttons */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Prise en charge hospitalière
          </label>
          <div className="grid grid-cols-2 gap-3 h-10">
            <button
              type="button"
              onClick={() => handleClinicalChange('hospitalized', true)}
              className={`flex items-center justify-center space-x-2 rtl:space-x-reverse rounded-xl border text-xs font-medium transition-all ${
                clinical.hospitalized === true
                  ? 'bg-brand-500/15 border-brand-500/50 text-brand-200 ring-1 ring-brand-500/40'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <span>Hospitalisé(e)</span>
            </button>
            <button
              type="button"
              onClick={() => handleClinicalChange('hospitalized', false)}
              className={`flex items-center justify-center space-x-2 rtl:space-x-reverse rounded-xl border text-xs font-medium transition-all ${
                clinical.hospitalized === false
                  ? 'bg-brand-500/15 border-brand-500/50 text-brand-200 ring-1 ring-brand-500/40'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <span>Ambulatoire / Externe</span>
            </button>
          </div>
        </div>
      </div>

      {/* Symptoms list */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2.5">
          Signes cliniques majeurs constatés
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {commonSymptoms.map((sym) => {
            const isChecked = currentSymptoms.includes(sym.id);
            return (
              <button
                type="button"
                key={sym.id}
                onClick={() => toggleSymptom(sym.id)}
                className={`flex items-center space-x-2.5 rtl:space-x-reverse p-3 rounded-xl border text-xs text-start transition-all ${
                  isChecked
                    ? 'bg-brand-500/15 border-brand-500/40 text-brand-200 font-semibold ring-1 ring-brand-500/30'
                    : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    isChecked
                      ? 'bg-brand-500 border-brand-400 text-white'
                      : 'border-white/[0.2] bg-white/[0.05]'
                  }`}
                >
                  {isChecked && (
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                      <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
                    </svg>
                  )}
                </div>
                <span className="truncate">
                  {language === 'ar'
                    ? sym.label_ar
                    : language === 'en'
                    ? sym.label_en
                    : sym.label_fr}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Free-text symptoms description */}
      <div className="space-y-1.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Description libre des symptômes & observations cliniques
          </label>
          <span className="text-[11px] text-slate-400">
            {currentSymptoms.length > 0 ? '(Optionnel si un signe est coché)' : '(Optionnel)'}
          </span>
        </div>
        <textarea
          rows={3}
          value={clinical.clinical_notes || ''}
          onChange={(e) => handleClinicalChange('clinical_notes', e.target.value)}
          placeholder="Décrivez librement les signes cliniques, manifestations particulières, état général, antécédents immédiats ou évolution constatée..."
          className="w-full bg-[#111827] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-all resize-y"
        />
        <p className="text-[11px] text-slate-500">
          Champ libre à la disposition du praticien pour préciser tout élément sémiologique utile à l'enquête épidémiologique.
        </p>
      </div>
    </div>
  );
};
