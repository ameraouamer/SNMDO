import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type SelectSize = 'sm' | 'md';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?:      string;
  error?:      string;
  helperText?: string;
  size?:       SelectSize;
  options?:    SelectOption[];
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const labelClass =
  'block text-xs font-semibold uppercase tracking-wider mb-1.5 text-white/50';

const selectBase =
  'w-full appearance-none bg-[#161b27] border border-white/10 rounded-button ' +
  'text-white/90 cursor-pointer ' +
  'transition-all duration-fast ' +
  'focus:outline-none focus:bg-[#1a2032] focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 ' +
  'hover:border-white/20 ' +
  'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none';

const errorClass = '!border-danger-500 focus:!ring-danger-500/50 focus:!border-danger-500';

const sizeMap: Record<SelectSize, string> = {
  sm: 'pl-3 pr-8 py-1.5 text-xs',
  md: 'pl-3.5 pr-9 py-2 text-sm',
};

const iconSizeMap: Record<SelectSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
};

const errorTextClass  = 'mt-1 text-xs text-danger-400 font-medium';
const helperTextClass = 'mt-1 text-xs text-white/40';

// ─── Component ───────────────────────────────────────────────────────────────

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helperText,
      size      = 'md',
      options,
      className = '',
      id,
      children,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className={labelClass}>
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={`${selectBase} ${sizeMap[size]} ${error ? errorClass : ''} ${className}`}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    disabled={opt.disabled}
                    className="bg-[#161b27] text-white/90 py-1"
                  >
                    {opt.label}
                  </option>
                ))
              : children}
          </select>

          {/* Custom dropdown arrow */}
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40">
            <ChevronDown className={iconSizeMap[size]} />
          </span>
        </div>

        {error && <p className={errorTextClass}>{error}</p>}
        {!error && helperText && <p className={helperTextClass}>{helperText}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
