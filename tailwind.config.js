/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50:  "#fff8ed",
          100: "#ffefd4",
          200: "#ffdba8",
          300: "#ffc071",
          400: "#ff9a38",
          500: "#ff7b10",
          600: "#f05f06",
          700: "#c74607",
          800: "#9e380e",
          900: "#7f300f",
        },
        herb: {
          50:  "#f2fbf4",
          100: "#e0f5e5",
          200: "#c3eacc",
          300: "#95d8a5",
          400: "#60be76",
          500: "#3ba254",
          600: "#2b8341",
          700: "#256836",
          800: "#22532e",
          900: "#1d4527",
        },
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;