import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import HomeTop from "@/components/home/HomeTop";
import WaaromRichting from "@/components/home/WaaromRichting";
import HoeHetWerkt from "@/components/home/HoeHetWerkt";
import Routekiezer from "@/components/home/Routekiezer";
import FAQ from "@/components/home/FAQ";
import SlotCTA from "@/components/home/SlotCTA";
import { FAQS } from "@/lib/faq";

/**
 * HOMEPAGE — server component.
 * Hier staan de paginatitel/omschrijving voor Google en het
 * FAQ-schema (JSON-LD). De secties zelf zijn client components
 * vanwege de animaties en interactie.
 */

export const metadata = {
  title: "Geld verdienen vanuit huis? Ontdek welke route bij jou past",
  description:
    "Er zijn veel manieren van online geld verdienen — jij hebt er maar één nodig. Vergelijk zes manieren van online geld verdienen en ontdek waar jij het beste kunt beginnen.",
  alternates: { canonical: "/" },
};

// FAQ-schema: vertelt Google dat dit vragen en antwoorden zijn,
// gegenereerd uit dezelfde bron als de zichtbare FAQ-sectie.
function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
      <div className="w-full" style={{ backgroundColor: "#F5F2EB" }}>
        <Navigatie desktopHome />
        <main>
          <HomeTop />
          <WaaromRichting />
          <HoeHetWerkt />
          <Routekiezer />
          <FAQ />
          <SlotCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}
