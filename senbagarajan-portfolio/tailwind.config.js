/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#070A0E',
          800: '#0A0E13',
          700: '#0E141B',
          600: '#121A24',
          500: '#16202C',
        },
        line: '#1E2A36',
        cloud: {
          100: '#ECF1F6',
          200: '#CBD5E0',
          300: '#8B98A5',
          400: '#5A6B7B',
        },
        accent: {
          DEFAULT: '#54B9C9',
          soft: '#6FC9D6',
          deep: '#3C94A3',
          slate: '#7FA6C9',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      maxWidth: {
        content: '1180px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
