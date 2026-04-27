/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#EFE8DA',
        paper: '#F5F0E4',
        ink: '#1A1611',
        'stripe-navy': '#1B2640',
        terracotta: '#D85A30',
        sand: '#C9B898',
        'sand-deep': '#A89578',
      },
      fontFamily: {
        display: ['Tenor Sans', 'Instrument Serif', 'Georgia', 'serif'],
        serif: ['Instrument Serif', 'Tenor Sans', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        wordmark: '0.42em',
        edition: '0.3em',
        eyebrow: '0.22em',
        headline: '-0.015em',
      },
    },
  },
  plugins: [],
};
