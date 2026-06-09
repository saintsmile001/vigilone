/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0F172A",     // Dark slate/navy
          secondary: "#2563EB",   // Royal blue
          accent: "#10B981",      // Emerald green
          background: "#F8FAFC",  // Off-white/slate background
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
