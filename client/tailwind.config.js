/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#6B0F1A',
          light:   '#8B1A2A',
          dark:    '#4A0A12',
        },
        sienna:  { DEFAULT: '#a0522d', light: '#c0622d' },
        indigo:  { DEFAULT: '#4b0082', light: '#6a5acd' },
        cream:   '#fdf5e6',
      },
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
