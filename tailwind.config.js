/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f5ecd9",
        coffee: {
          50: "#f8f3eb",
          100: "#e8d9bf",
          200: "#c9a87a",
          300: "#a17a4a",
          400: "#7a5230",
          500: "#523620",
          600: "#3a2616",
          700: "#2a1c10",
          800: "#1a110a",
          900: "#0d0805",
        },
        gold: "#c9a35a",
        goldLight: "#e8c989",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "spin-slow": "spin 30s linear infinite",
        marquee: "marquee 40s linear infinite",
        steam: "steam 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        steam: {
          "0%, 100%": { transform: "translateY(0) scale(1)", opacity: "0.4" },
          "50%": { transform: "translateY(-20px) scale(1.2)", opacity: "0.1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
      },
    },
  },
  plugins: [],
};
