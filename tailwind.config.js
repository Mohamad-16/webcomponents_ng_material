/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        hmc: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#236BAE',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        },
        orbis: {
          50: '#EEEDFF',
          100: '#D7D6FF',
          900: '#2A346E'
        },
        lightblue: {
          50: '#EFF8FF',
          700: '#026AA2'
        },
        error: {
          50: '#FEF3F2',
          600: '#D92D20',
          700: '#B42318'
        },
        success: {
          50: '#ECFDF3',
          100: '#D1FADF',
          700: '#027A48'
        },
        warning: {
          50: '#FFFAEB',
          700: '#B54708'
        }
      }
    }
  },
  plugins: [require('@tailwindcss/forms')],
  darkMode: 'class'
  // darkMode: ['class', '[data-mode="dark"]'],
}
