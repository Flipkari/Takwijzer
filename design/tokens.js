/**
 * TAKWIJZER DESIGN TOKENS
 * ------------------------------------------------------------------
 * Alle vaste ontwerp-waarden van Takwijzer op ÉÉN plek.
 * Wil je ooit een kleur, lettertype of ronding aanpassen?
 * Dan doe je dat hier — en de hele site verandert mee.
 * ------------------------------------------------------------------
 */

export const COLORS = {
  forest: "#1A2E1A", // hoofdkleur: tekst, donkere vlakken
  cream: "#F5F2EB",  // basisachtergrond
  sage: "#7A9E7E",   // zacht groen: accenten, subtiele elementen
  gold: "#C8913A",   // goud: CTA's, labels, highlights
  beige: "#EDE7D9",  // secundaire achtergrond (blokken, secties)
  terra: "#B3562E",  // gedempt terracotta: ALLEEN voor waarschuwingen
  tak: "#C4B89B",    // organische tak/route (blueprint juli 2026)
};

// Doorzichtige tinten van de hoofdkleuren — voor achtergronden en randen.
// Eén keer definiëren voorkomt tien nét-verschillende varianten in de code.
export const TINTS = {
  sage12: "rgba(122,158,126,0.12)",
  sage18: "rgba(122,158,126,0.18)",
  sage35: "rgba(122,158,126,0.35)",
  gold10: "rgba(200,145,58,0.10)",
  gold15: "rgba(200,145,58,0.15)",
  gold20: "rgba(200,145,58,0.20)",
  terra10: "rgba(179,86,46,0.10)",
  forest08: "rgba(26,46,26,0.08)",
  forest10: "rgba(26,46,26,0.10)",
  forest15: "rgba(26,46,26,0.15)",
};

// Typografie: Playfair Display voor koppen, Inter voor lopende tekst.
// In het echte Next.js-project laden we deze via next/font (sneller),
// maar de klassen .font-display en .font-body blijven overal gelijk.
export const FONT_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
  .font-display { font-family: 'Playfair Display', serif; }
  .font-body { font-family: 'Inter', sans-serif; }
`;

// Vaste maatvoering — zodat elke kaart en elk blok dezelfde "handtekening" heeft.
export const SHAPE = {
  radius: "rounded-2xl",       // standaard ronding voor blokken en kaarten
  radiusSmall: "rounded-xl",   // kleinere ronding voor knoppen en items
  shadow: "0 8px 30px rgba(26,46,26,0.08)", // zachte standaardschaduw
};

// Standaard scroll-animatie — overal dezelfde rustige fade-in.
export const FADE_IN = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5 },
};
