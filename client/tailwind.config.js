/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#c85a7c',
          DEFAULT: '#900C3F',
          dark: '#5a0024',
        }
      }
    },
  },
  plugins: [],
}
