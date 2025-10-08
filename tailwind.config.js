/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./public/**/*.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // file React + docs
    "./src/**/*.{css,scss}", // nếu có CSS Modules / SCSS
    "./src/**/*.{mjs,cjs}", // nếu có config phụ
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1d4ed8",
        secondary: "#9333ea",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
