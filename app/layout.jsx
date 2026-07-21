import "./globals.css";

// Standaard paginatitel en omschrijving — pagina's kunnen dit overschrijven.
export const metadata = {
  metadataBase: new URL("https://takwijzer.nl"),
  title: {
    default: "Takwijzer — Ontdek welke route van online geld verdienen bij jou past",
    template: "%s | Takwijzer",
  },
  description:
    "Gidsen over geld verdienen vanuit huis, stap voor stap uitgelegd. Kies eerst de route die bij jou past en leer die stap voor stap.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <head>
        {/* Alleen de direct noodzakelijke lettertypevarianten vroeg laden
            (rechtopstaand Playfair Display + Inter) — cursief Playfair
            en cursief Inter laden zoals gebruikelijk, pas wanneer nodig. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/playfair-display-latin-wght-normal.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/inter-latin-wght-normal.woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
