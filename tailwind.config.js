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
    extend: {
      keyframes: {
        change: {
          "0%": { "background-image": "url('../images/Gaihop.png')" },
          "10%": { "background-image": "url('../images/Moonshine.png')" },
          "20%": { "background-image": "url('../images/Hopper.png')" },
          "30%": { "background-image": "url('../images/Tankatanka.png')" },
          "40%": { "background-image": "url('../images/Bubbla.png')" },
          "50%": { "background-image": "url('../images/Karpt2.png')" },
          "60%": { "background-image": "url('../images/Svart.png')" },
          "70%": { "background-image": "url('../images/Fricktion.png')" },
          "80%": { "background-image": "url('../images/Peaceretreat.png')" },
          "90%": { "background-image": "url('../images/Speciellt.png')" },
          "100%": { "background-image": "url('../images/Extra.png')" },
        },
      },
      animation: {
        slideshow: "change 40s linear infinite",
      },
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
