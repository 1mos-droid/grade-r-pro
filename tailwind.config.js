/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <--- This line is the key!
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#0a0a0a',
        cardBg: '#121212',
      }
    },
  },
  plugins: [],
}
