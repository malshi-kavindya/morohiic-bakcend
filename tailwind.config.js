/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050608',
        surface: '#0A0D12',
        'surface-2': '#0F131A',
        border: '#1D2630',
        'text-primary': '#F5F7FA',
        'text-secondary': '#8B95A5',
        accent: '#00D4FF',
        'accent-2': '#7C5CFF',
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s infinite',
        'flow-down': 'flow-down 2.4s linear infinite',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};
