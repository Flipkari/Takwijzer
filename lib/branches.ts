import type { Branch } from "@/types";

/**
 * De acht takken van Takwijzer — elke tak is een eerlijke route naar
 * online inkomen. Volgorde komt overeen met de index 01–08.
 */
export const branches: Branch[] = [
  {
    slug: "affiliate-marketing",
    index: 1,
    name: "Affiliate Marketing",
    tagline: "Verdien door producten aan te bevelen die je echt vertrouwt.",
    difficulty: "Beginner",
    income: { min: 500, max: 5000 },
    timeToIncome: "2–4 maanden",
    intro:
      "Affiliate marketing draait om vertrouwen. Je beveelt producten of diensten aan via je eigen kanaal en ontvangt een commissie wanneer iemand via jouw link koopt. Geen voorraad, geen klantenservice — alleen eerlijke aanbevelingen die waarde toevoegen.",
    steps: [
      "Kies een onderwerp waar je oprecht enthousiast over bent.",
      "Sluit je aan bij een affiliate-netwerk of partnerprogramma.",
      "Maak content die een echt probleem oplost.",
      "Plaats je affiliate-links natuurlijk en transparant.",
      "Analyseer wat werkt en verdubbel daarop.",
    ],
    pros: [
      "Lage opstartkosten en geen eigen product nodig.",
      "Schaalt mee zonder extra werk per verkoop.",
      "Werkt vanuit elk kanaal: blog, nieuwsbrief of video.",
    ],
    cons: [
      "Het kost tijd om vertrouwen en verkeer op te bouwen.",
      "Je bent afhankelijk van de voorwaarden van partners.",
    ],
    bestFor: "Mensen die graag schrijven, vergelijken en eerlijk adviseren.",
    accent: "#C8913A",
  },
  {
    slug: "seo-bloggen",
    index: 2,
    name: "SEO & Bloggen",
    tagline: "Bouw een tuin van content die jaren blijft groeien.",
    difficulty: "Gemiddeld",
    income: { min: 200, max: 3000 },
    timeToIncome: "4–8 maanden",
    intro:
      "Een blog is een lange-termijninvestering. Met goede zoekmachineoptimalisatie trekt elk artikel maandenlang bezoekers aan — gratis. Het is geduldig werk, maar de content die je vandaag plant, oogst je nog jaren later.",
    steps: [
      "Onderzoek waar jouw doelgroep naar zoekt.",
      "Schrijf het beste artikel over dat onderwerp.",
      "Optimaliseer titel, structuur en interne links.",
      "Verdien aan advertenties, affiliates of eigen producten.",
      "Herhaal en bouw autoriteit op.",
    ],
    pros: [
      "Verkeer dat passief blijft binnenkomen.",
      "Volledige creatieve controle over je merk.",
      "Combineert perfect met andere takken.",
    ],
    cons: [
      "Resultaten laten maanden op zich wachten.",
      "Vereist consistentie en wat technische kennis.",
    ],
    bestFor: "Schrijvers met geduld die houden van diepgang.",
    accent: "#7A9E7E",
  },
  {
    slug: "freelancen",
    index: 3,
    name: "Freelancen",
    tagline: "Ruil je vaardigheden direct in voor inkomen.",
    difficulty: "Beginner",
    income: { min: 800, max: 4000 },
    timeToIncome: "2–6 weken",
    intro:
      "Freelancen is de snelste route naar je eerste online euro. Je biedt een vaardigheid aan — schrijven, ontwerpen, programmeren, vertalen — en wordt direct betaald voor je tijd. Geen wachten op verkeer; je waarde is meteen tastbaar.",
    steps: [
      "Bepaal welke vaardigheid je kunt aanbieden.",
      "Maak een klein, sterk portfolio.",
      "Vind je eerste klanten via platforms of je netwerk.",
      "Lever uitstekend werk en vraag om aanbevelingen.",
      "Verhoog je tarief naarmate je expertise groeit.",
    ],
    pros: [
      "Snel je eerste inkomsten.",
      "Geen opstartkosten — je vaardigheid is je kapitaal.",
      "Volledige vrijheid in projecten en planning.",
    ],
    cons: [
      "Inkomen is gekoppeld aan gewerkte uren.",
      "Je moet zelf klanten blijven werven.",
    ],
    bestFor: "Mensen met een concrete vaardigheid die snel willen starten.",
    accent: "#9DBBA0",
  },
  {
    slug: "digitale-producten",
    index: 4,
    name: "Digitale Producten",
    tagline: "Maak het één keer, verkoop het oneindig.",
    difficulty: "Gemiddeld",
    income: { min: 300, max: 5000 },
    timeToIncome: "3–6 maanden",
    intro:
      "Een e-book, sjabloon, cursus of preset: digitale producten maak je één keer en verkoop je daarna telkens opnieuw. Het is de zuiverste vorm van schaalbaar inkomen — jouw kennis verpakt in iets dat 24/7 voor je werkt.",
    steps: [
      "Identificeer een probleem dat jij kunt oplossen.",
      "Maak een product dat dat probleem wegneemt.",
      "Bouw een eenvoudige verkooppagina.",
      "Lanceer naar een klein, warm publiek.",
      "Verbeter op basis van feedback en schaal op.",
    ],
    pros: [
      "Hoge marges en volledig schaalbaar.",
      "Versterkt je autoriteit in een niche.",
      "Werkt door terwijl jij slaapt.",
    ],
    cons: [
      "Vereist een publiek of marketing om te verkopen.",
      "De eerste versie maken kost tijd en moeite.",
    ],
    bestFor: "Makers die hun kennis willen verpakken en schalen.",
    accent: "#C8913A",
  },
  {
    slug: "ai-automatisering",
    index: 5,
    name: "AI & Automatisering",
    tagline: "Laat slimme systemen het werk voor je doen.",
    difficulty: "Gemiddeld",
    income: { min: 400, max: 6000 },
    timeToIncome: "2–5 maanden",
    intro:
      "AI heeft de drempel verlaagd voor wie processen wil automatiseren. Je bouwt workflows, content-systemen of diensten die met AI sneller en goedkoper werken — voor jezelf of voor klanten die dat zelf nog niet kunnen.",
    steps: [
      "Leer de belangrijkste AI-tools écht kennen.",
      "Zoek een taak die veel tijd kost en repetitief is.",
      "Bouw een workflow die dat automatiseert.",
      "Bied dit aan als dienst of product.",
      "Schaal door processen te hergebruiken.",
    ],
    pros: [
      "Een snelgroeiende markt met veel vraag.",
      "Combineert met bijna elke andere tak.",
      "Je bouwt waardevolle, toekomstbestendige kennis op.",
    ],
    cons: [
      "Het landschap verandert razendsnel.",
      "Vereist nieuwsgierigheid en blijven leren.",
    ],
    bestFor: "Probleemoplossers die houden van slimme systemen.",
    accent: "#7A9E7E",
  },
  {
    slug: "youtube-content",
    index: 6,
    name: "YouTube & Content",
    tagline: "Bouw een publiek dat met je meegroeit.",
    difficulty: "Gemiddeld",
    income: { min: 100, max: 8000 },
    timeToIncome: "6–12 maanden",
    intro:
      "Video bouwt een diepere band dan welk ander medium ook. Met YouTube of korte content creëer je een publiek dat je vertrouwt — en dat publiek verzilver je via advertenties, sponsors, eigen producten en affiliates tegelijk.",
    steps: [
      "Kies een onderwerp dat je lang kunt volhouden.",
      "Publiceer consistent, leer van elke video.",
      "Verbeter je verhaal, beeld en geluid stap voor stap.",
      "Bouw meerdere inkomstenstromen op je kanaal.",
      "Groei door wat aanslaat te herhalen.",
    ],
    pros: [
      "Enorm verdienpotentieel op de lange termijn.",
      "Sterke band met een trouw publiek.",
      "Eén video kan jarenlang blijven presteren.",
    ],
    cons: [
      "Lange aanloop voordat het rendeert.",
      "Vereist doorzettingsvermogen en zichtbaarheid.",
    ],
    bestFor: "Mensen die graag vertellen en op de lange termijn bouwen.",
    accent: "#E0B061",
  },
  {
    slug: "e-mailmarketing",
    index: 7,
    name: "E-mailmarketing",
    tagline: "Bezit je publiek in plaats van het te huren.",
    difficulty: "Gevorderd",
    income: { min: 500, max: 10000 },
    timeToIncome: "4–9 maanden",
    intro:
      "Je e-maillijst is het enige publiek dat je echt bezit. Geen algoritme dat ertussen zit. Met een doordachte lijst en eerlijke e-mails bouw je een directe lijn naar mensen die jou vertrouwen — en dat is het meest waardevolle bezit online.",
    steps: [
      "Bied iets waardevols aan in ruil voor een e-mailadres.",
      "Verstuur consistent waardevolle e-mails.",
      "Bouw een relatie op vóórdat je iets aanbiedt.",
      "Introduceer producten of aanbevelingen die passen.",
      "Optimaliseer op basis van wat je publiek opent en klikt.",
    ],
    pros: [
      "Het hoogste rendement per contact.",
      "Volledig onafhankelijk van algoritmes.",
      "Een bezit dat in waarde blijft groeien.",
    ],
    cons: [
      "Je hebt eerst een bron van aanmeldingen nodig.",
      "Vereist strategie en consistentie.",
    ],
    bestFor: "Strategische denkers die op relaties bouwen.",
    accent: "#C8913A",
  },
  {
    slug: "dropshipping",
    index: 8,
    name: "Dropshipping",
    tagline: "Verkoop producten zonder eigen voorraad.",
    difficulty: "Gevorderd",
    income: { min: 200, max: 4000 },
    timeToIncome: "3–6 maanden",
    intro:
      "Bij dropshipping verkoop je producten die pas worden ingekocht zodra een klant bestelt. Je hoeft geen voorraad aan te houden, maar het vraagt scherpe marketing en een goed oog voor producten. Eerlijk gezegd: het is uitdagender dan veel mensen beweren.",
    steps: [
      "Vind een product met echte vraag en marge.",
      "Bouw een strakke, betrouwbare webshop.",
      "Test advertenties op kleine schaal.",
      "Optimaliseer je marges en levertijden.",
      "Schaal alleen op wat bewezen werkt.",
    ],
    pros: [
      "Geen voorraad of grote startinvestering.",
      "Snel verschillende producten testen.",
      "Volledig vanuit huis te runnen.",
    ],
    cons: [
      "Lage marges en sterke concurrentie.",
      "Sta of val met je marketing en leveranciers.",
    ],
    bestFor: "Ondernemende types die houden van testen en marketing.",
    accent: "#9DBBA0",
  },
];

export function getBranch(slug: string): Branch | undefined {
  return branches.find((b) => b.slug === slug);
}

export function getAdjacentBranches(slug: string): {
  prev: Branch;
  next: Branch;
} {
  const i = branches.findIndex((b) => b.slug === slug);
  const prev = branches[(i - 1 + branches.length) % branches.length];
  const next = branches[(i + 1) % branches.length];
  return { prev, next };
}
