/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    colors: {
      sun: "#E3A924",
      forest: "#383D1A",
      stone: "#140F08",
      snow: "#F7F7DF",
      earth: "#261804",
      paper: "#F8F7DF",
    },
    fontFamily: {
      sans: ["helvetica"],
      sheet: ["Fraunces", "Georgia", "serif"],
    },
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
