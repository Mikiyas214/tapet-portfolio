/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // important!
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        'neon-green': '#00FF6A',
        'soft-green': '#1AFF99',
      },
      boxShadow: {
        'neon': '0 0 10px #00ff6a, 0 0 20px #00ff6a, 0 0 40px #00ff6a',
      },
    },
  },
  plugins: [],
};