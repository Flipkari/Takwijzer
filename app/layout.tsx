import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, playfair } from "@/lib/fonts";
import LenisProvider from "@/components/ui/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";

const description =
  "Ontdek eerlijke manieren om geld te verdienen vanuit huis. 8 bewezen methoden, gratis gidsen, geen hype.";

export const metadata: Metadata = {
  metadataBase: new URL("https://takwijzer.nl"),
  title: "Takwijzer — Vind jouw tak naar online inkomen",
  description,
  keywords: [
    "online geld verdienen",
    "thuiswerken",
    "affiliate marketing",
    "freelancen",
    "passief inkomen",
    "Takwijzer",
  ],
  authors: [{ name: "Takwijzer" }],
  openGraph: {
    title: "Takwijzer — Vind jouw tak naar online inkomen",
    description,
    type: "website",
    locale: "nl_NL",
    siteName: "Takwijzer",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Takwijzer — Vind jouw tak naar online inkomen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Takwijzer — Vind jouw tak naar online inkomen",
    description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1A2E1A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${playfair.variable}`}>
      <body className="relative min-h-screen bg-forest font-inter text-cream antialiased">
        <a
          href="#hoofdinhoud"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-forest"
        >
          Naar hoofdinhoud
        </a>

        <CustomCursor />

        {/* Subtiele korrel-/ruisoverlay */}
        <div
          aria-hidden
          className="bg-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.035] mix-blend-overlay"
        />

        <LenisProvider>
          <main id="hoofdinhoud">{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
