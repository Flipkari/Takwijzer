import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import SectieKop from "@/components/SectieKop";
import { COLORS } from "@/design/tokens";

export const metadata = {
  title: "Over Takwijzer",
  description:
    "Waarom Takwijzer bestaat en hoe de zes routes tot stand kwamen.",
  alternates: { canonical: "/over-ons" },
};

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8" style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Over Takwijzer</span>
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

export default function OverOnsPage() {
  return (
    <div className="w-full" style={{ backgroundColor: COLORS.cream }}>
      <Navigatie />
      <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <Broodkruimel />
        <SectieKop
          label="Over Takwijzer"
          titel="Rust in een luidruchtige wereld"
          als="h1"
        />

        <P>
          Online geld verdienen kan op tientallen manieren. Het probleem is niet dat er
          te weinig informatie is — het is dat er te veel is. De één zweert bij affiliate
          marketing, de ander bij een webshop, weer een ander bij freelancen. Voor je het
          weet probeer je overal een beetje en kom je nergens echt vooruit.
        </P>
        <P>
          Takwijzer brengt geen eindeloze lijst met mogelijkheden, maar zes duidelijke
          routes — met uitleg over wat elke route van je vraagt, wat hij kan opleveren
          en voor wie hij wel of niet geschikt is.
        </P>

        <H2>Wat we wél en niet doen</H2>
        <P>
          We beloven geen snel geld en geen gegarandeerde resultaten — die bestaan niet.
          We laten liever zien wat een route je écht kost aan tijd en geduld, zodat je een
          keuze maakt die bij je past. Eerst richting, dan actie.
        </P>

        <H2>Wie zit erachter</H2>
        <P>
          Takwijzer wordt gemaakt door een klein redactieteam dat gidsen schrijft, uittest
          en up-to-date houdt. Vragen, feedback of een correctie? Mail naar{" "}
          <a href="mailto:Contact@takwijzer.nl" className="underline" style={{ color: COLORS.forest }}>
            Contact@takwijzer.nl
          </a>.
        </P>
      </main>
      <Footer />
    </div>
  );
}
