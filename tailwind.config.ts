import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        ember: "#eb5d3f",
        emberDeep: "#c7482e",
        dusk: "#102137",
        mist: "#edf1f7",
        sand: "#f7f3ed",
        pine: "#0f766e"
      },
      fontFamily: {
        sans: ["Aptos", "Segoe UI", "Trebuchet MS", "sans-serif"],
        display: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      boxShadow: {
        panel: "0 22px 60px rgba(15, 23, 42, 0.12)",
        soft: "0 14px 35px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(235, 93, 63, 0.22), transparent 32%), radial-gradient(circle at 85% 20%, rgba(15, 118, 110, 0.16), transparent 22%), linear-gradient(135deg, rgba(16, 33, 55, 1) 0%, rgba(14, 25, 42, 1) 56%, rgba(20, 30, 46, 1) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
