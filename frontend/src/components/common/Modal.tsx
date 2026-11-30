import React, { useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

export interface ModalProps {
  isOpen:     boolean;
  onClose:    () => void;
  title?:     string;
  /** Optional icon shown next to the title */
  icon?:      React.ReactNode;
  /** Header slot – overrides title/icon when provided */
  header?:    React.ReactNode;
  /** Footer slot */
  footer?:    React.ReactNode;
  children:   React.ReactNode;
  maxWidth?:  ModalSize;
  /** Whether clicking the backdrop closes the modal (default: true) */
  closeOnBackdrop?: boolean;
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const maxWidthMap: Record<ModalSize, string> = {
  sm:  'max-w-sm',
  md:  'max-w-md',
  lg:  'max-w-lg',
  xl:  'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
};

// ─── Component ───────────────────────────────────────────────────────────────

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  icon,
  header,
  footer,
  children,
  maxWidth         = 'lg',
  closeOnBackdrop  = true,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Escape key + body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  // Focus trap – focus first focusable element on open
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable[0]?.focus();
  }, [isOpen]);

  const handleBackdrop = useCallback(() => {
    if (closeOnBackdrop) onClose();
  }, [closeOnBackdrop, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[400] flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={handleBackdrop}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`
          relative w-full ${maxWidthMap[maxWidth]}
          bg-[#1a1f2e] border border-white/8
          rounded-t-2xl sm:rounded-card
          shadow-modal overflow-hidden z-10
          animate-modal-enter
          my-0 sm:my-8
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
          {header ?? (
            <div className="flex items-center gap-3 min-w-0">
              {icon && (
                <span className="shrink-0 w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center text-brand-400">
                  {icon}
                </span>
              )}
              {title && (
                <h2 className="text-sm font-semibold text-white/90 truncate">
                  {title}
                </h2>
              )}
            </div>
          )}
          <button
            onClick={onClose}
            className="shrink-0 ml-3 text-white/40 hover:text-white/80 rounded-lg p-1 hover:bg-white/8 transition-all duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 max-h-[72vh] overflow-y-auto">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="px-5 py-4 border-t border-white/8 bg-white/[0.02]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
