/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./assets/js/**/*.js"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2.5rem", xl: "3.5rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0E1D46",
          950: "#060B16",
          900: "#0B1426",
          850: "#0D1733",
          800: "#0E1D46",
          700: "#182A57",
          600: "#243766",
          500: "#33477A",
        },
        ivory: {
          DEFAULT: "#F7F4EC",
          50: "#FBFAF4",
          100: "#F7F4EC",
          200: "#EFEADC",
          300: "#E4DDC9",
        },
        gold: {
          DEFAULT: "#B79768",
          200: "#E4D4B4",
          300: "#D8C29A",
          400: "#C7AC83",
          500: "#B79768",
          600: "#9C7E52",
          700: "#7E6540",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Bodoni Moda", "Georgia", "serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
        wide2: "0.16em",
      },
      maxWidth: {
        prose2: "62ch",
        "screen-3xl": "1600px",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        soft: "0 18px 50px -28px rgba(11, 20, 38, 0.35)",
        lift: "0 30px 70px -34px rgba(11, 20, 38, 0.55)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "scroll-cue": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(14px)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both",
        marquee: "marquee 38s linear infinite",
        "scroll-cue": "scroll-cue 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
