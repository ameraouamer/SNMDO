import React from 'react';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { DeclarationCreateInput } from '../../../types/declaration';
import { ALGERIA_WILAYAS } from '../../../utils/algeriaWilayas';
import { MapPin, Building2 } from 'lucide-react';

interface Step3Props {
  formData: DeclarationCreateInput;
  onChange: (data: Partial<DeclarationCreateInput>) => void;
}

export const Step3Epidemiological: React.FC<Step3Props> = ({ formData, onChange }) => {
  const epi = formData.epidemiological_data || {};

  const handleEpiChange = (field: string, value: any) => {
    onChange({
      epidemiological_data: {
        ...epi,
        [field]: value,
      },
    });
  };

  // Find the selected wilaya object (handles matching "16 - Alger", "Alger", or code "16")
  const selectedWilayaObj = ALGERIA_WILAYAS.find(
    (w) =>
      w.name_fr.toLowerCase() === (epi.wilaya || '').toLowerCase() ||
      `${w.code} - ${w.name_fr}`.toLowerCase() === (epi.wilaya || '').toLowerCase() ||
      w.code === epi.wilaya
  );

  const handleWilayaChange = (val: string) => {
    const nextWilaya = ALGERIA_WILAYAS.find(
      (w) => `${w.code} - ${w.name_fr}` === val || w.name_fr === val
    );
    const validCommunes = nextWilaya ? nextWilaya.communes : [];
    const shouldKeepCommune = validCommunes.includes(epi.commune || '');

    onChange({
      epidemiological_data: {
        ...epi,
        wilaya: val,
        commune: shouldKeepCommune ? epi.commune : '',
      },
    });
  };

  // Wilaya select options (58 Algerian wilayas)
  const wilayaOptions = [
    { value: '', label: 'Sélectionnez la Wilaya de résidence...' },
    ...ALGERIA_WILAYAS.map((w) => ({
      value: `${w.code} - ${w.name_fr}`,
      label: `${w.code} - ${w.name_fr} (${w.name_ar})`,
    })),
  ];

  // Communes select options based on selected wilaya
  const communeOptions = selectedWilayaObj
    ? [
        { value: '', label: `Sélectionnez la Commune (${selectedWilayaObj.name_fr})...` },
        ...selectedWilayaObj.communes.map((c) => ({
          value: c,
          label: c,
        })),
        { value: 'Autre / Non répertoriée', label: 'Autre / Non répertoriée' },
      ]
    : [{ value: '', label: 'Sélectionnez d’abord une wilaya...' }];

  return (
    <div className="space-y-6">
      <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl text-xs text-amber-300 flex items-start space-x-3 rtl:space-x-reverse">
        <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-100 block mb-0.5">
            Étape 3 : Investigation Épidémiologique & Recherche de Foyers
          </span>
          <p className="text-slate-300 leading-relaxed">
            Ces renseignements permettent au Bureau d'Hygiène de circonscrire d'éventuels
            clusters épidémiques, de lancer la recherche des cas contacts et d'initier les
            mesures prophylactiques sur le territoire national.
          </p>
        </div>
      </div>

      {/* Cascading Wilaya and Commune Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Select
          label="Wilaya de résidence *"
          value={
            selectedWilayaObj ? `${selectedWilayaObj.code} - ${selectedWilayaObj.name_fr}` : epi.wilaya || ''
          }
          onChange={(e) => handleWilayaChange(e.target.value)}
          options={wilayaOptions}
        />

        <Select
          label="Commune de résidence *"
          value={epi.commune || ''}
          onChange={(e) => handleEpiChange('commune', e.target.value)}
          options={communeOptions}
          disabled={!selectedWilayaObj}
          helperText={
            !selectedWilayaObj
              ? 'Choisissez d’abord la wilaya pour charger les communes'
              : `${selectedWilayaObj.communes.length} communes disponibles pour cette wilaya`
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        {/* Contact with case */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Contact avéré avec un cas index ?
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 'yes', label: 'Oui' },
              { val: 'no', label: 'Non' },
              { val: 'unknown', label: 'Inconnu' },
            ].map((item) => (
              <button
                type="button"
                key={item.val}
                onClick={() => handleEpiChange('contact_with_case', item.val)}
                className={`py-2 px-2 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-medium text-center transition-all ${
                  epi.contact_with_case === item.val
                    ? 'bg-brand-500/15 border-brand-500/50 text-brand-200 ring-1 ring-brand-500/40'
                    : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vaccinated */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Statut vaccinal (pour la pathologie)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: 'yes', label: 'Vacciné(e)' },
              { val: 'no', label: 'Non vacciné' },
              { val: 'unknown', label: 'Inconnu' },
            ].map((item) => (
              <button
                type="button"
                key={item.val}
                onClick={() => handleEpiChange('vaccinated', item.val)}
                className={`py-2 px-2 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-medium text-center transition-all ${
                  epi.vaccinated === item.val
                    ? 'bg-brand-500/15 border-brand-500/50 text-brand-200 ring-1 ring-brand-500/40'
                    : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Input
        label="Séjour ou déplacement récent (14 derniers jours)"
        placeholder="ex: Séjour hors wilaya, zone d'endémie, rassemblement communautaire..."
        value={epi.travel_history || ''}
        onChange={(e) => handleEpiChange('travel_history', e.target.value)}
      />
    </div>
  );
};
