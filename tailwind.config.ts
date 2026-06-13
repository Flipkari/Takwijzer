import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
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
        amber: {
          DEFAULT: "#C8913A",
          light: "#E0B061",
          dark: "#A6742A",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(26, 46, 26, 0.25)",
        "soft-lg": "0 30px 80px -25px rgba(26, 46, 26, 0.35)",
        leaf: "0 6px 20px -8px rgba(122, 158, 126, 0.5)",
      },
      keyframes: {
        sway: {
          "0%, 100%": { transform: "rotate(-1.5deg)" },
          "50%": { transform: "rotate(1.5deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "grain-shift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "30%": { transform: "translate(3%, -8%)" },
          "50%": { transform: "translate(-4%, 6%)" },
          "70%": { transform: "translate(6%, 3%)" },
          "90%": { transform: "translate(-3%, 5%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-12px) translateX(4px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        blob: {
          "0%, 100%": { borderRadius: "42% 58% 56% 44% / 48% 42% 58% 52%" },
          "33%": { borderRadius: "62% 38% 40% 60% / 56% 58% 42% 44%" },
          "66%": { borderRadius: "40% 60% 62% 38% / 42% 52% 48% 58%" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        sway: "sway 6s ease-in-out infinite",
        "fade-up": "fade-up 0.8s ease-out forwards",
        grain: "grain-shift 8s steps(10) infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        blob: "blob 14s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin-slow 22s linear infinite",
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
