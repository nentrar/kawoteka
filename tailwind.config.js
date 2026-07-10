/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{njk,html,md}"],
  theme: {
    extend: {
      colors: {
        ink: "#211913",
        coffee: {
          DEFAULT: "#6F4E37",
          dark: "#4A3223",
          light: "#8C6A4E"
        },
        cream: {
          DEFAULT: "#F7F1E6",
          card: "#EFE2CB"
        },
        gold: {
          DEFAULT: "#B8863C",
          light: "#D6A85E"
        },
        forest: "#33473F"
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        widest2: "0.22em"
      }
    }
  },
  plugins: []
};
