import React from 'react';
import { Modal } from './Modal';
import { Keyboard, Command } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const shortcuts = [
    {
      category: 'Navigation & Recherche',
      items: [
        { keys: ['⌘', 'K'], label: 'Ouvrir la palette de commandes' },
        { keys: ['Ctrl', 'K'], label: 'Palette de commandes (Windows/Linux)' },
        { keys: ['?'], label: 'Afficher cette aide des raccourcis' },
        { keys: ['Esc'], label: 'Fermer une fenêtre modale ou la recherche' },
      ],
    },
    {
      category: 'Actions du Service Déclarant',
      items: [
        { keys: ['N'], label: 'Nouvelle déclaration de maladie MDO' },
        { keys: ['Enter'], label: 'Valider le formulaire / Soumettre' },
      ],
    },
    {
      category: 'Actions du Bureau d’Hygiène',
      items: [
        { keys: ['P'], label: 'Imprimer le bulletin épidémiologique périodique' },
      ],
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Raccourcis Clavier du Système SNMDO"
      maxWidth="md"
    >
      <div className="space-y-5 text-xs">
        <p className="text-slate-400 leading-relaxed">
          Utilisez ces raccourcis pour naviguer et exécuter les actions plus rapidement
          sur l’application desktop SNMDO.
        </p>

        {shortcuts.map((group) => (
          <div key={group.category} className="space-y-2">
            <h5 className="font-semibold text-slate-300 text-[11px] uppercase tracking-wider">
              {group.category}
            </h5>
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl divide-y divide-white/[0.04] overflow-hidden">
              {group.items.map((item, i) => (
                <div
                  key={i}
                  className="px-3.5 py-2.5 flex items-center justify-between text-slate-300"
                >
                  <span>{item.label}</span>
                  <div className="flex items-center space-x-1 rtl:space-x-reverse">
                    {item.keys.map((k, idx) => (
                      <kbd
                        key={idx}
                        className="px-2 py-1 text-[10px] font-mono font-bold text-slate-200 bg-white/[0.08] border border-white/[0.12] rounded shadow-sm"
                      >
                        {k}
                      </kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};
