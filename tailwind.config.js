/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./(tabs)/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        spark: {
          bg: "#0d0d12",
          card: "#14141c",
          input: "#0d0d12",
          border: "#22222e",
          muted: "#555568",
          salmon: "#ff6b6b",
          orange: "#ff9f43",
          accent: "#ff7e5f",
        },
      },
    },
  },
  plugins: [],
};
