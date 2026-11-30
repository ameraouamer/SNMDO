import React from 'react';
import { roleColors, statusColors } from '../../styles/tokens';
import type { Role, DeclarationStatus } from '../../styles/tokens';

// ─── Types ───────────────────────────────────────────────────────────────────

type BadgeSize    = 'sm' | 'md';
type BadgeVariant = 'status' | 'role';

interface StatusBadgeProps {
  variant:   'status';
  value:     DeclarationStatus;
  size?:     BadgeSize;
  dot?:      boolean;
  pulse?:    boolean;
  className?: string;
}

interface RoleBadgeProps {
  variant:   'role';
  value:     Role;
  size?:     BadgeSize;
  dot?:      boolean;
  pulse?:    boolean;
  className?: string;
}

export type BadgeProps = StatusBadgeProps | RoleBadgeProps;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const sizeMap: Record<BadgeSize, string> = {
  sm: 'px-1.5 py-0.5 text-[10px] gap-1',
  md: 'px-2.5 py-1   text-xs     gap-1.5',
};

const dotSizeMap: Record<BadgeSize, string> = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2   h-2',
};

// Status labels for display
const statusLabels: Record<DeclarationStatus, string> = {
  draft:        'Brouillon',
  submitted:    'Soumis',
  under_review: 'En révision',
  approved:     'Approuvé',
  rejected:     'Rejeté',
};

// Role labels for display
const roleLabels: Record<Role, string> = {
  service:   'Médecin',
  hygienist: 'Hygiéniste',
  director:  'Directeur',
  admin:     'Administrateur',
};

// Statuses that should pulse (active / in-progress)
const pulsingStatuses = new Set<DeclarationStatus>(['submitted', 'under_review']);

// ─── Component ───────────────────────────────────────────────────────────────

export const Badge: React.FC<BadgeProps> = ({
  variant,
  value,
  size      = 'md',
  dot       = false,
  pulse,
  className = '',
}) => {
  let bg: string;
  let textColor: string;
  let border: string;
  let label: string;
  let dotColor: string;

  if (variant === 'status') {
    const cfg   = statusColors[value as DeclarationStatus];
    bg          = cfg.bg;
    textColor   = cfg.text;
    border      = cfg.border;
    label       = statusLabels[value as DeclarationStatus];
    dotColor    = cfg.text;
  } else {
    const cfg   = roleColors[value as Role];
    bg          = cfg.bg;
    textColor   = cfg.text;
    border      = `${cfg.accent}40`;
    label       = roleLabels[value as Role];
    dotColor    = cfg.dot;
  }

  // Auto-pulse for active statuses if not explicitly set
  const shouldPulse =
    pulse !== undefined
      ? pulse
      : variant === 'status' && pulsingStatuses.has(value as DeclarationStatus);

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-badge border
        ${sizeMap[size]} ${className}
      `}
      style={{ backgroundColor: bg, color: textColor, borderColor: border }}
    >
      {dot && (
        <span className="relative flex shrink-0">
          <span
            className={`${dotSizeMap[size]} rounded-full`}
            style={{ backgroundColor: dotColor }}
          />
          {shouldPulse && (
            <span
              className={`absolute inline-flex ${dotSizeMap[size]} rounded-full animate-ping opacity-75`}
              style={{ backgroundColor: dotColor }}
            />
          )}
        </span>
      )}
      {label}
    </span>
  );
};
