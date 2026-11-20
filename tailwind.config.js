/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        itgamNavy: "#1B396A",
        itgamDark: "#0f2347",
        itgamEmerald: "#0d6e52"
      }
    }
  },
  plugins: []
};
