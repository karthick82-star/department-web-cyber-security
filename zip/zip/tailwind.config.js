/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"EB Garamond"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#2078CF',
          dark: '#0E4EB2',
        },
        navy: {
          DEFAULT: '#011F65',
          dark: '#020C47',
          deep: '#000521',
        },
      },
    },
  },
  plugins: [],
};
