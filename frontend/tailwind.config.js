/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Circular', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
      },
      colors: {
        airbnb: '#FF385C',
        'airbnb-dark': '#D43052',
        'airbnb-light': '#FFF8F6',
      },
    },
  },
  plugins: [],
};
