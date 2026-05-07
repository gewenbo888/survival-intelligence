import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'EB Garamond'", "'Source Han Serif SC'", "Georgia", "serif"],
        body: ["'IBM Plex Sans'", "'Source Han Sans SC'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        bone: {
          50: "#fafaf6",
          100: "#f4f3ec",
          200: "#e8e6d6",
          300: "#cfcbb1",
          400: "#a8a385",
          500: "#787358",
          600: "#55513c",
          700: "#3a3729",
          800: "#22211a",
          900: "#13120e",
          950: "#0a0907",
        },
        copper: {
          400: "#d97a45",
          500: "#bd5d2c",
          600: "#9b4422",
          700: "#7a341c",
        },
        verdigris: {
          400: "#7eb0a4",
          500: "#4f8f80",
          600: "#3a6e62",
          700: "#2c5249",
        },
      },
      animation: {
        "slow-fade": "slowFade 1.4s ease-out both",
        "shimmer":   "shimmer 6s ease-in-out infinite",
      },
      keyframes: {
        slowFade: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
