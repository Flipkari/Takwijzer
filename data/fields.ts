export type FieldIcon =
  | "cart"
  | "link"
  | "laptop"
  | "smartphone"
  | "video"
  | "mail"
  | "package"
  | "spark"
  | "globe"
  | "search";

export interface Step {
  /** Korte titel van de stap */
  title: string;
  /** Toelichting bij de stap */
  body: string;
}

export interface Field {
  /** URL-vriendelijke slug, bv. "affiliate-marketing" */
  slug: string;
  /** Volledige naam van het vakgebied */
  name: string;
  /** Korte tagline onder de naam */
  tagline: string;
  /** Korte uitleg voor op de kaart */
  blurb: string;
  /** Uitgebreide Nederlandse omschrijving voor de detailpagina */
  description: string;
  /** Naam van het icoon (zie components/icons) */
  icon: FieldIcon;
  /** Accentkleur (hex) voor dit vakgebied */
  color: string;
  /** Voor wie dit vakgebied het beste past */
  forWho: string[];
  /** Eerlijke voordelen */
  pros: string[];
  /** Eerlijke nadelen / aandachtspunten */
  cons: string[];
  /** Stappenplan voor beginners */
  steps: Step[];
}

export const fields: Field[] = [
  {
    slug: "e-commerce",
    name: "E-commerce",
    tagline: "Een professionele webshop of online winkel",
    blurb:
      "Verkoop fysieke of digitale producten via je eigen online winkel.",
    description:
      "E-commerce draait om het online verkopen van producten via je eigen webshop. Van een eigen merk tot dropshipping: je leert over productselectie, leveranciers, marketing en klantenservice. Het kan flink groeien, maar vraagt om aandacht voor details, een eerlijke marge en geduld. AI helpt je vandaag sneller met productteksten, klantenservice en advertenties.",
    icon: "cart",
    color: "#C8913A",
    forWho: [
      "Je houdt van producten, merken en presentatie",
      "Je bent bereid vooraf wat te investeren en te leren",
      "Je vindt het leuk om een echt bedrijf op te bouwen",
    ],
    pros: [
      "Groot groeipotentieel",
      "Je bouwt een echt merk en bezit",
      "Veel tools maken starten toegankelijk",
    ],
    cons: [
      "Vaak een investering vooraf nodig",
      "Voorraad, verzending en retouren regelen",
      "Concurrentie kan stevig zijn",
    ],
    steps: [
      {
        title: "Kies een product en doelgroep",
        body: "Begin bij een probleem of een groep mensen die je begrijpt. Een scherp gekozen niche verkoopt makkelijker dan 'alles voor iedereen'.",
      },
      {
        title: "Bouw je winkel",
        body: "Zet een nette webshop op met een platform als Shopify of WooCommerce. Houd het simpel: duidelijke foto's, eerlijke teksten en een soepele checkout.",
      },
      {
        title: "Regel je eerste verkopen",
        body: "Test met kleine advertenties of organisch bereik. Leer van wat klanten klikken en kopen voordat je groter opschaalt.",
      },
      {
        title: "Optimaliseer en groei",
        body: "Verbeter je marges, klantenservice en herhaalaankopen. Een tevreden klant die terugkomt is meer waard dan tien eenmalige bezoekers.",
      },
    ],
  },
  {
    slug: "affiliate-marketing",
    name: "Affiliate Marketing",
    tagline: "Producten en diensten promoten voor commissie",
    blurb:
      "Verdien commissie door producten van anderen eerlijk aan te bevelen.",
    description:
      "Bij affiliate marketing verdien je commissie door producten of diensten van anderen aan te bevelen. Je bouwt vertrouwen op met een publiek en verwijst hen naar oplossingen die écht waarde toevoegen. Het is geen snel-rijk-model: het draait om geduld, eerlijke aanbevelingen en het opbouwen van een betrouwbaar platform.",
    icon: "link",
    color: "#7A9E7E",
    forWho: [
      "Je schrijft of maakt graag content",
      "Je hebt geduld om vertrouwen op te bouwen",
      "Je wilt geen eigen product of voorraad beheren",
    ],
    pros: [
      "Lage opstartkosten",
      "Geen eigen product of voorraad nodig",
      "Schaalbaar en passief op de lange termijn",
    ],
    cons: [
      "Vergt geduld voordat het inkomen oplevert",
      "Afhankelijk van het programma en hun voorwaarden",
      "Vertrouwen opbouwen kost maanden tot jaren",
    ],
    steps: [
      {
        title: "Kies een niche die je begrijpt",
        body: "Selecteer een onderwerp waar je graag over schrijft en dat een koopkrachtig publiek heeft. Specifiek wint van algemeen.",
      },
      {
        title: "Bouw een platform",
        body: "Een blog, nieuwsbrief of socialkanaal waar je consistent waarde deelt. Hier ontstaat het vertrouwen dat tot verkopen leidt.",
      },
      {
        title: "Meld je aan bij programma's",
        body: "Kies affiliate-programma's met producten die je zelf zou aanraden. Eerlijke aanbevelingen houden je publiek loyaal.",
      },
      {
        title: "Help mensen écht kiezen",
        body: "Schrijf reviews en vergelijkingen die een vraag beantwoorden. Hoe beter je helpt, hoe vaker mensen via jouw link kopen.",
      },
    ],
  },
  {
    slug: "freelance-werk",
    name: "Freelance Werk",
    tagline: "Diensten aanbieden aan klanten",
    blurb:
      "Verkoop een vaardigheid die je nu al hebt direct aan klanten.",
    description:
      "Als freelancer lever je diensten op basis van je vaardigheden — schrijven, ontwerpen, programmeren, marketing en meer. Het is vaak de snelste weg naar online inkomen, omdat je betaald wordt voor werk dat je nú al kunt. De uitdaging zit in klanten vinden, je tarief bepalen en je tijd bewaken.",
    icon: "laptop",
    color: "#5E8062",
    forWho: [
      "Je hebt een vaardigheid die bedrijven nodig hebben",
      "Je wilt snel je eerste online inkomen verdienen",
      "Je werkt graag direct met klanten",
    ],
    pros: [
      "Snelste route naar eerste inkomen",
      "Je gebruikt vaardigheden die je al hebt",
      "Volledige vrijheid in klanten en planning",
    ],
    cons: [
      "Inkomen is gekoppeld aan je uren",
      "Zelf klanten werven en administratie doen",
      "Inkomsten kunnen schommelen per maand",
    ],
    steps: [
      {
        title: "Kies je dienst",
        body: "Bepaal welke vaardigheid je aanbiedt en voor wie. Eén duidelijke dienst is makkelijker te verkopen dan een lange lijst.",
      },
      {
        title: "Maak een klein portfolio",
        body: "Laat met een paar voorbeelden zien wat je kunt — desnoods fictieve opdrachten. Mensen huren in wat ze kunnen zien.",
      },
      {
        title: "Vind je eerste klant",
        body: "Begin in je netwerk en op platforms als Fiverr of Upwork. Je eerste betaalde opdracht is de moeilijkste; daarna gaat het sneller.",
      },
      {
        title: "Verhoog je tarief en focus",
        body: "Naarmate je beter wordt, verhoog je je prijs en kies je betere klanten. Specialiseren betekent meer verdienen in minder tijd.",
      },
    ],
  },
  {
    slug: "apps-ontwikkelen",
    name: "Apps Ontwikkelen",
    tagline: "Apps en software bouwen met behulp van AI",
    blurb:
      "Bouw apps en software — vandaag toegankelijker dankzij AI en no-code.",
    description:
      "Met app- en softwareontwikkeling bouw je producten die mensen dagelijks gebruiken. Dankzij AI en no-code tools is dit toegankelijker dan ooit: je kunt een werkend product maken zonder jarenlange programmeerervaring. De beloning is groot — schaalbare producten met terugkerende inkomsten — maar het vraagt probleemoplossend denken en geduld.",
    icon: "smartphone",
    color: "#1A2E1A",
    forWho: [
      "Je houdt van problemen oplossen en bouwen",
      "Je wilt een schaalbaar product met terugkerend inkomen",
      "Je bent bereid AI- en no-code tools te leren",
    ],
    pros: [
      "Zeer schaalbaar en hoge marges",
      "Terugkerende inkomsten mogelijk",
      "AI maakt bouwen toegankelijker dan ooit",
    ],
    cons: [
      "Leercurve, zeker zonder achtergrond",
      "Ontwikkeling kost tijd vooraf",
      "Onderhoud en updates blijven nodig",
    ],
    steps: [
      {
        title: "Vind een echt probleem",
        body: "De beste apps lossen een concreet probleem op. Praat met mensen voordat je bouwt en luister naar waar ze tegenaan lopen.",
      },
      {
        title: "Bouw een simpele eerste versie",
        body: "Gebruik no-code tools of AI-assistenten om snel een werkend prototype te maken. Klein beginnen voorkomt maanden verspild werk.",
      },
      {
        title: "Test bij echte gebruikers",
        body: "Laat mensen je app gebruiken en kijk waar ze vastlopen. Hun feedback bepaalt wat je daarna bouwt.",
      },
      {
        title: "Verbeter en verdien",
        body: "Voeg waarde toe waar gebruikers om vragen en kies een verdienmodel — abonnement, eenmalig of in-app. Groei volgt op kwaliteit.",
      },
    ],
  },
  {
    slug: "content-creatie",
    name: "Content Creatie",
    tagline: "Video's, blogs en online content maken",
    blurb:
      "Bouw een publiek rond een onderwerp waar je om geeft.",
    description:
      "Content creatie gaat over het maken van video's, podcasts, artikelen of social posts rond een onderwerp waar je om geeft. Je bouwt een publiek op en verdient via advertenties, sponsoring, donaties of eigen producten. Het is een marathon, geen sprint — consistentie en authenticiteit winnen het hier.",
    icon: "video",
    color: "#C8913A",
    forWho: [
      "Je deelt graag kennis, verhalen of creativiteit",
      "Je kunt consistent blijven, ook zonder direct succes",
      "Je wilt een publiek opbouwen dat je bezit",
    ],
    pros: [
      "Bouw een publiek dat je bezit (e-mail, community)",
      "Meerdere manieren om te verdienen",
      "Creatieve vrijheid en plezier",
    ],
    cons: [
      "Resultaat laat vaak lang op zich wachten",
      "Vraagt consistentie, ook zonder zichtbaar succes",
      "Afhankelijkheid van platformalgoritmes",
    ],
    steps: [
      {
        title: "Kies platform en onderwerp",
        body: "Kies een onderwerp dat je over een jaar nog steeds leuk vindt, en een platform dat daarbij past (YouTube, blog, TikTok, podcast).",
      },
      {
        title: "Maak consistent content",
        body: "Beter wekelijks iets goeds dan één keer iets perfects. Een vast ritme leert je sneller wat werkt.",
      },
      {
        title: "Bouw aan je publiek",
        body: "Verzamel je volgers op een kanaal dat je bezit, zoals e-mail. Zo ben je niet volledig afhankelijk van algoritmes.",
      },
      {
        title: "Voeg verdienmodellen toe",
        body: "Zodra je een betrokken publiek hebt, combineer je sponsoring, eigen producten of memberships tot een gezond inkomen.",
      },
    ],
  },
  {
    slug: "email-marketing",
    name: "E-mailmarketing",
    tagline: "E-mailcampagnes en automatisering",
    blurb:
      "Bouw een e-maillijst en zet die om in een duurzaam kanaal.",
    description:
      "E-mailmarketing draait om het opbouwen van een lijst met mensen die van je willen horen, en die relatie via slimme campagnes en automatisering onderhouden. Het is een van de meest duurzame online kanalen: je bezit het contact, los van algoritmes. Met de juiste aanpak wordt e-mail een betrouwbare bron van verkopen en vertrouwen.",
    icon: "mail",
    color: "#A6742A",
    forWho: [
      "Je schrijft graag en denkt in relaties",
      "Je wilt een kanaal dat je echt zelf bezit",
      "Je houdt van systemen en automatisering",
    ],
    pros: [
      "Je bezit het contact, los van algoritmes",
      "Hoog rendement per verstuurde mail",
      "Automatisering werkt voor je door",
    ],
    cons: [
      "Eerst een lijst opbouwen kost tijd",
      "Vraagt consistent waardevolle inhoud",
      "Regels rond privacy en toestemming",
    ],
    steps: [
      {
        title: "Bied een goede reden om in te schrijven",
        body: "Maak een waardevolle weggever — een gids, checklist of korting — die mensen graag in ruil voor hun e-mail aannemen.",
      },
      {
        title: "Kies een e-mailtool",
        body: "Gebruik een platform als MailerLite of Kit om in te schrijven, te versturen en te automatiseren. Begin eenvoudig.",
      },
      {
        title: "Stuur consistent waarde",
        body: "Mail regelmatig iets nuttigs, niet alleen aanbiedingen. Vertrouwen opbouwen maakt de verkoop later vanzelfsprekend.",
      },
      {
        title: "Automatiseer je flows",
        body: "Zet welkomstmails en reeksen op die nieuwe inschrijvers automatisch meenemen. Eén keer bouwen, doorlopend resultaat.",
      },
    ],
  },
  {
    slug: "digitale-producten",
    name: "Digitale Producten",
    tagline: "Cursussen, templates en downloads verkopen",
    blurb:
      "Maak één keer iets waardevols en verkoop het oneindig vaak.",
    description:
      "Digitale producten — e-books, templates, cursussen, presets — maak je één keer en verkoop je oneindig vaak. Het is een van de mooiste vormen van schaalbaar inkomen, maar succes begint bij een echt probleem oplossen voor een specifieke groep mensen. Kwaliteit en vertrouwen zijn doorslaggevend.",
    icon: "package",
    color: "#7A9E7E",
    forWho: [
      "Je hebt kennis of een vaardigheid om te delen",
      "Je wilt schaalbaar inkomen zonder voorraad",
      "Je hebt al een (klein) publiek of bereik",
    ],
    pros: [
      "Maak één keer, verkoop oneindig",
      "Hoge marges, geen voorraad",
      "Past goed naast een bestaand publiek",
    ],
    cons: [
      "Eerst een publiek of bereik nodig",
      "Veel werk vóór de eerste verkoop",
      "Onderscheiden in een drukke markt",
    ],
    steps: [
      {
        title: "Kies een concreet probleem",
        body: "Het beste digitale product lost één duidelijk probleem op voor een specifieke groep. Specifiek verkoopt beter dan algemeen.",
      },
      {
        title: "Maak een eerste versie",
        body: "Begin klein — een template of korte gids — in plaats van meteen een grote cursus. Snel uitbrengen leert je wat mensen willen.",
      },
      {
        title: "Zet een verkooppunt op",
        body: "Gebruik een platform als Gumroad of Payhip om te verkopen zonder gedoe. Houd de aankoop simpel en de belofte eerlijk.",
      },
      {
        title: "Verbeter op basis van feedback",
        body: "Luister naar kopers en breid uit waar vraag naar is. Een product dat meegroeit met je publiek blijft verkopen.",
      },
    ],
  },
  {
    slug: "ai-automatisering",
    name: "AI & Automatisering",
    tagline: "Slimme workflows en AI-tools gebruiken",
    blurb:
      "Gebruik AI en automatisering om werk slimmer en sneller te doen.",
    description:
      "AI en automatisering draaien om het slimmer maken van werk — voor jezelf of voor bedrijven. Je leert AI-tools en workflows combineren om taken te versnellen, processen te automatiseren en diensten aan te bieden die enkele jaren geleden onmogelijk waren. Het is een van de snelst groeiende richtingen en maakt veel andere vaardigheden toegankelijker.",
    icon: "spark",
    color: "#5E8062",
    forWho: [
      "Je bent nieuwsgierig naar nieuwe tools",
      "Je houdt van efficiëntie en slimme oplossingen",
      "Je wilt bedrijven helpen tijd te besparen",
    ],
    pros: [
      "Zeer gevraagd en snel groeiend",
      "Maakt veel andere vaardigheden toegankelijker",
      "Je kunt diensten aanbieden met hoge waarde",
    ],
    cons: [
      "Het vakgebied verandert razendsnel",
      "Vraagt blijven leren en experimenteren",
      "Niet elke tool is de hype waard",
    ],
    steps: [
      {
        title: "Leer de belangrijkste tools",
        body: "Word handig met AI-assistenten en automatiseringstools als Zapier of Make. Je hoeft niet alles te kennen — wel de juiste basis.",
      },
      {
        title: "Automatiseer eerst je eigen werk",
        body: "Begin met het wegnemen van je eigen saaie taken. Wat voor jou werkt, kun je later als dienst aanbieden.",
      },
      {
        title: "Bied het aan als dienst",
        body: "Veel bedrijven willen automatiseren maar weten niet hoe. Help ze met concrete workflows die tijd of geld besparen.",
      },
      {
        title: "Blijf bijleren",
        body: "Houd nieuwe tools bij en test wat echt waarde toevoegt. In dit vakgebied is nieuwsgierigheid je grootste voordeel.",
      },
    ],
  },
  {
    slug: "websites-bouwen",
    name: "Websites Bouwen",
    tagline: "Professionele websites maken",
    blurb:
      "Bouw professionele websites voor jezelf of voor klanten.",
    description:
      "Websites bouwen is een tijdloze online vaardigheid: bedrijven zullen altijd een goede online aanwezigheid nodig hebben. Met moderne tools en AI bouw je sneller dan ooit professionele sites — van eenvoudige one-pagers tot complete bedrijfssites. Je kunt het als dienst aanbieden, en het vormt de basis onder bijna elk ander online vakgebied.",
    icon: "globe",
    color: "#C8913A",
    forWho: [
      "Je houdt van ontwerp, structuur en techniek",
      "Je wilt een vaardigheid die altijd gevraagd blijft",
      "Je werkt graag aan tastbare resultaten voor klanten",
    ],
    pros: [
      "Altijd vraag naar goede websites",
      "Moderne tools maken bouwen sneller",
      "Basis onder bijna elk ander vakgebied",
    ],
    cons: [
      "Klanten hebben soms onduidelijke wensen",
      "Bijblijven met technologie en trends",
      "Onderhoud en support horen erbij",
    ],
    steps: [
      {
        title: "Leer een modern platform",
        body: "Kies een tool als WordPress, Webflow of Framer en leer er één goed kennen. Diepte verslaat oppervlakkige kennis van tien tools.",
      },
      {
        title: "Bouw oefenprojecten",
        body: "Maak een paar websites voor fictieve of echte projecten. Ze vormen je portfolio en je vertrouwen.",
      },
      {
        title: "Vind je eerste klant",
        body: "Begin bij lokale ondernemers of je netwerk. Een nette site voor een echte klant opent meteen deuren naar de volgende.",
      },
      {
        title: "Bouw een dienst rond support",
        body: "Bied onderhoud en updates aan voor terugkerend inkomen. Eén goede site kan jaren doorlopende opdrachten opleveren.",
      },
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    tagline: "Websites laten groeien via Google",
    blurb:
      "Help websites hoger scoren in Google en organisch groeien.",
    description:
      "SEO (zoekmachine-optimalisatie) draait om het laten groeien van websites via Google. Je leert hoe zoekmachines werken, welke content mensen zoeken en hoe je een site zo opbouwt dat hij gevonden wordt. Het is geduldwerk met blijvende beloning: goed verkeer uit Google stopt niet zodra je advertentiebudget op is.",
    icon: "search",
    color: "#1A2E1A",
    forWho: [
      "Je bent analytisch en geduldig",
      "Je houdt van schrijven én van data",
      "Je wilt duurzaam verkeer zonder advertentiekosten",
    ],
    pros: [
      "Duurzaam, gratis verkeer op de lange termijn",
      "Zeer gevraagde vaardigheid bij bedrijven",
      "Combineert goed met content en websites",
    ],
    cons: [
      "Resultaat komt traag, soms na maanden",
      "Google verandert regelmatig de regels",
      "Vraagt voortdurend leren en meten",
    ],
    steps: [
      {
        title: "Begrijp hoe zoekopdrachten werken",
        body: "Leer welke vragen mensen typen en met welke bedoeling. SEO begint bij begrijpen wat je publiek écht zoekt.",
      },
      {
        title: "Maak content die antwoord geeft",
        body: "Schrijf pagina's die een zoekvraag beter beantwoorden dan de rest. Nuttige content is de kern van duurzame SEO.",
      },
      {
        title: "Werk aan techniek en links",
        body: "Zorg dat je site snel en logisch opgebouwd is, en bouw geleidelijk aan vertrouwen via verwijzingen van andere sites.",
      },
      {
        title: "Meet en verbeter",
        body: "Volg je posities en verkeer en verbeter wat achterblijft. SEO is een spel van geduldig bijsturen, niet van één grote zet.",
      },
    ],
  },
];

export function getField(slug: string): Field | undefined {
  return fields.find((f) => f.slug === slug);
}
