/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0A0A0A",
          card: "#121212",
          surface: "#1A1A1A",
          border: "#2A2A2A",
          muted: "#6B6B6B",
          text: "#F5E6DC",
          accent: "#FF7A20",
        },
      },
      borderRadius: {
        card: "20px",
        input: "10px",
      },
    },
  },
  plugins: [],
};