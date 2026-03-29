import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: "#050505",
          secondary: "#0A0A0A",
        },
        accent: {
          cyan: "#00F0FF",
          purple: "#7A00FF",
          pink: "#FF2E63",
          yellow: "#FFD700",
        },
        text: {
          primary: "#EAEAEA",
          secondary: "#8A8A8A",
        },
      },
      animation: {
        "slide-up": "slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-out": "fade-out 0.5s ease-out forwards",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(0)" },
        },
      },
      fontFamily: {
        sans: ["var(--font-general-sans)", "Inter", "sans-serif"],
        heading: ["var(--font-clash-display)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        handwritten: ["var(--font-caveat)", "cursive"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
