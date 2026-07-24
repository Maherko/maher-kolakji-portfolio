import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "hsl(var(--ink))",
        paper: "hsl(var(--paper))",
        muted: "hsl(var(--muted))",
        line: "hsl(var(--line))",
        accent: "hsl(var(--accent))",
        "accent-ink": "hsl(var(--accent-ink))",
      },
      boxShadow: { card: "0 20px 60px -36px hsl(var(--shadow) / .5)" },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        arabic: ["Tahoma", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
