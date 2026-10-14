// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{ts,js,ts,jsx,tsx}",
    "./components/**/*.{ts,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        textColor: "var(--textColor)",
        textColor2: "var(--textColor2)",
        textColor3: "var(--textColor3)",
        highlights: "var(--highlights)",
        background: "var(--background)", // якщо захочеш bg-[background]
      },
      fontFamily: {
        lengineer: "var(--font-lengineer)",
        edu: "var(--font-edu)",
        manrope: "var(--font-manrope)",
        coral: "Coral Pixels, sans-serif",
        geist: "var(--font-geist)",
      },
    },
  },
  plugins: [],
};
