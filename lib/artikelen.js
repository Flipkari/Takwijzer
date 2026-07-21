import fs from "fs";
import path from "path";

/**
 * ARTIKELEN — leest content/artikelen/*.mdx.
 * Elk .mdx-bestand exporteert zelf `article` (titel, beschrijving, slug,
 * auteur, datums, hoofdroute, affiliate disclosure) en een default export
 * (de gerenderde MDX-inhoud). Zie content/artikelen/klanten-opvolgen-tools.mdx.
 */

const ARTIKEL_DIR = path.join(process.cwd(), "content", "artikelen");

/** Alle beschikbare slugs, afgeleid van de bestandsnamen. */
export function getAlleSlugs() {
  return fs
    .readdirSync(ARTIKEL_DIR)
    .filter((bestand) => bestand.endsWith(".mdx"))
    .map((bestand) => bestand.replace(/\.mdx$/, ""));
}

/** Eén artikel + inhoud ophalen op basis van de slug. */
export async function getArtikel(slug) {
  try {
    const module = await import(`../content/artikelen/${slug}.mdx`);
    return { article: module.article, Content: module.default };
  } catch {
    return null;
  }
}

/** Alle artikelen, voor lijsten en "gerelateerde gidsen". */
export async function getAlleArtikelen() {
  const slugs = getAlleSlugs();
  const artikelen = await Promise.all(slugs.map((slug) => getArtikel(slug)));
  return artikelen.filter(Boolean);
}

/** Artikelen die dezelfde hoofdroute delen, exclusief het huidige artikel. */
export async function getGerelateerdeArtikelen(mainRoute, huidigeSlug, max = 3) {
  const alle = await getAlleArtikelen();
  return alle
    .filter((a) => a.article.mainRoute === mainRoute && a.article.slug !== huidigeSlug)
    .slice(0, max);
}
