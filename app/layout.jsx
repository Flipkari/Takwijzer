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
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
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
