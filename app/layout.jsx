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
      <body>{children}</body>
    </html>
  );
}
