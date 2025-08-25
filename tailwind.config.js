/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      container: { center: true, padding: "1rem", screens: { lg: "1024px" } },
      boxShadow: { card: "0 10px 30px -12px rgba(0,0,0,0.15)" },
      colors: {
        brand: { DEFAULT: "#111827", accent: "#10B981" },
      },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
    },
  },
  plugins: [],
};
