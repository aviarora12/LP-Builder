/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--lp-font-heading)', 'Georgia', 'serif'],
        sans: ['var(--lp-font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
