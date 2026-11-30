import React, { useId } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

type InputSize = 'sm' | 'md';

interface BaseFieldProps {
  label?:      string;
  error?:      string;
  helperText?: string;
  size?:       InputSize;
  leftIcon?:   React.ReactNode;
  rightIcon?:  React.ReactNode;
}

export interface InputProps
  extends BaseFieldProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {}

export interface TextareaProps
  extends BaseFieldProps,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {}

// ─── Shared style helpers ─────────────────────────────────────────────────────

const labelClass =
  'block text-xs font-semibold uppercase tracking-wider mb-1.5 ' +
  'text-white/50';

const fieldBase =
  'w-full bg-white/5 border rounded-button text-white/90 ' +
  'placeholder:text-white/30 ' +
  'transition-all duration-fast ' +
  'focus:outline-none focus:bg-white/8 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 ' +
  'hover:border-white/20 ' +
  'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none';

const errorFieldClass   = '!border-danger-500 focus:!ring-danger-500/50 focus:!border-danger-500';
const defaultBorderClass = 'border-white/10';

const sizeMap = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-3.5 py-2 text-sm',
};

const errorTextClass  = 'mt-1 text-xs text-danger-400 font-medium';
const helperTextClass = 'mt-1 text-xs text-white/40';

// ─── FieldWrapper ─────────────────────────────────────────────────────────────

interface FieldWrapperProps {
  id:          string;
  label?:      string;
  error?:      string;
  helperText?: string;
  children:    React.ReactNode;
  leftIcon?:   React.ReactNode;
  rightIcon?:  React.ReactNode;
}

const FieldWrapper: React.FC<FieldWrapperProps> = ({
  id,
  label,
  error,
  helperText,
  children,
  leftIcon,
  rightIcon,
}) => (
  <div className="w-full">
    {label && (
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
    )}
    <div className="relative flex items-center">
      {leftIcon && (
        <span className="absolute left-3 text-white/40 pointer-events-none flex items-center">
          {leftIcon}
        </span>
      )}
      {children}
      {rightIcon && (
        <span className="absolute right-3 text-white/40 pointer-events-none flex items-center">
          {rightIcon}
        </span>
      )}
    </div>
    {error && <p className={errorTextClass}>{error}</p>}
    {!error && helperText && <p className={helperTextClass}>{helperText}</p>}
  </div>
);

// ─── Input ────────────────────────────────────────────────────────────────────

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      size      = 'md',
      leftIcon,
      rightIcon,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const paddingLeft  = leftIcon  ? '!pl-9' : '';
    const paddingRight = rightIcon ? '!pr-9' : '';

    return (
      <FieldWrapper
        id={inputId}
        label={label}
        error={error}
        helperText={helperText}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
      >
        <input
          ref={ref}
          id={inputId}
          className={`${fieldBase} ${defaultBorderClass} ${sizeMap[size]} ${paddingLeft} ${paddingRight} ${error ? errorFieldClass : ''} ${className}`}
          {...props}
        />
      </FieldWrapper>
    );
  }
);

Input.displayName = 'Input';

// ─── Textarea ─────────────────────────────────────────────────────────────────

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      size      = 'md',
      leftIcon,
      rightIcon,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const paddingLeft  = leftIcon  ? '!pl-9' : '';
    const paddingRight = rightIcon ? '!pr-9' : '';

    return (
      <FieldWrapper
        id={textareaId}
        label={label}
        error={error}
        helperText={helperText}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
      >
        <textarea
          ref={ref}
          id={textareaId}
          className={`${fieldBase} ${defaultBorderClass} ${sizeMap[size]} ${paddingLeft} ${paddingRight} ${error ? errorFieldClass : ''} resize-y min-h-[80px] ${className}`}
          {...props}
        />
      </FieldWrapper>
    );
  }
);

Textarea.displayName = 'Textarea';
