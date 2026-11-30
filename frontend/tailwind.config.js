/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand (primary electric blue)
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

        // Dark surface palette
        surface: {
          base:    '#0f1117',  // app background
          raised:  '#161b27',  // cards / panels
          overlay: '#1a1f2e',  // sidebar / overlays
          hover:   '#1e2436',  // hover state
          border:  'rgba(255,255,255,0.08)',
        },

        // Text hierarchy
        content: {
          primary:   'rgba(255,255,255,0.92)',
          secondary: 'rgba(255,255,255,0.60)',
          tertiary:  'rgba(255,255,255,0.38)',
          disabled:  'rgba(255,255,255,0.24)',
          inverse:   '#0f1117',
        },

        // Semantic — success
        success: {
          50:  '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },

        // Semantic — warning
        warning: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },

        // Semantic — danger
        danger: {
          50:  '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
        },

        // Semantic — info
        info: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
      },

      fontFamily: {
        sans:   ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Tahoma', 'sans-serif'],
      },

      // Animation durations
      transitionDuration: {
        fast:   '150',
        normal: '200',
        slow:   '300',
      },

      // Keyframes
      keyframes: {
        'sidebar-slide': {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',      opacity: '1' },
        },
        'modal-enter': {
          '0%':   { transform: 'scale(0.95) translateY(8px)', opacity: '0' },
          '100%': { transform: 'scale(1)    translateY(0)',   opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%':   { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'slide-in-right': {
          '0%':   { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',    opacity: '1' },
        },
        'slide-out-right': {
          '0%':   { transform: 'translateX(0)',    opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' },
        },
        'progress-shrink': {
          '0%':   { width: '100%' },
          '100%': { width: '0%' },
        },
      },

      animation: {
        'sidebar-slide':    'sidebar-slide 200ms ease-out',
        'modal-enter':      'modal-enter 200ms ease-out',
        'fade-in':          'fade-in 150ms ease-out',
        'fade-out':         'fade-out 150ms ease-in',
        'slide-in-right':   'slide-in-right 200ms ease-out',
        'slide-out-right':  'slide-out-right 200ms ease-in',
        'progress-shrink':  'progress-shrink linear',
      },

      // Box shadows
      boxShadow: {
        card:       '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        panel:      '0 4px 12px rgba(0,0,0,0.5)',
        modal:      '0 20px 60px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.5)',
        'glow-brand': '0 0 20px rgba(59,130,246,0.35)',
      },

      // Border radii
      borderRadius: {
        card:   '10px',
        button: '7px',
        badge:  '5px',
      },
    },
  },
  plugins: [],
}
