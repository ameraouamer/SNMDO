import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { reviewService } from '../../services/reviewService';
import { Declaration } from '../../types/declaration';
import { ReviewDecision } from '../../types/review';
import { CheckCircle2, XCircle, Clock, ShieldCheck, AlertCircle } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

interface ReviewModalProps {
  declaration: Declaration | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ReviewDeclarationModal: React.FC<ReviewModalProps> = ({
  declaration,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { success: showSuccess, error: showError } = useToast();
  const [decision, setDecision] = useState<ReviewDecision>('approve');
  const [notes, setNotes] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!declaration) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await reviewService.submitReview(declaration.id, {
        decision,
        review_notes: notes.trim() || undefined,
      });
      showSuccess(
        'Instruction validée',
        `Le dossier ${declaration.declaration_code} a été statuté avec succès.`
      );
      onSuccess();
      onClose();
    } catch (err: any) {
      const msg = err?.data?.detail || err?.message || 'Erreur lors de la validation';
      setError(msg);
      showError('Erreur de validation', msg);
    } finally {
      setLoading(false);
    }
  };

  const clinical = declaration.clinical_data || {};
  const epi = declaration.epidemiological_data || {};

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Instruction Épidémiologique — ${declaration.declaration_code}`}
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 text-xs">
        {/* Quick dossier summary card */}
        <div className="bg-[#121622] border border-white/[0.08] p-4 rounded-xl space-y-2.5 shadow-inner">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Pathologie Notifiée
              </span>
              <h4 className="text-sm font-bold text-brand-300">
                {declaration.disease_name || declaration.disease_code}
              </h4>
            </div>
            <div className="sm:text-end">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Service Source
              </span>
              <span className="font-semibold text-slate-200">
                {declaration.service?.name || `Service #${declaration.service_id}`}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2.5 border-t border-white/[0.06] text-slate-300">
            <div>
              <span className="text-slate-500 block text-[10px]">Patient:</span>
              <span className="font-mono font-medium text-slate-200">
                {declaration.patient_identifier || 'Anonyme'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Début:</span>
              <span className="font-medium text-slate-200">
                {clinical.onset_date || '-'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Hospitalisé:</span>
              <span className="font-medium text-slate-200">
                {clinical.hospitalized ? 'Oui' : 'Non'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Wilaya:</span>
              <span className="font-medium text-slate-200">{epi.wilaya || '-'}</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/25 text-rose-300 rounded-xl flex items-center space-x-2 rtl:space-x-reverse font-medium">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Decision choices with distinct glowing states */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Décision épidémiologique *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* Approve */}
            <button
              type="button"
              onClick={() => setDecision('approve')}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                decision === 'approve'
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200 shadow-glow-brand ring-1 ring-emerald-500/50 font-semibold'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <CheckCircle2
                className={`w-6 h-6 mx-auto mb-1.5 ${
                  decision === 'approve' ? 'text-emerald-400' : 'text-slate-500'
                }`}
              />
              <span className="block text-xs">Confirmer / Valider</span>
              <span className="text-[10px] text-emerald-400/80 mt-0.5 block">
                Cas avéré & certifié
              </span>
            </button>

            {/* Under Review */}
            <button
              type="button"
              onClick={() => setDecision('under_review')}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                decision === 'under_review'
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-200 ring-1 ring-amber-500/50 font-semibold'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <Clock
                className={`w-6 h-6 mx-auto mb-1.5 ${
                  decision === 'under_review' ? 'text-amber-400' : 'text-slate-500'
                }`}
              />
              <span className="block text-xs">En examen</span>
              <span className="text-[10px] text-amber-400/80 mt-0.5 block">
                Attente labo / PCR
              </span>
            </button>

            {/* Reject */}
            <button
              type="button"
              onClick={() => setDecision('reject')}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                decision === 'reject'
                  ? 'bg-rose-500/15 border-rose-500/50 text-rose-200 ring-1 ring-rose-500/50 font-semibold'
                  : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <XCircle
                className={`w-6 h-6 mx-auto mb-1.5 ${
                  decision === 'reject' ? 'text-rose-400' : 'text-slate-500'
                }`}
              />
              <span className="block text-xs">Rejeter</span>
              <span className="text-[10px] text-rose-400/80 mt-0.5 block">
                Non confirmé / Invalide
              </span>
            </button>
          </div>
        </div>

        {/* Reviewer Notes input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Observations du Bureau d'Hygiène & Justification biologique
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="ex: Sérologie IgM positive reçue le 17/10. Cas autochtone confirmé. Isolement prescrit."
            className="w-full px-3.5 py-2.5 text-xs bg-white/[0.04] border border-white/[0.12] focus:border-brand-500/50 text-slate-100 placeholder-slate-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/30 transition-colors"
          />
        </div>

        {/* Modal actions */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-3 border-t border-white/[0.08]">
          <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={loading}
            className="bg-brand-600 hover:bg-brand-500"
          >
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            <span>Enregistrer la décision</span>
          </Button>
        </div>
      </form>
    </Modal>
  );
};
