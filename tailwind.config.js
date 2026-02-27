/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f4f5f7',
          100: '#e5e7eb',
          200: '#d5d7db',
          300: '#b0b4be',
          400: '#8a8f9c',
          500: '#636978', // Bleu gris moyen
          600: '#4b4f63',
          700: '#36394a', // Bleu gris foncé sérieux
          800: '#212431',
          900: '#0f101a', // Bleu nuit profond
        },
        secondary: {
          50:  '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373', // Gris neutre pour textes
          600: '#525252',
          700: '#3b3b3b',
          800: '#1f1f1f',
          900: '#0a0a0a', // Gris très foncé
        },
        highlight: {
          500: '#6b5e8f', // Violet gris très discret pour hover / accents
          600: '#574b74',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}