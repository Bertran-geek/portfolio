import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        paper: "#f7f8fc",
        accent: "#6d5dfc",
        cyan: "#38d5c8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px -35px rgba(27, 35, 68, 0.3)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(ellipse at 70% 25%, rgba(109,93,252,.19), transparent 42%), radial-gradient(ellipse at 15% 65%, rgba(56,213,200,.11), transparent 38%)",
      },
    },
  },
  plugins: [],
};

export default config;
