import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import SectieKop from "@/components/SectieKop";
import { COLORS, TINTS, SHAPE } from "@/design/tokens";

export const metadata = {
  title: "Contact",
  description:
    "Vraag, correctie of feedback over Takwijzer? Mail naar Contact@takwijzer.nl — we lezen alles zelf.",
  alternates: { canonical: "/contact" },
};

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8" style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Contact</span>
    </nav>
  );
}

export default function ContactPage() {
  return (
    <div className="w-full" style={{ backgroundColor: COLORS.cream }}>
      <Navigatie />
      <main className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <Broodkruimel />
        <SectieKop
          label="Contact"
          titel="Laat iets weten"
          intro="Heb je een vraag over een route, een correctie op een gids, of gewoon feedback? We lezen alles zelf."
          als="h1"
        />

        <div className={`mt-4 p-8 md:p-10 ${SHAPE.radius}`} style={{ backgroundColor: TINTS.sage12 }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
            E-mail
          </p>
          <a
            href="mailto:Contact@takwijzer.nl"
            className="font-display text-2xl md:text-3xl hover:underline"
            style={{ color: COLORS.forest }}
          >
            Contact@takwijzer.nl
          </a>
          <p className="font-body text-sm mt-5 leading-relaxed" style={{ color: COLORS.forest, opacity: 0.65 }}>
            We reageren meestal binnen een paar werkdagen. Geen callcenter, geen wachtrij
            — gewoon een mailtje naar het team.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
