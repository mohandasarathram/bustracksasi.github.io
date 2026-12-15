/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6f9',
          100: '#e8ecf2',
          200: '#cfd8e6',
          300: '#a7b7cf',
          400: '#7890b3',
          500: '#56729a',
          600: '#435b80',
          700: '#374a68',
          800: '#304057',
          900: '#1b2740',
          950: '#121a2b',
        },
        brand: {
          50: '#effaf4',
          100: '#d8f3e4',
          200: '#b4e6cd',
          300: '#83d2ae',
          400: '#4fb789',
          500: '#2d9a6e',
          600: '#1f7d59',
          700: '#196449',
          800: '#164f3b',
          900: '#134131',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 26, 43, 0.04), 0 6px 16px rgba(18, 26, 43, 0.04)',
        'card-hover': '0 2px 4px rgba(18, 26, 43, 0.05), 0 12px 28px rgba(18, 26, 43, 0.08)',
      },
    },
  },
  plugins: [],
}
