
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#159b8d",
          light: "#55cfc2",
          dark: "#117c71",
        },
        secondary: "#55cfc2",
        surface: "#f4fafa",
        heading: "#159b8d",
        dark: "#212529",
      },
      fontFamily: {
        sans: ["Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 15px rgba(0, 0, 0, 0.08)",
        hover: "0 8px 25px rgba(0, 0, 0, 0.15)",
      },
      borderRadius: {
        card: "15px",
      },
    },
  },
  plugins: [],
}
