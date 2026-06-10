/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1D9E75',
          50:  '#E8F7F2',
          100: '#C5EBD8',
          200: '#91D8B8',
          300: '#5DC598',
          400: '#2EB27B',
          500: '#1D9E75',
          600: '#167A5A',
          700: '#0F5740',
          800: '#083427',
          900: '#02110D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
