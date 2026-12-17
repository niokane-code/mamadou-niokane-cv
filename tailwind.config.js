/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0B1218',
        aura: '#10B981',
        auraBright: '#2EE59D',
        auraDeep: '#047857',
        ghost: '#F4F7F6',
        graphite: '#141B22',
      },
      fontFamily: {
        sans: ['"Sora"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
    },
  },
  plugins: [],
};
