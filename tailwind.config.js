/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"]
      },
      colors: {
        night: {
          950: "#060608",
          900: "#0d0d12",
          850: "#121219",
          800: "#181820"
        },
        wine: {
          700: "#7f1d3a",
          600: "#9f2348",
          500: "#bc2f55"
        },
        plum: {
          700: "#3b1d4f",
          600: "#4d2a69"
        }
      },
      boxShadow: {
        glow: "0 18px 60px rgba(159, 35, 72, 0.22)",
        soft: "0 18px 50px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "cinema-radial":
          "radial-gradient(circle at 18% 20%, rgba(159, 35, 72, 0.28), transparent 28%), radial-gradient(circle at 82% 10%, rgba(77, 42, 105, 0.26), transparent 30%)"
      }
    }
  },
  plugins: []
};
