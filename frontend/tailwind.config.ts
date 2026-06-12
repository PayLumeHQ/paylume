import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0A0A0B",
        surface: "#111214",
        card: "#17191D",
        primary: "#14B6FF",
        secondary: "#7C3AED",
        foreground: "#FFFFFF",
        muted: "#A1A7B3",
      },
      boxShadow: {
        panel: "0 18px 60px rgba(0, 0, 0, 0.32)",
      },
    },
  },
  plugins: [],
};

export default config;
