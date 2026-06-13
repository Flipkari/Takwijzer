import type { Metadata, Viewport } from "next";
import "./globals.css";
import { poppins, playfair } from "@/lib/fonts";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GrainOverlay } from "@/components/GrainOverlay";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

const siteName = "Takwijzer";
const description =
  "Er zijn veel manieren om online geld te verdienen, en AI maakt ze toegankelijker dan ooit. Takwijzer geeft je een helder, eerlijk overzicht van tien online richtingen — zodat je ontdekt welke het beste bij jou past.";

export const metadata: Metadata = {
  metadataBase: new URL("https://takwijzer.nl"),
  title: {
    default: "Takwijzer — Ontdek jouw weg naar online inkomen",
    template: "%s · Takwijzer",
  },
  description,
  keywords: [
    "online geld verdienen",
    "thuiswerken",
    "affiliate marketing",
    "freelancen",
    "e-commerce",
    "passief inkomen",
    "Takwijzer",
  ],
  authors: [{ name: "Takwijzer" }],
  openGraph: {
    title: "Takwijzer — Ontdek jouw weg naar online inkomen",
    description,
    type: "website",
    locale: "nl_NL",
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Takwijzer — Ontdek jouw weg naar online inkomen",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F5F2EB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="relative min-h-screen bg-cream antialiased">
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        <GrainOverlay />
        <a
          href="#hoofdinhoud"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-cream"
        >
          Naar hoofdinhoud
        </a>
        <Navbar />
        <main id="hoofdinhoud">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
