import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563eb",
          green: "#16a34a",
          slate: "#0f172a",
          soft: "#eff6ff"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
