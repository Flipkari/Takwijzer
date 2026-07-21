import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";
import Broodkruimel from "@/components/artikelen/Broodkruimel";
import AuteursBlok from "@/components/artikelen/AuteursBlok";
import GerelateerdeGidsen from "@/components/artikelen/GerelateerdeGidsen";
import { COLORS } from "@/design/tokens";

/**
 * ARTIKELTEMPLATE — gedeelde omlijsting voor elk gemigreerd artikel.
 * Navigatie en Footer staan buiten <main>; er is precies één H1 (de
 * artikeltitel) en precies één <main>.
 */
export default function ArtikelTemplate({ article, hoofdroute, gerelateerd, children }) {
  const trail = [
    { label: "Home", href: "/" },
    hoofdroute ? { label: hoofdroute.titel, href: hoofdroute.href } : null,
    { label: article.title },
  ].filter(Boolean);

  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: COLORS.cream }}>
      <Navigatie />

      <main>
        <article className="max-w-[780px] mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-24">
          {/* Kop-blok: breadcrumb, routecontext, H1 en auteur vormen samen één geheel,
              met een zachte goudtint op de achtergrond — geen kaart, geen banner. */}
          <div
            className="mb-12 md:mb-14 pb-8 md:pb-10 -mx-1 px-1 rounded-2xl"
            style={{
              background: `linear-gradient(180deg, ${COLORS.gold}12 0%, transparent 75%)`,
            }}
          >
            <Broodkruimel trail={trail} />

            {hoofdroute && (
              <a
                href={hoofdroute.href}
                className="inline-block font-body text-xs font-semibold uppercase tracking-widest mb-4 hover:underline"
                // Donkerdere goudtint (i.p.v. COLORS.gold) — het standaard goud
                // haalt op deze cream-achtergrond geen WCAG AA-contrast (2,48:1).
                style={{ color: "#82692d" }}
              >
                Onderdeel van: {hoofdroute.titel}
              </a>
            )}

            <h1
              className="font-display leading-[1.15] mb-3"
              style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              {article.title}
            </h1>

            <AuteursBlok
              author={article.author}
              publishedAt={article.publishedAt}
              updatedAt={article.updatedAt}
            />
          </div>

          {children}

          <GerelateerdeGidsen gerelateerd={gerelateerd} hoofdroute={hoofdroute} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
