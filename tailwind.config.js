/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0f3',
          100: '#b3d1db',
          200: '#80b2c3',
          300: '#4d93ab',
          400: '#1a7493',
          500: '#07384C',
          600: '#063243',
          700: '#052c3a',
          800: '#042631',
          900: '#031f28',
        },
        secondary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        }
      }
    }
  },
  plugins: [],
}