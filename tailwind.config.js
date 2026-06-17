/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        neo: {
          yellow: '#ffe44d',
          pink: '#ff90e8',
          blue: '#90d5ff',
          green: '#b8f0a0',
          bg: '#fffbf0',
        },
      },
    },
  },
  plugins: [],
}
