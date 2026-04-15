/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#c9a87c',
          light: '#e0c99a',
          dark: '#a07848',
        },
        cream: {
          DEFAULT: '#f5efe6',
          dark: '#ede4d6',
        },
        dark: {
          DEFAULT: '#1a1610',
          200: '#221e18',
          300: '#2e2820',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
        script: ['Great Vibes', 'cursive'],
      },
    },
  },
  plugins: [],
};
