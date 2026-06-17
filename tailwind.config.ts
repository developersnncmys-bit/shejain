import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#dce5ff",
          200: "#b9c8ff",
          300: "#8fa6ff",
          400: "#6a85ff",
          500: "#4d6aff",
          600: "#3b5bff",
          700: "#2543d9",
          800: "#1c33aa",
          900: "#162885",
          950: "#0e1a52",
        },
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(124, 58, 237, 0.08)",
        card: "0 2px 8px -2px rgba(15, 23, 42, 0.04)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
