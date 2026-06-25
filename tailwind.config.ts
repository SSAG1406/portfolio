import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E1116",
        "ink-raised": "#161B22",
        "ink-line": "#232A35",
        parchment: "#EDE7DA",
        "parchment-dim": "#A9A296",
        brass: "#B6863C",
        "brass-soft": "#B6863C26",
        wine: "#7A2E3D",
      },
      fontFamily: {
        display: ["var(--font-fraunces)"],
        sans: ["var(--font-plex-sans)"],
        mono: ["var(--font-plex-mono)"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      maxWidth: {
        prose: "72ch",
      },
      keyframes: {
        draw: {
          "0%": { strokeDashoffset: "1400" },
          "100%": { strokeDashoffset: "0" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        draw: "draw 2.4s ease-out forwards",
        rise: "rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        pulseDot: "pulseDot 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
