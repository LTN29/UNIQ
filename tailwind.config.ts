import type { Config } from 'tailwindcss';

const config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        'surface-elevated': 'var(--color-surface-elevated)',
        foreground: 'var(--color-foreground)',
        'muted-foreground': 'var(--color-muted-foreground)',
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          soft: 'var(--color-primary-soft)',
          foreground: 'var(--color-primary-foreground)',
        },
        border: 'var(--color-border)',
        silver: 'var(--color-silver-token)',
        'dark-surface': 'var(--color-dark-surface)',
        graphite: 'var(--color-graphite)',
        charcoal: 'var(--color-charcoal)',
        'warm-white': 'var(--color-warm-white)',
        'brand-red': 'var(--color-brand-red)',
        'pure-white': 'var(--color-pure-white)',
      },
      fontFamily: {
        ui: ['var(--font-ui)'],
        body: ['var(--font-body)'],
        display: ['var(--font-display)'],
        editorial: ['var(--font-editorial)'],
        mono: ['var(--font-mono)'],
      },
      // Line heights for Vietnamese: marks above and below the letters need room (Tailwind's 5xl+ default is 1).
      fontSize: {
        '3xl': ['1.875rem', { lineHeight: '1.2' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.15' }],
        '6xl': ['3.75rem', { lineHeight: '1.15' }],
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem', { lineHeight: '1.05' }],
      },
      boxShadow: {
        soft: '0 20px 60px rgb(23 25 28 / 0.05)',
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
