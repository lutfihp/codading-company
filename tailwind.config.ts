import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F1',
        paper: '#FFFFFF',
        brand: {
          50: '#FDF6EC',
          100: '#FAEAD0',
          200: '#F4D49E',
          300: '#EDBA6A',
          400: '#E5A244',
          500: '#D98A2B',
          600: '#BE711E',
          700: '#985718',
          800: '#7A4518',
          900: '#653A18',
        },
        clay: {
          100: '#F6E2D8',
          500: '#C0603A',
          600: '#A64E2D',
          700: '#8A3F24',
        },
        sage: {
          100: '#EAEDE2',
          200: '#D6DCC6',
          500: '#6F7A5A',
          600: '#5A6448',
        },
        ink: {
          100: '#F1EBDF',
          200: '#E4DCCC',
          300: '#C7BCAA',
          400: '#9A8F7E',
          500: '#756B5C',
          600: '#5C5448',
          700: '#443E36',
          800: '#2E2A24',
          900: '#221F1B',
        },
      },
      fontFamily: {
        display: ['var(--font-plus-jakarta-sans)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(34,31,27,.04), 0 8px 24px -12px rgba(34,31,27,.12)',
        lift: '0 2px 4px rgba(34,31,27,.05), 0 24px 48px -20px rgba(34,31,27,.22)',
        nav: '0 1px 0 rgba(34,31,27,.06), 0 8px 30px -18px rgba(34,31,27,.25)',
      },
    },
  },
  plugins: [],
}

export default config
