/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:  "#378ADD",
          green: "#1D9E75",
          amber: "#EF9F27",
          coral: "#D85A30",
        }
      }
    }
  },
  plugins: [],
}