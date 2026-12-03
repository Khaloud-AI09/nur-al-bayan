/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lapis: '#08121E',
        emeraldNight: '#0B1F1A',
        parchmentGlass: 'rgba(16, 30, 44, 0.85)',
        gold: '#D4AF37',
        ivory: '#F7F3E9',
        amberGlow: '#FBBF24',
        turquoise: '#2DD4BF',
      },
      fontFamily: {
        arabic: ['"Scheherazade New"', '"Amiri"', 'serif'],
        amiri: ['"Amiri"', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
