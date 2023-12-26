/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    colors: {
      sun: "#E3A924",
      forest: "#3F441E",
      stone: "#140F08",
      snow: "#F7F7DF",
    },
    fontFamily: {
      sans: ["helvetica"],
    },
    extend: {},
    screens: {
      sm: "320px",
      md: "768px",
      lg: "1024px",
      xl: "1440px",
      "2xl": "1920px",
    },
  },
  plugins: [],
};
