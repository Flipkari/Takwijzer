import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import SectieKop from "@/components/SectieKop";
import { COLORS } from "@/design/tokens";

export const metadata = {
  title: "Privacyverklaring",
  description:
    "Hoe Takwijzer omgaat met privacy: welke gegevens we wel en niet verzamelen, en wat je rechten zijn.",
  alternates: { canonical: "/privacy" },
};

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8" style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Privacyverklaring</span>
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

const MAIL = (
  <a href="mailto:Contact@takwijzer.nl" className="underline" style={{ color: COLORS.forest }}>
    Contact@takwijzer.nl
  </a>
);

export default function PrivacyPage() {
  return (
    <div className="w-full" style={{ backgroundColor: COLORS.cream }}>
      <Navigatie />
      <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <Broodkruimel />
        <SectieKop label="Privacyverklaring" titel="Privacyverklaring Takwijzer" als="h1" />
        <p className="font-body text-sm -mt-8 mb-10" style={{ color: COLORS.forest, opacity: 0.55 }}>
          Laatst bijgewerkt: juli 2026
        </p>

        <H2>Wie is verantwoordelijk</H2>
        <P>
          Takwijzer.nl wordt beheerd door <strong>Rizq</strong> (ondernemingsnummer BE 0780.687.276), gevestigd in België.
          Vragen over privacy: {MAIL}.
        </P>

        <H2>Welke gegevens we verzamelen</H2>
        <P>
          Takwijzer verzamelt op dit moment geen persoonsgegevens via formulieren,
          accounts of nieuwsbrieven — die bestaan nu niet op de site.
        </P>
        <P>
          De routekiezer (de korte vragenlijst op de homepage) werkt volledig in je eigen
          browser. Je antwoorden worden nergens naartoe verstuurd of opgeslagen; ze
          verdwijnen zodra je de pagina verlaat.
        </P>

        <H2>Cookies</H2>
        <P>
          Takwijzer plaatst momenteel geen cookies en gebruikt geen trackingtools zoals
          Google Analytics. Mocht dat in de toekomst veranderen (bijvoorbeeld voor
          bezoekersstatistieken), dan werken we deze verklaring bij en vragen we vooraf
          toestemming via een cookiemelding.
        </P>

        <H2>Gegevens via je hostingpartij</H2>
        <P>
          Zoals bij vrijwel elke website houdt de serverpartij mogelijk technische logs
          bij (zoals IP-adres en tijdstip van bezoek) voor beveiliging en
          storingsopsporing. Deze gegevens worden niet door Takwijzer zelf gebruikt of
          gedeeld.
        </P>

        <H2>Jouw rechten</H2>
        <P>
          Je hebt op grond van de AVG het recht op inzage, correctie of verwijdering van
          je gegevens, en het recht om een klacht in te dienen bij de Autoriteit
          Persoonsgegevens. Neem hiervoor contact op via {MAIL}.
        </P>
      </main>
      <Footer />
    </div>
  );
}
