import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-libre-franklin)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        surface: 'var(--surface)',
        'surface-elevated': 'var(--surface-elevated)',
        panel: 'var(--panel)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'on-accent': 'var(--on-accent)',
        'on-accent-muted': 'var(--on-accent-muted)',
        'on-accent-overlay': 'var(--on-accent-overlay)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        overlay: 'var(--overlay)',
        moss: 'var(--accent-moss)',
        glacier: 'var(--accent-glacier)',
        granite: 'var(--accent-granite)',
        ember: 'var(--accent-ember)',
        dusk: 'var(--accent-dusk)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      letterSpacing: {
        'wider-xl': '0.15em',
      },
      borderRadius: {
        DEFAULT: '0.1875rem',
        sm: '0.125rem',
        md: '0.25rem',
      },
      typography: {
        DEFAULT: {
          css: {
            'figure[data-rehype-pretty-code-figure]': {
              marginTop: '1.5rem',
              marginBottom: '1.5rem',
            },
            pre: {
              margin: 0,
              padding: 0,
              backgroundColor: 'transparent',
            },
            'pre code': {
              backgroundColor: 'transparent',
              padding: 0,
              fontWeight: 'inherit',
            },
          },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
