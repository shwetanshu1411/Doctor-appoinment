/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
      primary:"#sf6FFF"
      },
      gridTemplateColumns:{
        'auto-fit': 'repeat(auto-fit, minmax(150px, 1fr)) ',
      }
    },
  },
  plugins: [],
}

