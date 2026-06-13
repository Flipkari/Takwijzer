import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1A2E1A",
          50: "#EAF0EA",
          100: "#C9D8C9",
          900: "#1A2E1A",
        },
        cream: {
          DEFAULT: "#F5F2EB",
          dark: "#EBE6DA",
        },
        sage: {
          DEFAULT: "#7A9E7E",
          light: "#9DBBA0",
          dark: "#5E8062",
        },
        gold: {
          DEFAULT: "#C8913A",
          light: "#E0B061",
          dark: "#A6742A",
        },
        // Aliased to gold for backwards-compat with earlier components.
        amber: {
          DEFAULT: "#C8913A",
          light: "#E0B061",
          dark: "#A6742A",
        },
        charcoal: "#2D2D2D",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        // Kept so older components referencing these tokens still resolve.
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(26, 46, 26, 0.25)",
        "soft-lg": "0 30px 80px -25px rgba(26, 46, 26, 0.35)",
        leaf: "0 6px 20px -8px rgba(122, 158, 126, 0.5)",
        gold: "0 18px 50px -18px rgba(200, 145, 58, 0.55)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
        leaf: {
          "0%, 100%": { transform: "translateY(0) rotate(-6deg)" },
          "50%": { transform: "translateY(-24px) rotate(6deg)" },
        },
        "grain-shift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "30%": { transform: "translate(3%, -8%)" },
          "50%": { transform: "translate(-4%, 6%)" },
          "70%": { transform: "translate(6%, 3%)" },
          "90%": { transform: "translate(-3%, 5%)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-1.5deg)" },
          "50%": { transform: "rotate(1.5deg)" },
        },
      },
      animation: {
        breathe: "breathe 2.5s ease-in-out infinite",
        float: "float 8s ease-in-out infinite",
        leaf: "leaf 10s ease-in-out infinite",
        grain: "grain-shift 8s steps(10) infinite",
        sway: "sway 6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
