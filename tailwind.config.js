/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F2",
        ink: "#20231F",
        olive: "#788B58",
        oliveDark: "#596B3D",
        sand: "#E9E7E0",
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
