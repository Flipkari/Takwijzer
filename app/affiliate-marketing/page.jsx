import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import AffiliateArtikel from "@/components/routes/AffiliateArtikel";

/**
 * AFFILIATE MARKETING — routepagina (server component).
 * Paginatitel en omschrijving voor Google; het artikel zelf is
 * een client component vanwege animaties en de slimme inhoudsopgave.
 */

export const metadata = {
  title: "Affiliate marketing uitgelegd: hoe het werkt voor beginners",
  description:
    "Affiliate marketing rustig uitgelegd: hoe het werkt, welke soorten commissies er bestaan en hoe je affiliateprogramma's kiest waar je zelf achter staat.",
  alternates: { canonical: "/affiliate-marketing" },
};

export default function AffiliateMarketingPagina() {
  return (
    <div className="w-full">
      <Navigatie />
      <main>
        <AffiliateArtikel />
      </main>
      <Footer />
    </div>
  );
}
