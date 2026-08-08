import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Pretendard Variable", "Pretendard", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          900: "#4c1d95",
          DEFAULT: "#7c3aed",
        },
        accent: {
          100: "#ffe4e6",
          500: "#f43f5e",
          600: "#ed234b",
          700: "#be123c",
          DEFAULT: "#ed234b",
        },
        ink: "#111111",
      },
      boxShadow: {
        brand: "0 16px 40px rgba(124, 58, 237, 0.20)",
        card: "0 8px 30px rgba(17, 17, 17, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
