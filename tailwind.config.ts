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
        paper: "#faf8f5",
        accent: "#b4532a",
        cyan: "#f0a477",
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
          "radial-gradient(ellipse at 76% 24%, rgba(196,112,65,.14), transparent 42%), radial-gradient(ellipse at 12% 72%, rgba(235,190,154,.2), transparent 38%)",
      },
    },
  },
  plugins: [],
};

export default config;
