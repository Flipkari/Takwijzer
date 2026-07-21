/**
 * HOMEPAGE-CONTENT — één bron voor mobiel én desktop.
 * De layouts zijn gescheiden; de teksten niet.
 */
export const HERO = {
  h1Voor: "Welke manier van",
  h1Accent: "online geld verdienen",
  h1Na: "past bij jou?",
  sub: "Er zijn veel wegen, maar jij hebt er maar één nodig. Ontdek rustig welke richting bij jou past en begin daar — stap voor stap, in je eigen tempo.",
  ctaLabel: "Ontdek jouw route",
  ctaHref: "#routekiezer",
  usps: ["Gratis gidsen", "In gewone taal", "Eerst richting, dan actie"],
};

export const ROUTES_INTRO = {
  label: "Zes routes",
  titel: "Eén route is genoeg",
  p1: "Misschien herken je het: je wilt online geld verdienen, maar hoe meer je leest, hoe meer mogelijkheden je ziet. En omdat je je tijd maar één keer kunt besteden, voelt elke keuze zwaar.",
  p2: "Daarom begin je hier niet met alles, maar met één vraag: welke richting past bij jou? Hieronder vind je zes routes om vanuit huis geld te verdienen. Lees waar elke route naartoe leidt en kies er één. De rest mag wachten.",
};

/**
 * DESKTOP-ONLY tekstvariant voor de hero-subtitel en voordelenregel.
 * Bewust GESCHEIDEN van HERO hierboven, zodat de mobiele hero
 * (die rechtstreeks uit HERO leest) exact ongewijzigd blijft.
 * H1, CTA-label en CTA-link blijven gedeeld — alleen deze twee
 * tekstonderdelen wijken op desktop af van mobiel.
 */
export const HERO_DESKTOP = {
  h1Voor: "Geld verdienen",
  h1Accent: "vanuit huis",
  h1Midden: "ontdek welke route",
  h1Na: "bij jou past",
  sub: "Er zijn veel wegen, maar jij hebt er maar één nodig. Ontdek welke richting bij jou past en begin stap voor stap.",
  usps: ["Gratis gidsen", "Stap voor stap", "Eerst richting, dan actie"],
};
