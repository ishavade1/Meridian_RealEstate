/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FAF8F5',
        primary: '#0F172A',
        gold: {
          DEFAULT: '#C9A14A',
          light: '#E0C888',
          dark: '#A67F2E',
        },
        secondary: '#64748B',
        card: '#FFFFFF',
        dark: {
          bg: '#0B1120',
          card: '#111827',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(15, 23, 42, 0.15)',
        gold: '0 10px 30px -8px rgba(201, 161, 74, 0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 0.6 },
          '100%': { transform: 'scale(4)', opacity: 0 },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite linear',
        ripple: 'ripple 0.6s linear',
      },
    },
  },
  plugins: [],
};
