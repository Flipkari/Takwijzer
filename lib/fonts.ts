import { Inter, Playfair_Display } from "next/font/google";

/**
 * Body typeface — Inter (400/500/600).
 * Exposed as the CSS variable --font-inter and mapped to font-inter in Tailwind.
 */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Display typeface — Playfair Display (500/600/700 + italic).
 * Exposed as the CSS variable --font-playfair and mapped to font-playfair.
 */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
