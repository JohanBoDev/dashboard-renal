/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        renal: {
          navy: '#1e3a8a',
          blue: '#3b82f6',
          lightblue: '#60a5fa',
          gold: '#fbbf24',
          darkgold: '#f59e0b',
        }
      }
    },
  },
  plugins: [],
}