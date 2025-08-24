import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2fbf4',
          100: '#e2f7e7',
          200: '#c3ebcb',
          300: '#9fdcab',
          400: '#6ecb81',
          500: '#41b65b',
          600: '#2d9a48',
          700: '#21783a',
          800: '#1d6031',
          900: '#174d29'
        }
      }
    }
  },
  plugins: []
} satisfies Config
