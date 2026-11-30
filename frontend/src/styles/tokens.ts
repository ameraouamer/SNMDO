/**
 * SNMDO Design Tokens
 * Single source of truth for all design values used in components.
 */

// ─── Colors ────────────────────────────────────────────────────────────────

export const colors = {
  brand: {
    50:  '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },

  surface: {
    base:    '#0f1117',
    raised:  '#161b27',
    overlay: '#1a1f2e',
    hover:   '#1e2436',
    border:  'rgba(255,255,255,0.08)',
  },

  success: {
    100: '#d1fae5',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
  },

  warning: {
    100: '#fef3c7',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
  },

  danger: {
    100: '#ffe4e6',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
  },

  info: {
    100: '#e0f2fe',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
  },
} as const;

// ─── Role Accent Colors ─────────────────────────────────────────────────────

export const roleColors = {
  service:   { bg: '#1e3a8a', text: '#93c5fd', accent: '#3b82f6', dot: '#60a5fa' },
  hygienist: { bg: '#064e3b', text: '#6ee7b7', accent: '#10b981', dot: '#34d399' },
  director:  { bg: '#1e1b4b', text: '#a5b4fc', accent: '#6366f1', dot: '#818cf8' },
  admin:     { bg: '#2e1065', text: '#d8b4fe', accent: '#8b5cf6', dot: '#a78bfa' },
} as const;

export type Role = keyof typeof roleColors;

// ─── Declaration Status Colors ──────────────────────────────────────────────

export const statusColors = {
  draft: {
    bg:     '#1e293b',
    text:   '#94a3b8',
    border: '#334155',
    label:  'Brouillon',
  },
  submitted: {
    bg:     '#0c4a6e',
    text:   '#7dd3fc',
    border: '#0369a1',
    label:  'Soumis',
  },
  under_review: {
    bg:     '#451a03',
    text:   '#fcd34d',
    border: '#b45309',
    label:  'En révision',
  },
  approved: {
    bg:     '#064e3b',
    text:   '#6ee7b7',
    border: '#047857',
    label:  'Approuvé',
  },
  rejected: {
    bg:     '#4c0519',
    text:   '#fda4af',
    border: '#be123c',
    label:  'Rejeté',
  },
} as const;

export type DeclarationStatus = keyof typeof statusColors;

// ─── Spacing ────────────────────────────────────────────────────────────────

export const spacing = {
  0:   '0px',
  1:   '4px',
  2:   '8px',
  3:   '12px',
  4:   '16px',
  5:   '20px',
  6:   '24px',
  8:   '32px',
  10:  '40px',
  12:  '48px',
  16:  '64px',
  20:  '80px',
} as const;

// ─── Border Radii ───────────────────────────────────────────────────────────

export const radii = {
  none:   '0px',
  sm:     '4px',
  md:     '6px',
  badge:  '5px',
  button: '7px',
  card:   '10px',
  lg:     '12px',
  xl:     '16px',
  full:   '9999px',
} as const;

// ─── Shadows ────────────────────────────────────────────────────────────────

export const shadows = {
  none:       'none',
  sm:         '0 1px 2px rgba(0,0,0,0.3)',
  card:       '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
  panel:      '0 4px 12px rgba(0,0,0,0.5)',
  modal:      '0 20px 60px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.5)',
  glowBrand:  '0 0 20px rgba(59,130,246,0.35)',
} as const;

// ─── Durations ──────────────────────────────────────────────────────────────

export const durations = {
  fast:   150,
  normal: 200,
  slow:   300,
} as const;

// ─── Z-Index ────────────────────────────────────────────────────────────────

export const zIndex = {
  base:     0,
  raised:   10,
  dropdown: 100,
  sticky:   200,
  overlay:  300,
  modal:    400,
  toast:    500,
} as const;

// ─── Typography ─────────────────────────────────────────────────────────────

export const fontSizes = {
  xs:   '0.75rem',   // 12px
  sm:   '0.875rem',  // 14px
  base: '1rem',      // 16px
  lg:   '1.125rem',  // 18px
  xl:   '1.25rem',   // 20px
  '2xl': '1.5rem',   // 24px
  '3xl': '1.875rem', // 30px
} as const;
