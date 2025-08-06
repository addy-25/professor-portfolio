/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This is essential to scan your components for class names
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

