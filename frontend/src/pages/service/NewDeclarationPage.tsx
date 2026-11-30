import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Step1Patient } from '../../components/declarations/MultiStepForm/Step1Patient';
import { Step2Clinical } from '../../components/declarations/MultiStepForm/Step2Clinical';
import { Step3Epidemiological } from '../../components/declarations/MultiStepForm/Step3Epidemiological';
import { Step4Review } from '../../components/declarations/MultiStepForm/Step4Review';
import { Button } from '../../components/common/Button';
import { declarationService } from '../../services/declarationService';
import { DeclarationCreateInput } from '../../types/declaration';
import { ArrowLeft, ArrowRight, Check, AlertCircle, FilePlus, Sparkles } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

interface NewDeclarationPageProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const NewDeclarationPage: React.FC<NewDeclarationPageProps> = ({
  onSuccess,
  onCancel,
}) => {
  const { t } = useLanguage();
  const { success: showSuccess, error: showError } = useToast();
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Preserve form data in state & localStorage
  const [formData, setFormData] = useState<DeclarationCreateInput>(() => {
    const saved = localStorage.getItem('snmdo_form_draft');
    return saved
      ? JSON.parse(saved)
      : {
          disease_code: '',
          disease_name: '',
          patient_identifier: '',
          clinical_data: { hospitalized: false, symptoms: [] },
          epidemiological_data: { contact_with_case: 'unknown', vaccinated: 'unknown' },
        };
  });

  const updateFormData = (patch: Partial<DeclarationCreateInput>) => {
    setFormData((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem('snmdo_form_draft', JSON.stringify(next));
      return next;
    });
  };

  const validateStep = (currentStep: number): boolean => {
    if (currentStep === 1) {
      if (!formData.patient_identifier?.trim()) {
        setError('L’identifiant du patient est obligatoire');
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.disease_code) {
        setError('Veuillez sélectionner la maladie à déclaration obligatoire');
        return false;
      }
      if (!formData.clinical_data?.onset_date) {
        setError('La date de début des symptômes est obligatoire');
        return false;
      }
    }
    setError(null);
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setError(null);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSaveDraft = async () => {
    setLoading(true);
    setError(null);
    try {
      await declarationService.create(formData);
      localStorage.removeItem('snmdo_form_draft');
      showSuccess('Brouillon enregistré', 'La déclaration a été sauvegardée en brouillon.');
      onSuccess();
    } catch (err: any) {
      const msg = err?.data?.detail || err?.message || 'Erreur lors de l’enregistrement';
      setError(msg);
      showError('Erreur', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitElectronic = async () => {
    setLoading(true);
    setError(null);
    try {
      const created = await declarationService.create(formData);
      await declarationService.submit(created.id);
      localStorage.removeItem('snmdo_form_draft');
      showSuccess('Déclaration transmise', 'Le dossier a été transmis avec succès au Bureau d’Hygiène.');
      onSuccess();
    } catch (err: any) {
      const msg = err?.data?.detail || err?.message || 'Erreur lors de la soumission';
      setError(msg);
      showError('Erreur de soumission', msg);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, title: 'Patient & Service', desc: 'Identité et rattachement' },
    { num: 2, title: 'Données Cliniques', desc: 'Symptômes et diagnostic' },
    { num: 3, title: 'Épidémiologie', desc: 'Origine et foyer' },
    { num: 4, title: 'Vérification', desc: 'Revue et transmission' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header with back button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="p-1.5 rounded-lg bg-brand-500/10 text-brand-400">
              <FilePlus className="w-5 h-5" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-100">
              {t('new_declaration')}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Formulaire électronique sécurisé de notification des Maladies à Déclaration Obligatoire
          </p>
        </div>

        <Button variant="secondary" size="sm" onClick={onCancel} className="self-start sm:self-auto">
          Annuler
        </Button>
      </div>

      {/* Stepper Wizard Indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
        {steps.map((st) => {
          const isDone = step > st.num;
          const isCurrent = step === st.num;

          return (
            <div
              key={st.num}
              className={`p-3 rounded-xl border text-start transition-all relative overflow-hidden ${
                isCurrent
                  ? 'bg-brand-600/15 border-brand-500/40 text-brand-200 ring-1 ring-brand-500/30 shadow-card'
                  : isDone
                  ? 'bg-white/[0.03] border-emerald-500/30 text-emerald-300'
                  : 'bg-white/[0.02] border-white/[0.06] text-slate-500'
              }`}
            >
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    isCurrent
                      ? 'bg-brand-500 text-white'
                      : isDone
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white/[0.08] text-slate-400'
                  }`}
                >
                  {isDone ? <Check className="w-3 h-3 stroke-[2.5]" /> : st.num}
                </div>
                <span className="text-[11px] font-semibold truncate block">
                  {st.title}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden sm:block truncate ps-7 rtl:ps-0 rtl:pe-7">
                {st.desc}
              </span>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="p-3.5 bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs rounded-xl flex items-center space-x-2.5 rtl:space-x-reverse font-medium animate-fade-in">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Step Content Card */}
      <div className="bg-[#161b27] border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 shadow-card">
        {step === 1 && (
          <Step1Patient formData={formData} onChange={updateFormData} />
        )}
        {step === 2 && (
          <Step2Clinical formData={formData} onChange={updateFormData} />
        )}
        {step === 3 && (
          <Step3Epidemiological formData={formData} onChange={updateFormData} />
        )}
        {step === 4 && (
          <Step4Review
            formData={formData}
            onSaveDraft={handleSaveDraft}
            onSubmitElectronic={handleSubmitElectronic}
            loading={loading}
          />
        )}

        {/* Previous / Next buttons */}
        <div className="flex items-center justify-between mt-8 pt-5 border-t border-white/[0.06]">
          <Button
            type="button"
            variant="secondary"
            onClick={prevStep}
            disabled={step === 1 || loading}
          >
            <ArrowLeft className="w-4 h-4 mr-1.5 rtl:mr-0 rtl:ml-1.5" />
            <span>{t('previous')}</span>
          </Button>

          {step < 4 && (
            <Button
              type="button"
              variant="primary"
              onClick={nextStep}
              className="bg-brand-600 hover:bg-brand-500 shadow-glow-brand"
            >
              <span>{t('next')}</span>
              <ArrowRight className="w-4 h-4 ml-1.5 rtl:ml-0 rtl:mr-1.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
