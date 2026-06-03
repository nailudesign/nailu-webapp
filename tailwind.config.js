/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pop: {
          sand: '#EDD9BE',
          peach: '#FAC1B5',
          mauve: '#C59FBE',
          pink: '#F283AE',
          teal: '#98B8B9',
          olive: '#C6C870'
        }
      }
    },
  },
  plugins: [],
}