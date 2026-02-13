/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0077BE', // Ocean Blue
        secondary: '#003D5B', // Navy
        accent: '#00B4D8', // Sky Blue
        background: '#F8F9FA', // Light Gray
        text: '#212529', // Dark Gray
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
