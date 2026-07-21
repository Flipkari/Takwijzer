import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import SectieKop from "@/components/SectieKop";
import { COLORS } from "@/design/tokens";

export const metadata = {
  title: "Disclaimer",
  description:
    "Takwijzer geeft algemene, educatieve informatie over online geld verdienen — geen financieel advies en geen gegarandeerd resultaat.",
  alternates: { canonical: "/disclaimer" },
};

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8" style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Disclaimer</span>
    </nav>
  );
}

function P({ children }) {
  return (
    <p className="font-body text-base leading-relaxed mb-6" style={{ color: COLORS.forest, opacity: 0.85 }}>
      {children}
    </p>
  );
}

function H2({ children }) {
  return (
    <h2 className="font-display mt-12 mb-4" style={{ color: COLORS.forest, fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)" }}>
      {children}
    </h2>
  );
}

export default function DisclaimerPage() {
  return (
    <div className="w-full" style={{ backgroundColor: COLORS.cream }}>
      <Navigatie />
      <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <Broodkruimel />
        <SectieKop label="Disclaimer" titel="Disclaimer" als="h1" />

        <P>
          De informatie op Takwijzer.nl is bedoeld als algemene, educatieve informatie
          over manieren om online inkomen op te bouwen. Het is geen financieel, fiscaal of
          juridisch advies.
        </P>

        <H2>Geen gegarandeerd resultaat</H2>
        <P>
          Elke route (e-commerce, affiliate marketing, bloggen &amp; SEO, freelancen,
          digitale producten, apps &amp; AI) vraagt tijd, inzet en geduld. Resultaten
          verschillen sterk per persoon en situatie. Takwijzer garandeert geen inkomen,
          omzet of ander financieel resultaat.
        </P>

        <H2>Zorgvuldigheid, geen garantie</H2>
        <P>
          We doen ons best om informatie actueel en correct te houden, maar kunnen niet
          garanderen dat alles te allen tijde volledig juist of up-to-date is. Zie je een
          fout?{" "}
          <a href="mailto:Contact@takwijzer.nl" className="underline" style={{ color: COLORS.forest }}>
            Laat het weten
          </a>
          , dan passen we het aan.
        </P>

        <H2>Externe links en aanbevelingen</H2>
        <P>
          Takwijzer kan in de toekomst tools, diensten of producten van derden noemen of
          ernaar doorlinken (inclusief eventuele affiliate-links waarvoor we een commissie
          kunnen ontvangen). Als we een aanbieder of product noemen, gebeurt dat op basis
          van eigen redactionele keuzes — nooit alleen omdat het geld oplevert. We zijn
          niet verantwoordelijk voor de inhoud of dienstverlening van externe partijen.
        </P>

        <H2>Eigen verantwoordelijkheid</H2>
        <P>
          Beslissingen die je neemt op basis van informatie op deze site zijn je eigen
          verantwoordelijkheid.
        </P>
      </main>
      <Footer />
    </div>
  );
}
