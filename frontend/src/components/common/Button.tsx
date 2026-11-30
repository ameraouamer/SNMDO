import React from 'react';
import { Loader2 } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline';
type ButtonSize    = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   ButtonVariant;
  size?:      ButtonSize;
  isLoading?: boolean;
  /** Left-side icon element */
  leftIcon?:  React.ReactNode;
  /** Right-side icon element */
  rightIcon?: React.ReactNode;
  /** Render as an icon-only button (square, no extra padding) */
  iconOnly?:  boolean;
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const base =
  'relative inline-flex items-center justify-center font-medium select-none ' +
  'rounded-button transition-all duration-fast ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ' +
  'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none ' +
  'active:scale-[0.97]';

const variantMap: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 ' +
    'shadow-sm hover:shadow-glow-brand',
  secondary:
    'bg-white/8 text-white/80 hover:bg-white/12 hover:text-white ' +
    'border border-white/8 hover:border-white/16',
  ghost:
    'text-white/70 hover:bg-white/8 hover:text-white',
  danger:
    'bg-danger-600 text-white hover:bg-danger-700 active:bg-danger-700 ' +
    'shadow-sm',
  success:
    'bg-success-600 text-white hover:bg-success-700 active:bg-success-700 ' +
    'shadow-sm',
  outline:
    'border border-white/14 text-white/80 hover:border-brand-500 hover:text-brand-400 ' +
    'hover:bg-brand-500/8',
};

const sizeMap: Record<ButtonSize, string> = {
  xs: 'px-2.5 py-1    text-xs  gap-1',
  sm: 'px-3   py-1.5  text-sm  gap-1.5',
  md: 'px-4   py-2    text-sm  gap-2',
  lg: 'px-5   py-2.5  text-base gap-2',
};

const iconOnlySizeMap: Record<ButtonSize, string> = {
  xs: 'p-1',
  sm: 'p-1.5',
  md: 'p-2',
  lg: 'p-2.5',
};

// ─── Component ───────────────────────────────────────────────────────────────

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant   = 'primary',
      size      = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      iconOnly  = false,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClass = iconOnly ? iconOnlySizeMap[size] : sizeMap[size];

    return (
      <button
        ref={ref}
        className={`${base} ${variantMap[variant]} ${sizeClass} ${className}`}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {/* Loading overlay */}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="animate-spin w-4 h-4" />
          </span>
        )}

        {/* Content (hidden while loading to keep button width stable) */}
        <span
          className={`inline-flex items-center gap-[inherit] ${isLoading ? 'invisible' : ''}`}
        >
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {!iconOnly && children}
          {iconOnly && children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </span>
      </button>
    );
  }
);

Button.displayName = 'Button';
