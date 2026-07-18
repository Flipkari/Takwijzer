import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// Standaard paginatitel en omschrijving — pagina's kunnen dit overschrijven.
export const metadata = {
  metadataBase: new URL("https://takwijzer.nl"),
  title: {
    default: "Takwijzer — Ontdek welke route van online geld verdienen bij jou past",
    template: "%s | Takwijzer",
  },
  description:
    "Rustige, eerlijke gidsen over geld verdienen vanuit huis. Kies eerst de route die bij jou past en leer die stap voor stap.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
