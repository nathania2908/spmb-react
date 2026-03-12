/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1E3A5F',
        'secondary': '#5A769C',
        'accent': '#FEA756',
        'success': '#48865D',
        'alert': '#D90368',
        'background': '#F0F4F8',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}