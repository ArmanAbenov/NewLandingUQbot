/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: '#0D1B2A',
        accent: {
          blue: '#2D7DD2',
          green: '#06D6A0',
        },
      },
      boxShadow: {
        soft: '0 18px 45px rgba(0,0,0,0.45)',
      },
    },
  },
  plugins: [],
}

