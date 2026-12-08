import type { Config } from 'tailwindcss';

/**
 * Brand theme for Thinai Vaniga Naduvam.
 * Colours are taken from the stone-carved logo emblem.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        // Core palette
        earth: { DEFAULT: '#5C4033', deep: '#3B2920', soft: '#7A5A48' }, // stone brown
        bronze: { DEFAULT: '#A0522D', light: '#D68A57' }, // temple bronze
        patina: { DEFAULT: '#4F7F6F', dark: '#3C6356', light: '#E3EEE9' }, // patina green
        turmeric: { DEFAULT: '#D4A017', light: '#E8BC3F', pale: '#F7E7B4', dark: '#A87D0E' }, // CTA gold
        // Dark brown surfaces (site background, cards, inputs)
        bark: { DEFAULT: '#2E2018', dark: '#261A13', light: '#3B2A20', lighter: '#4A3628' },
        cream: { DEFAULT: '#FAF5EC', dark: '#F1E7D6', deep: '#E6D7BF' },
        charcoal: '#2B2B2B',
        // WhatsApp green, darkened so white text passes WCAG AA (5.3:1)
        whatsapp: { DEFAULT: '#0E7A4F', hover: '#0B6441', bright: '#25D366' },
        // Aintinai landscape accents
        kurinji: '#6A8CAF',
        mullai: '#3E7B4F',
        marutham: '#9BAE3C',
        neithal: '#2A7FA6',
        paalai: '#C97B3A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        tamil: ['var(--font-tamil)', 'var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(0, 0, 0, 0.55)',
        lift: '0 24px 50px -20px rgba(0, 0, 0, 0.7)',
        glow: '0 0 60px -10px rgba(212, 160, 23, 0.6)',
      },
      keyframes: {
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '80%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'spin-slow': 'spin-slow 28s linear infinite',
        'spin-slower': 'spin-slow 60s linear infinite reverse',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        'pulse-ring': 'pulse-ring 2.2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
