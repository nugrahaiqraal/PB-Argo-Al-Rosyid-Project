/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#15803d', // green-700
        secondary: '#f0fdf4', // green-50
        accent: '#10b981', // emerald-500
      },
    },
  },
  plugins: [],
}