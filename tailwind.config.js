/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lilithgray: {
          DEFAULT: '#e5e7eb', // light gray
          dark: '#a3a3a3',   // darker gray for dark mode
        },
      },
    },
  },
  plugins: [],
};
