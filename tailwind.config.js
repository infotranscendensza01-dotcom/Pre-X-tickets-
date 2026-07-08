/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12131A',
        paper: '#F7F5F1',
        copper: {
          DEFAULT: '#B8632F',
          dark: '#8C4A22',
          light: '#E3A876',
        },
        route: {
          DEFAULT: '#2B3A8F',
          dark: '#1B2563',
          light: '#5A6BC4',
        },
        gold: {
          DEFAULT: '#E0A438',
          dark: '#B9832A',
        },
        signal: {
          DEFAULT: '#2F8F5B',
          light: '#E5F3EB',
        },
        alert: {
          DEFAULT: '#C0392B',
          light: '#FBEAE8',
        },
        slate: {
          DEFAULT: '#6B6B76',
          light: '#75757F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        card: '18px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,19,26,0.04), 0 8px 24px -8px rgba(18,19,26,0.10)',
        lifted: '0 4px 8px rgba(18,19,26,0.06), 0 20px 40px -12px rgba(18,19,26,0.18)',
      },
      backgroundImage: {
        'route-line': 'linear-gradient(90deg, transparent, currentColor 50%, transparent)',
      },
      keyframes: {
        'scan-line': {
          '0%, 100%': { transform: 'translateY(0%)' },
          '50%': { transform: 'translateY(2200%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'flap': {
          '0%': { transform: 'rotateX(0deg)' },
          '100%': { transform: 'rotateX(-90deg)' },
        },
        'splash-pop': {
          '0%': { transform: 'scale(0.4) rotate(-8deg)', opacity: '0' },
          '70%': { transform: 'scale(1.06) rotate(2deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        'splash-fade': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'progress-grow': {
          '0%': { transform: 'scaleX(0)' },
          '70%': { transform: 'scaleX(0.85)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'scan-line': 'scan-line 2.1s ease-in-out infinite',
        'fade-up': 'fade-up 0.45s cubic-bezier(0.16,1,0.3,1) both',
        'splash-pop': 'splash-pop 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'splash-fade-1': 'splash-fade 0.5s ease-out 0.35s forwards',
        'splash-fade-2': 'splash-fade 0.5s ease-out 0.55s forwards',
        'splash-fade-3': 'splash-fade 0.4s ease-out 0.8s forwards',
        'progress-grow': 'progress-grow 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
