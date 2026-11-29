import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mint: "#A8E6CF",
        forest: "#174c3f",
        blush: "#F7C6CF",
        ink: "#2B2F33",
        mist: "#F3F5F6",
      },
      fontFamily: { sans: ["Be Vietnam Pro", "Arial", "sans-serif"] },
      borderRadius: { panel: "20px" },
      boxShadow: { soft: "0 8px 32px #143a2e0d" },
    },
  },
  plugins: [],
} satisfies Config;
