import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["DM Serif Display", "serif"],
        sans: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#0a0c0f",
          2: "#111318",
          3: "#181c24",
          surface: "#1e2330",
        },
        border: "#2a3045",
        accent: {
          DEFAULT: "#4f8ef7",
          2: "#7c3aed",
          3: "#06d6a0",
          gold: "#f5c842",
        },
        text: {
          DEFAULT: "#e8eaf0",
          2: "#9aa3b8",
          3: "#5a6480",
        },
      },
      animation: {
        "grid-move": "gridMove 20s linear infinite",
        "pulse-dot": "pulseDot 2s ease infinite",
        "fade-up": "fadeUp 0.8s ease both",
      },
      keyframes: {
        gridMove: {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(60px)" },
        },
        pulseDot: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.8)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
