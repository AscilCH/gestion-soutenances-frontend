/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0b0f19', // Deep space background
        'brand-card': '#111827', // Slightly lighter for cards
        'brand-glow': '#3b82f6', // Neon blue accents
        'brand-accent': '#8b5cf6' // Purple accent for gradients
      }
    },
  },
  plugins: [],
}