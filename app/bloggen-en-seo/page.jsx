"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";

const FONT_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600&display=swap');
  .font-display { font-family: 'Playfair Display', serif; }
  .font-body { font-family: 'Inter', sans-serif; }
`;

const HOOFDSTUKKEN = [
  { id: "wat-is-bloggen",     titel: "Wat is bloggen?" },
  { id: "wat-is-seo",         titel: "Wat is SEO?" },
  { id: "samenwerking",       titel: "Hoe werken bloggen en SEO samen?" },
  { id: "voor-wie",           titel: "Voor wie is deze route geschikt?" },
  { id: "waarover-bloggen",   titel: "Waarover moet je bloggen?" },
  { id: "onderwerpen-vinden", titel: "Hoe vind je onderwerpen waar mensen naar zoeken?" },
  { id: "zoekintentie",       titel: "Wat is zoekintentie?" },
  { id: "seo-artikel",        titel: "Hoe schrijf je een goed SEO-artikel?" },
  { id: "topical-authority",  titel: "Wat is topical authority?" },
  { id: "interne-links",      titel: "Hoe werken interne links?" },
  { id: "google-vinden",      titel: "Hoe zorg je dat Google je pagina kan vinden?" },
  { id: "wat-heb-je-nodig",   titel: "Wat heb je nodig om te beginnen?" },
  { id: "hoe-lang-duurt-het", titel: "Hoe lang duurt het voordat SEO resultaat geeft?" },
  { id: "geld-verdienen",     titel: "Hoe kun je geld verdienen met een blog?" },
  { id: "fouten",             titel: "Veelgemaakte fouten bij bloggen en SEO" },
  { id: "stappenplan",        titel: "Stappenplan voor je eerste blog en SEO-content" },
  { id: "faq",                titel: "Veelgestelde vragen over bloggen en SEO" },
];

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8"
      style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <a href="/#routes" className="hover:underline">Routes</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Bloggen & SEO</span>
    </nav>
  );
}

function Inhoudsopgave() {
  return (
    <div className="mt-12 p-7 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
      <p className="font-body text-xs tracking-widest uppercase mb-4" style={{ color: COLORS.gold }}>
        In deze gids
      </p>
      <ol className="font-body space-y-3">
        {HOOFDSTUKKEN.map((h, i) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="hover:underline inline-flex items-baseline gap-3"
              style={{ color: COLORS.forest }}>
              <span className="font-display" style={{ color: COLORS.sage }}>{i + 1}</span>
              {h.titel}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PaginaMeta() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
      <span className="font-body text-xs px-2.5 py-1 rounded-full"
        style={{ backgroundColor: TINTS.gold10, color: COLORS.gold }}>
        Gemiddeld
      </span>
      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: COLORS.sage }} />
      <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>16 min leestijd</span>
      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: COLORS.sage }} />
      <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>Bijgewerkt: juli 2026</span>
    </div>
  );
}

function H2({ id, children }) {
  return (
    <h2 id={id} className="font-display mt-16 mb-5"
      style={{ color: COLORS.forest, fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
      {children}
    </h2>
  );
}

function H3({ children }) {
  return (
    <h3 className="font-display mt-10 mb-4"
      style={{ color: COLORS.forest, fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}>
      {children}
    </h3>
  );
}

function P({ children }) {
  return (
    <p className="font-body text-base md:text-lg leading-relaxed mt-4"
      style={{ color: COLORS.forest, opacity: 0.85 }}>
      {children}
    </p>
  );
}

function Lijst({ items }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="font-body text-base md:text-lg leading-relaxed flex gap-3"
          style={{ color: COLORS.forest, opacity: 0.85 }}>
          <span style={{ color: COLORS.sage }} aria-hidden="true">—</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function GenummerdeLijst({ items }) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="font-body text-base md:text-lg leading-relaxed flex gap-4"
          style={{ color: COLORS.forest, opacity: 0.85 }}>
          <span className="font-display flex-shrink-0 w-6 text-right"
            style={{ color: COLORS.sage }}>{i + 1}.</span>
          {item}
        </li>
      ))}
    </ol>
  );
}

function Citaat({ children }) {
  return (
    <div className="mt-4 p-5 rounded-xl" style={{ backgroundColor: COLORS.beige }}>
      <p className="font-body text-base leading-relaxed"
        style={{ color: COLORS.forest, opacity: 0.85, fontStyle: "italic" }}>
        {children}
      </p>
    </div>
  );
}

function Ervaringsblok({ children }) {
  return (
    <aside className="mt-10 p-7 md:p-9 rounded-2xl" style={{ backgroundColor: "rgba(122,158,126,0.12)" }}>
      <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: COLORS.gold }}>
        💡 Mijn ervaring
      </p>
      <div className="font-body text-base leading-relaxed space-y-5" style={{ color: COLORS.forest, opacity: 0.85 }}>
        {children}
      </div>
    </aside>
  );
}

function Samenvatting({ children }) {
  return (
    <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
      <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
        Kort samengevat
      </p>
      <div className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
        {children}
      </div>
    </div>
  );
}

function FaqItem({ vraag, children }) {
  return (
    <div className="mt-8">
      <h3 className="font-display text-lg mb-3" style={{ color: COLORS.forest }}>{vraag}</h3>
      <div className="font-body text-base leading-relaxed space-y-3"
        style={{ color: COLORS.forest, opacity: 0.85 }}>
        {children}
      </div>
    </div>
  );
}

function Scheiding() {
  return <div className="mt-12 pt-1 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }} />;
}

function LesNavigatie() {
  return (
    <nav aria-label="Lesnavigatie" className="mt-16 grid sm:grid-cols-2 gap-4">
      <a href="/#routes" className="block p-6 border rounded-2xl transition-shadow hover:shadow-sm"
        style={{ borderColor: TINTS.forest15 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2"
          style={{ color: COLORS.sage }}>← Alle routes</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>
          Terug naar het overzicht
        </span>
      </a>
      <a href="/freelancen" className="block p-6 rounded-2xl transition-shadow hover:shadow-sm sm:text-right"
        style={{ backgroundColor: TINTS.forest08 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.gold }}>Volgende route</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>Freelancen</span>
      </a>
    </nav>
  );
}

export default function BloggenEnSeoPagina() {
  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: COLORS.cream }}>
      <style>{FONT_CSS}</style>

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-8 flex items-center justify-between">
        <a href="/" className="font-display text-xl tracking-tight" style={{ color: COLORS.forest }}>
          Takwijzer
        </a>
        <nav className="hidden md:flex items-center gap-8 font-body text-sm" style={{ color: COLORS.forest }}>
          <a href="/#routes" className="opacity-80 hover:opacity-100 transition-opacity">Routes</a>
          <a href="/#hoe-het-werkt" className="opacity-80 hover:opacity-100 transition-opacity">Hoe het werkt</a>
          <a href="/#faq" className="opacity-80 hover:opacity-100 transition-opacity">Veelgestelde vragen</a>
        </nav>
      </div>

      <article className="max-w-3xl mx-auto px-6 md:px-10 pt-14 pb-24">
        <Broodkruimel />

        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <span className="inline-block font-body text-xs px-2.5 py-1 rounded-full mb-6"
            style={{ backgroundColor: TINTS.gold10, color: COLORS.gold }}>
            Bloggen & SEO
          </span>
          <h1 className="font-display leading-[1.15] mb-6"
            style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Bloggen en SEO voor beginners: bouw stap voor stap aan bezoekers
          </h1>
          <PaginaMeta />
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}>
          <P>Een website kan er mooi uitzien, maar zonder bezoekers gebeurt er weinig.</P>
          <P>
            Je kunt bezoekers proberen te bereiken via sociale media, advertenties of video.
            Maar je kunt ook artikelen maken die gevonden worden wanneer iemand zelf naar een
            antwoord zoekt.
          </P>
          <P>Dat is waar bloggen en SEO samenkomen.</P>
          <P>
            Je schrijft behulpzame content rond vragen die mensen al hebben. Vervolgens zorg
            je ervoor dat zoekmachines kunnen begrijpen waar je pagina over gaat.
          </P>
          <P>Dat betekent niet dat ieder artikel automatisch hoog in Google verschijnt.</P>
          <P>SEO vraagt tijd, duidelijke keuzes en content die werkelijk iets toevoegt.</P>
          <P>
            In deze gids leer je hoe bloggen en SEO werken, hoe je onderwerpen kiest en hoe
            je rustig begint met je eerste content.
          </P>
        </motion.div>

        <Inhoudsopgave />

        {/* ── 1. WAT IS BLOGGEN ── */}
        <H2 id="wat-is-bloggen">Wat is bloggen?</H2>
        <P>Bloggen betekent dat je regelmatig artikelen publiceert rond een bepaald onderwerp.</P>
        <P>
          Dat kunnen persoonlijke verhalen zijn, maar voor een zakelijke website zijn het
          meestal behulpzame artikelen die een vraag beantwoorden of een probleem oplossen.
          Je kunt bijvoorbeeld schrijven over:
        </P>
        <Lijst items={[
          "hoe iemand ergens mee begint",
          "welke keuzes iemand heeft",
          "hoe een bepaald proces werkt",
          "welke fouten beginners maken",
          "welke producten of hulpmiddelen geschikt zijn",
          "jouw eigen ervaringen met een onderwerp",
        ]} />
        <P>Een goed blog is geen verzameling willekeurige teksten.</P>
        <P>De artikelen horen bij elkaar en helpen samen één duidelijke doelgroep.</P>
        <P>
          Op Takwijzer schrijven we bijvoorbeeld niet zomaar over alles wat met internet te
          maken heeft. We bouwen aparte routes rond onderwerpen zoals affiliate marketing,
          e-commerce, bloggen en SEO, digitale producten en apps maken met AI.
        </P>
        <P>Daardoor begrijpt de bezoeker waar hij is en welke volgende stap logisch is.</P>

        {/* ── 2. WAT IS SEO ── */}
        <H2 id="wat-is-seo">Wat is SEO?</H2>
        <P>SEO staat voor zoekmachineoptimalisatie.</P>
        <P>
          Dat betekent dat je een website en de inhoud ervan zo duidelijk mogelijk maakt voor
          bezoekers en zoekmachines.
        </P>
        <P>Het doel is niet om Google te misleiden. Het doel is dat een zoekmachine kan begrijpen:</P>
        <Lijst items={[
          "waar je pagina over gaat",
          "voor welke vraag de pagina relevant is",
          "hoe de pagina bij de rest van je website hoort",
          "of de inhoud bruikbaar en betrouwbaar lijkt",
        ]} />
        <P>SEO bestaat uit meerdere onderdelen. Denk aan:</P>
        <Lijst items={[
          "onderwerpen kiezen waar mensen naar zoeken",
          "een duidelijke titel gebruiken",
          "een artikel logisch indelen",
          "belangrijke vragen beantwoorden",
          "pagina's intern met elkaar verbinden",
          "zorgen dat de website snel en mobiel bruikbaar is",
          "controleren of zoekmachines de pagina kunnen vinden",
        ]} />
        <P>
          Je hoeft niet alles meteen te beheersen. Voor een beginner is het belangrijker dat
          één pagina één duidelijke vraag goed beantwoordt.
        </P>

        {/* ── 3. SAMENWERKING ── */}
        <H2 id="samenwerking">Hoe werken bloggen en SEO samen?</H2>
        <P>Bloggen is het maken van de inhoud. SEO helpt om die inhoud begrijpelijk en vindbaar te maken.</P>
        <P>Stel dat iemand in Google zoekt naar:</P>
        <Citaat>"Hoe begin je met affiliate marketing?"</Citaat>
        <P>Je kunt een artikel schrijven dat die vraag stap voor stap beantwoordt.</P>
        <P>
          De titel maakt duidelijk waar het artikel over gaat. De tussenkoppen behandelen
          logische deelvragen. Andere relevante pagina's linken naar het artikel.
        </P>
        <P>Een zoekmachine kan de pagina vervolgens ontdekken en proberen te begrijpen.</P>
        <P>Als de pagina goed aansluit bij de vraag van de zoeker, kan ze mogelijk in de zoekresultaten verschijnen.</P>
        <P>Dat proces gebeurt niet direct.</P>
        <P>
          Een zoekmachine moet de pagina eerst vinden, verwerken en beoordelen. Daarna kan
          de positie nog veranderen.
        </P>
        <P>Daarom is bloggen met SEO geen snelle truc. Je bouwt stap voor stap een verzameling behulpzame pagina's op.</P>

        {/* ── 4. VOOR WIE ── */}
        <H2 id="voor-wie">Voor wie is deze route geschikt?</H2>
        <P>Bloggen en SEO passen bij mensen die bereid zijn om kennis rustig op te bouwen.</P>
        <P>Je hoeft geen professionele schrijver te zijn. Je moet vooral bereid zijn om:</P>
        <Lijst items={[
          "vragen van bezoekers te onderzoeken",
          "onderwerpen eenvoudig uit te leggen",
          "artikelen te verbeteren",
          "geduld te hebben",
          "niet na één artikel resultaat te verwachten",
        ]} />
        <P>Deze route kan ook interessant zijn wanneer je liever niet voortdurend zichtbaar bent op sociale media.</P>

        <Ervaringsblok>
          <p>Ik wilde zelf niet afhankelijk zijn van video's waarin ik mijn gezicht moest laten zien.</p>
          <p>Ook wilde ik niet iedere dag mensen rechtstreeks proberen te overtuigen om iets te kopen.</p>
          <p>SEO sprak mij aan omdat je eerst behulpzame content kunt maken. Mensen kunnen die informatie vervolgens vinden wanneer zij zelf naar het onderwerp zoeken.</p>
          <p>Dat betekent niet dat alles vanzelf gaat. Maar de inhoud kan wel langer bruikbaar blijven dan een bericht dat na één dag uit een tijdlijn verdwijnt.</p>
          <p>Bloggen en SEO passen minder goed wanneer je alleen snelle resultaten zoekt. Het kan maanden duren voordat een nieuwe website merkbaar verkeer uit zoekmachines ontvangt.</p>
        </Ervaringsblok>

        {/* ── 5. WAAROVER BLOGGEN ── */}
        <H2 id="waarover-bloggen">Waarover moet je bloggen?</H2>
        <P>Begin niet met schrijven over alles wat je interessant vindt.</P>
        <P>Begin met één duidelijke doelgroep en één hoofdonderwerp. Vraag jezelf af:</P>
        <Lijst items={[
          "Wie probeer ik te helpen?",
          "Wat wil deze persoon bereiken?",
          "Welke vragen heeft hij voordat hij begint?",
          "Waar twijfelt hij over?",
          "Welke fouten wil hij voorkomen?",
          "Welke volgende stappen moet hij begrijpen?",
        ]} />
        <P>Voor een website over affiliate marketing kunnen onderwerpen bijvoorbeeld zijn:</P>
        <Lijst items={[
          "wat affiliate marketing is",
          "hoe affiliate links werken",
          "welke commissievormen bestaan",
          "hoe je een programma kiest",
          "waar je affiliateprogramma's vindt",
          "hoe je bezoekers naar je content krijgt",
        ]} />
        <P>Deze onderwerpen horen bij elkaar. Samen vormen ze een logische leerroute.</P>

        <H3>Begin bij het hoofdonderwerp</H3>
        <P>Kies eerst het brede onderwerp waarvoor je website of route bekend moet worden. Daarna verdeel je het in kleinere vragen. Bijvoorbeeld:</P>
        <P style={{ fontWeight: 500 }}>Hoofdonderwerp: Affiliate marketing</P>
        <P>Ondersteunende onderwerpen:</P>
        <Lijst items={[
          "Wat is affiliate marketing?",
          "Hoe werkt affiliate marketing?",
          "Wat is een affiliate link?",
          "Wat is een affiliate cookie?",
          "Waar vind je affiliateprogramma's?",
          "Hoe kies je een goed affiliateprogramma?",
        ]} />
        <P>Zo hoef je niet iedere week opnieuw te bedenken waarover je moet schrijven. Je bouwt volgens een plan.</P>

        {/* ── 6. ONDERWERPEN VINDEN ── */}
        <H2 id="onderwerpen-vinden">Hoe vind je onderwerpen waar mensen naar zoeken?</H2>
        <P>Je hoeft niet volledig te gokken welke vragen mensen hebben. Je kunt beginnen met eenvoudige bronnen.</P>
        <P>Typ een onderwerp in Google en bekijk:</P>
        <Lijst items={[
          "welke suggesties tijdens het typen verschijnen",
          "welke verwante vragen worden getoond",
          "welke pagina's al goed zichtbaar zijn",
          "welke onderwerpen concurrenten behandelen",
          "welke vragen mensen op forums en sociale media stellen",
        ]} />
        <P>Je kunt later ook een zoekwoordtool gebruiken.</P>
        <P>Een zoekwoordtool geeft bijvoorbeeld een schatting van hoe vaak mensen zoeken en hoeveel concurrentie er kan zijn.</P>
        <P>Maar cijfers zijn niet het enige wat telt. Een zoekwoord met veel zoekopdrachten is niet automatisch geschikt voor jouw website. De vraag moet ook passen bij:</P>
        <Lijst items={[
          "je doelgroep",
          "het onderwerp van je route",
          "de kennis die je kunt bieden",
          "de fase waarin je website zich bevindt",
        ]} />
        <P>Voor een nieuwe website is een duidelijke beginnersvraag soms waardevoller dan een breed zoekwoord met veel concurrentie.</P>

        <H3>Gebruik zoekwoorddata als richting, niet als bevel</H3>
        <P>Zoekwoorddata is nooit volledig exact.</P>
        <P>Gebruik de cijfers daarom om onderwerpen te vergelijken en kansen te herkennen. Laat een tool niet bepalen wat je zonder nadenken moet publiceren.</P>
        <P>Een artikel moet altijd een echte vraag beantwoorden.</P>

        {/* ── 7. ZOEKINTENTIE ── */}
        <H2 id="zoekintentie">Wat is zoekintentie?</H2>
        <P>Zoekintentie betekent het doel achter een zoekopdracht.</P>
        <P>Twee zoekwoorden kunnen op elkaar lijken, terwijl de zoeker iets anders verwacht.</P>
        <P>Iemand die zoekt naar:</P>
        <Citaat>"Wat is affiliate marketing?"</Citaat>
        <P>wil vooral uitleg.</P>
        <P>Iemand die zoekt naar:</P>
        <Citaat>"Beste affiliateprogramma's voor beginners"</Citaat>
        <P>wil waarschijnlijk verschillende programma's vergelijken.</P>
        <P>En iemand die zoekt naar:</P>
        <Citaat>"Systeme.io affiliateprogramma aanmelden"</Citaat>
        <P>wil waarschijnlijk direct iets uitvoeren.</P>
        <P>Deze zoekopdrachten hebben dus een andere intentie. De belangrijkste soorten zoekintentie zijn:</P>
        <Lijst items={[
          "informatief: iemand wil iets begrijpen",
          "vergelijkend: iemand wil mogelijkheden afwegen",
          "commercieel: iemand onderzoekt een product of dienst",
          "transactioneel: iemand wil zich aanmelden of iets kopen",
          "navigerend: iemand zoekt een specifieke website of pagina",
        ]} />
        <P>De inhoud van je pagina moet aansluiten bij wat de bezoeker verwacht.</P>
        <P>
          Een uitgebreide beginnersuitleg past niet altijd op een pagina waarop iemand alleen
          prijzen wil vergelijken. Andersom is een commerciële productlijst geen goed antwoord
          op een eenvoudige vraag zoals "Wat is SEO?"
        </P>

        <H3>Eén duidelijke intentie per pagina</H3>
        <P>Probeer niet iedere mogelijke zoekintentie op één pagina te zetten. Dat maakt de pagina onduidelijk.</P>
        <P>Een informatieve routepagina kan later intern linken naar een afzonderlijke vergelijking of review. Zo help je eerst de beginner en bied je daarna een logische volgende stap.</P>

        {/* ── 8. SEO-ARTIKEL SCHRIJVEN ── */}
        <H2 id="seo-artikel">Hoe schrijf je een goed SEO-artikel?</H2>
        <P>Een goed SEO-artikel begint niet met het zo vaak mogelijk gebruiken van een zoekwoord.</P>
        <P>Het begint met begrijpen welke vraag je moet beantwoorden.</P>

        <H3>Kies één hoofdvraag</H3>
        <P>Bepaal eerst welke centrale vraag de pagina behandelt. Voor deze pagina is dat bijvoorbeeld:</P>
        <Citaat>Hoe begin je als beginner met bloggen en SEO?</Citaat>
        <P>Andere vragen kunnen als onderdelen onder die hoofdvraag vallen.</P>

        <H3>Schrijf een duidelijke titel</H3>
        <P>De hoofdtitel moet begrijpelijk maken wat de bezoeker op de pagina leert. Gebruik geen overdreven beloftes zoals:</P>
        <Citaat>"Zo sta je binnen zeven dagen op nummer één."</Citaat>
        <P>Een rustige en duidelijke titel is betrouwbaarder.</P>

        <H3>Gebruik logische tussenkoppen</H3>
        <P>Tussenkoppen helpen bezoekers om de pagina te scannen. Iedere tussenkop behandelt een volgende vraag of stap.</P>
        <P>Gebruik geen koppen alleen omdat je er een zoekwoord in wilt plaatsen. De volgorde moet natuurlijk aanvoelen.</P>

        <H3>Beantwoord de vraag vroeg</H3>
        <P>Laat een bezoeker niet eerst door een lange algemene introductie lezen. Geef vroeg duidelijkheid en verdiep het onderwerp daarna.</P>

        <H3>Voeg eigen waarde toe</H3>
        <P>Alleen informatie herhalen die al op tientallen andere websites staat, maakt een artikel niet bijzonder. Eigen waarde kan bestaan uit:</P>
        <Lijst items={[
          "persoonlijke ervaring",
          "voorbeelden",
          "berekeningen",
          "screenshots",
          "duidelijke stappen",
          "fouten die je zelf hebt gemaakt",
          "een eigen vergelijking",
          "een bruikbare checklist",
        ]} />

        <H3>Schrijf voor een mens</H3>
        <P>Gebruik woorden die je doelgroep begrijpt. Een beginner heeft meer aan een eenvoudige uitleg dan aan ingewikkelde vaktaal.</P>
        <P>SEO ondersteunt de inhoud. SEO mag de inhoud niet onnatuurlijk maken.</P>

        {/* ── 9. TOPICAL AUTHORITY ── */}
        <H2 id="topical-authority">Wat is topical authority?</H2>
        <P>Topical authority betekent eenvoudig gezegd dat een website een onderwerp uitgebreid en samenhangend behandelt.</P>
        <P>Het betekent niet dat je ieder mogelijk zoekwoord een eigen pagina moet geven.</P>
        <P>Het betekent dat je de belangrijkste vragen rond een onderwerp logisch beantwoordt.</P>
        <P>Stel dat je slechts één artikel over affiliate marketing hebt. Dan help je misschien iemand met één vraag.</P>
        <P>
          Maar wanneer je ook schrijft over commissies, programma's, affiliate links, bezoekers
          en veelgemaakte fouten, ontstaat er een completer geheel.
        </P>
        <P>Iedere pagina heeft een eigen taak. Samen laten de pagina's zien dat de website het onderwerp serieus behandelt.</P>

        <H3>Bouw een contentcluster</H3>
        <P>Een contentcluster bestaat meestal uit:</P>
        <Lijst items={[
          "een brede hoofdpagina",
          "meerdere verdiepende artikelen",
          "interne links tussen die pagina's",
        ]} />
        <P>De brede pagina geeft overzicht. De verdiepende artikelen beantwoorden specifieke vragen.</P>
        <P>Voor Bloggen & SEO kan een cluster later bijvoorbeeld bestaan uit:</P>
        <Lijst items={[
          "Wat is SEO?",
          "Hoe vind je zoekwoorden?",
          "Wat is zoekintentie?",
          "Wat is topical authority?",
          "Hoe schrijf je een SEO-artikel?",
          "Hoe werken interne links?",
          "Hoe gebruik je Google Search Console?",
        ]} />
        <P>We schrijven niet alles tegelijk. Eerst bouwen we de belangrijkste basis. Daarna verdiepen we alleen waar dat nuttig is.</P>

        {/* ── 10. INTERNE LINKS ── */}
        <H2 id="interne-links">Hoe werken interne links?</H2>
        <P>Een interne link is een link van de ene pagina op je website naar een andere pagina op dezelfde website.</P>
        <P>Interne links helpen bezoekers om verder te leren. Ze helpen ook zoekmachines om pagina's te ontdekken en de structuur van een website te begrijpen.</P>
        <P>Een goede interne link verschijnt op een logisch moment. Bijvoorbeeld:</P>
        <P>In een artikel over affiliate marketing leg je kort uit dat bezoekers nodig zijn.</P>
        <P>Daarna kun je verwijzen naar de route Bloggen & SEO voor een uitgebreidere uitleg. De link helpt de bezoeker dan werkelijk verder.</P>

        <H3>Gebruik duidelijke linkteksten</H3>
        <P>Schrijf liever:</P>
        <Citaat>"Lees hoe je een goed affiliateprogramma kiest."</Citaat>
        <P>Dan:</P>
        <Citaat>"Klik hier."</Citaat>
        <P>De eerste tekst maakt duidelijk wat iemand na de klik kan verwachten.</P>

        <H3>Link niet overal naar alles</H3>
        <P>Te veel links maken een pagina onrustig. Plaats alleen links die op dat moment relevant zijn.</P>
        <P>Een interne link moet een volgende vraag beantwoorden. Hij is geen versiering en ook geen verplicht SEO-trucje.</P>

        {/* ── 11. GOOGLE VINDEN ── */}
        <H2 id="google-vinden">Hoe zorg je dat Google je pagina kan vinden?</H2>
        <P>Een goed artikel kan pas bezoekers uit Google krijgen wanneer Google de pagina kan ontdekken en verwerken.</P>
        <P>Dat proces begint meestal wanneer Google een link naar de pagina vindt. Dat kan bijvoorbeeld via:</P>
        <Lijst items={[
          "de navigatie van je website",
          "een interne link vanuit een andere pagina",
          "een sitemap",
          "Google Search Console",
          "een link vanaf een andere website",
        ]} />
        <P>Wanneer Google een pagina ontdekt, kan de zoekmachine de inhoud bekijken en proberen te begrijpen waar de pagina over gaat.</P>
        <P>Daarna kan de pagina worden opgenomen in de zoekindex.</P>

        <H3>Wat betekent indexeren?</H3>
        <P>Indexeren betekent dat een zoekmachine een pagina opslaat in zijn verzameling met mogelijke zoekresultaten.</P>
        <P>Een pagina die niet is geïndexeerd, kan normaal gesproken niet via Google worden gevonden.</P>
        <P>Dat betekent niet dat iedere geïndexeerde pagina automatisch hoog verschijnt. Indexering is alleen de eerste stap.</P>
        <P>Daarna beoordeelt Google onder andere hoe goed de pagina past bij een zoekopdracht en hoe bruikbaar de inhoud lijkt.</P>

        <H3>Gebruik Google Search Console</H3>
        <P>Google Search Console is een gratis hulpmiddel waarmee je kunt controleren hoe Google jouw website ziet.</P>
        <P>Je kunt er onder andere bekijken:</P>
        <Lijst items={[
          "of een pagina is geïndexeerd",
          "via welke zoekopdrachten bezoekers je vinden",
          "hoeveel vertoningen en klikken een pagina krijgt",
          "of Google technische problemen ontdekt",
          "welke pagina's langzaam beginnen te groeien",
        ]} />
        <P>Je kunt ook een nieuwe pagina ter controle aanbieden.</P>
        <P>Dat is geen garantie dat de pagina direct wordt geïndexeerd of hoog verschijnt, maar het helpt je wel om problemen sneller te herkennen.</P>

        <H3>Zorg voor een logische websitestructuur</H3>
        <P>Belangrijke pagina's mogen niet verborgen staan zonder links.</P>
        <P>Een bezoeker en zoekmachine moeten via de navigatie of andere pagina's bij de content kunnen komen. Gebruik daarom:</P>
        <Lijst items={[
          "een duidelijke navigatie",
          "routepagina's",
          "interne links",
          "een logische URL-structuur",
          "een sitemap",
        ]} />
        <P>Publiceer geen losse pagina's die nergens vanaf de website worden gelinkt.</P>

        <H3>Controleer of de pagina technisch toegankelijk is</H3>
        <P>Soms is een pagina goed geschreven, maar technisch geblokkeerd. Controleer daarom of:</P>
        <Lijst items={[
          "de pagina openbaar toegankelijk is",
          "er geen onbedoelde noindex-instelling actief is",
          "de URL correct werkt",
          "de mobiele versie bruikbaar is",
          "de pagina niet extreem traag laadt",
          "belangrijke inhoud zichtbaar is zonder fouten",
        ]} />
        <P>Je hoeft als beginner niet direct ieder technisch detail te begrijpen.</P>
        <P>Het belangrijkste is dat Google de pagina kan openen, lezen en via je websitestructuur kan ontdekken.</P>

        <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
            Kort samengevat
          </p>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
            Een goed artikel moet niet alleen nuttig zijn. Google moet de pagina ook
            kunnen vinden en indexeren. Gebruik een logische websitestructuur,
            interne links en Google Search Console om te controleren of je content
            toegankelijk is.
          </p>
        </div>

        {/* ── 12. WAT HEB JE NODIG ── */}
        <H2 id="wat-heb-je-nodig">Wat heb je nodig om te beginnen met bloggen en SEO?</H2>
        <P>Je hebt geen verzameling dure SEO-tools nodig om je eerste artikelen te schrijven. De basis bestaat uit:</P>
        <Lijst items={[
          "een website",
          "een duidelijk onderwerp",
          "een doelgroep",
          "een lijst met belangrijke vragen",
          "tijd om goede content te schrijven",
          "een eenvoudige manier om resultaten te controleren",
        ]} />
        <P>Een eigen website is belangrijk omdat je daar zelf controle hebt over je pagina's en structuur.</P>
        <P>Later kun je hulpmiddelen toevoegen. Denk aan:</P>
        <Lijst items={[
          "Google Search Console",
          "een zoekwoordtool",
          "een programma voor het bijhouden van je contentplanning",
          "een SEO-plugin of technische controletool",
          "software voor afbeeldingen en screenshots",
        ]} />
        <P>Begin niet met vijf betaalde abonnementen. Gebruik eerst wat je nodig hebt voor je eerste artikelen.</P>
        <P>Een tool lost geen onduidelijke strategie op.</P>

        {/* ── 12. HOE LANG DUURT HET ── */}
        <H2 id="hoe-lang-duurt-het">Hoe lang duurt het voordat SEO resultaat geeft?</H2>
        <P>Er bestaat geen vaste termijn.</P>
        <P>Een nieuwe website kan weken of maanden nodig hebben voordat pagina's worden gevonden, verwerkt en zichtbaar worden.</P>
        <P>Daarna betekent zichtbaarheid nog niet automatisch dat je veel bezoekers ontvangt. Het resultaat hangt onder andere af van:</P>
        <Lijst items={[
          "de concurrentie",
          "de kwaliteit van je content",
          "de duidelijkheid van je website",
          "de onderwerpen die je kiest",
          "de technische werking van de website",
          "het vertrouwen dat de website door de tijd heen opbouwt",
        ]} />
        <P>Wees voorzichtig met mensen die een gegarandeerde eerste positie beloven. Niemand kan een vaste positie in Google beloven.</P>
        <P>Meet vooruitgang daarom niet alleen aan inkomsten. Kijk in het begin ook naar:</P>
        <Lijst items={[
          "worden pagina's geïndexeerd?",
          "verschijnen er vertoningen?",
          "op welke zoekopdrachten wordt de website gevonden?",
          "klikken mensen door?",
          "welke artikelen beginnen langzaam te groeien?",
        ]} />
        <P>SEO is vaak een langzaam opstapelend proces. Wat je vandaag publiceert, kan later nog bezoekers opleveren. Maar alleen wanneer de pagina nuttig blijft en goed wordt onderhouden.</P>

        {/* ── 13. GELD VERDIENEN ── */}
        <H2 id="geld-verdienen">Hoe kun je geld verdienen met een blog?</H2>
        <P>Bezoekers alleen leveren niet automatisch geld op. Je hebt ook een passend verdienmodel nodig.</P>

        <H3>Affiliate marketing</H3>
        <P>Je kunt relevante producten of diensten aanbevelen via affiliate links. Wanneer iemand via jouw link klant wordt, kun je een vergoeding ontvangen.</P>
        <P>De aanbeveling moet passen bij de vraag van de bezoeker. Een artikel mag niet alleen bestaan om zoveel mogelijk links te plaatsen.</P>

        <H3>Digitale producten</H3>
        <P>Je kunt een eigen gids, template, planning of andere download aanbieden. Dit is vooral logisch wanneer je merkt dat bezoekers steeds dezelfde praktische hulp nodig hebben.</P>

        <H3>Diensten</H3>
        <P>Een blog kan laten zien wat je weet. Daardoor kunnen mensen je benaderen voor bijvoorbeeld schrijven, advies, ontwerp of andere diensten.</P>

        <H3>Eigen software of app</H3>
        <P>Een blog kan ook gebruikers aantrekken voor een eenvoudige online tool of app. Je content beantwoordt eerst de vraag. De app helpt de bezoeker daarna om iets praktisch uit te voeren.</P>

        <H3>E-mailmarketing</H3>
        <P>Een bezoeker komt niet altijd terug. Met een relevante gratis hulpbron kun je mensen de mogelijkheid geven zich in te schrijven voor e-mails. Daarmee kun je later nieuwe content en passende oplossingen delen.</P>

        <Samenvatting>
          <p>
            Kies niet eerst een willekeurig product om te promoten. Bouw eerst content rond
            een duidelijk onderwerp. Wanneer je begrijpt wat bezoekers nodig hebben, wordt
            ook duidelijker welk verdienmodel natuurlijk past.
          </p>
        </Samenvatting>

        {/* ── 14. FOUTEN ── */}
        <H2 id="fouten">Veelgemaakte fouten bij bloggen en SEO</H2>
        <P>Een veelgemaakte fout is schrijven zonder duidelijke richting.</P>
        <P>De ene week gaat een artikel over geld verdienen. De volgende week over reizen. Daarna over voeding.</P>
        <P>Zo ontstaat geen duidelijke doelgroep of inhoudelijke samenhang.</P>
        <P>Een andere fout is alleen naar zoekvolume kijken. Een groot zoekwoord lijkt aantrekkelijk, maar kan te breed of te competitief zijn voor een nieuwe website.</P>
        <P>Andere fouten zijn:</P>
        <Lijst items={[
          "zoekwoorden onnatuurlijk vaak herhalen",
          "meerdere pagina's maken met bijna dezelfde zoekintentie",
          "teksten volledig door AI laten produceren zonder controle of eigen waarde",
          "alleen voor zoekmachines schrijven",
          "ingewikkelde titels gebruiken",
          "geen interne links plaatsen",
          "te snel commerciële pagina's publiceren",
          "oude informatie nooit bijwerken",
          "resultaten of inkomsten garanderen",
          "na enkele weken stoppen omdat er nog weinig verkeer is",
        ]} />
        <P>De oplossing is niet iedere dag meer content publiceren. De oplossing is betere keuzes maken.</P>
        <P>Eén nuttige pagina die een duidelijke vraag beantwoordt, is waardevoller dan tien oppervlakkige pagina's.</P>

        {/* ── 15. STAPPENPLAN ── */}
        <H2 id="stappenplan">Stappenplan voor je eerste blog en SEO-content</H2>
        <P>Gebruik deze volgorde:</P>
        <GenummerdeLijst items={[
          "Kies één duidelijke doelgroep.",
          "Kies één hoofdonderwerp.",
          "Schrijf de belangrijkste beginnersvragen op.",
          "Groepeer vragen die dezelfde zoekintentie hebben.",
          "Kies één vraag voor je eerste artikel.",
          "Bekijk wat de zoeker werkelijk verwacht.",
          "Maak een logische H1-, H2- en H3-structuur.",
          "Schrijf eerst een volledig en behulpzaam antwoord.",
          "Voeg voorbeelden of eigen ervaring toe.",
          "Link naar één of twee relevante pagina's.",
          "Controleer de pagina op mobiel.",
          "Publiceer de pagina.",
          "Controleer later de resultaten in Google Search Console.",
          "Verbeter de pagina wanneer je nieuwe inzichten krijgt.",
        ]} />
        <P>Begin niet direct met vijftig artikelen. Maak eerst een kleine, sterke basis rond één onderwerp.</P>

        {/* ── 16. FAQ ── */}
        <H2 id="faq">Veelgestelde vragen over bloggen en SEO</H2>

        <FaqItem vraag="Moet ik goed kunnen schrijven om te bloggen?">
          <p>Je hoeft geen professionele schrijver te zijn. Je moet vooral duidelijk kunnen uitleggen wat iemand wil weten. Korte zinnen, voorbeelden en een logische volgorde zijn vaak belangrijker dan moeilijke woorden.</p>
        </FaqItem>

        <FaqItem vraag="Kan ik SEO zelf leren?">
          <p>De basis kun je zelf leren. Begin met zoekintentie, duidelijke pagina's, behulpzame content en interne links. Technische of zeer competitieve situaties kunnen later extra kennis of hulp vragen.</p>
        </FaqItem>

        <FaqItem vraag="Heb ik een betaalde zoekwoordtool nodig?">
          <p>Niet om te beginnen. Je kunt eerst vragen verzamelen via Google, forums, concurrenten en gesprekken met je doelgroep. Een betaalde tool wordt nuttiger wanneer je grotere hoeveelheden zoekwoorden wilt vergelijken en plannen.</p>
        </FaqItem>

        <FaqItem vraag="Hoe vaak moet ik een artikel publiceren?">
          <p>Er bestaat geen verplicht aantal. Kies een tempo waarmee je goede en gecontroleerde content kunt blijven maken. Kwaliteit en samenhang zijn belangrijker dan publiceren om alleen een schema vol te houden.</p>
        </FaqItem>

        <FaqItem vraag="Mag ik AI gebruiken om artikelen te schrijven?">
          <p>AI kan helpen bij onderzoek, structuur, ideeën en het verbeteren van teksten. Je blijft zelf verantwoordelijk voor juistheid, originaliteit en bruikbaarheid. Publiceer niet automatisch grote aantallen teksten zonder menselijke controle of echte toegevoegde waarde.</p>
        </FaqItem>

        <FaqItem vraag="Kan een nieuwe website nog bezoekers uit Google krijgen?">
          <p>Dat is mogelijk, maar niet gegarandeerd. Een nieuwe website moet eerst worden gevonden en vertrouwen opbouwen. Duidelijke onderwerpen, goede content en een logische structuur geven de website een betere basis.</p>
        </FaqItem>

        <FaqItem vraag="Wat is belangrijker: zoekwoorden of goede content?">
          <p>Ze werken samen. Zoekwoorden helpen je begrijpen hoe mensen zoeken. Goede content zorgt dat de bezoeker daadwerkelijk geholpen wordt. Een zoekwoord zonder goed antwoord heeft weinig waarde.</p>
        </FaqItem>

        <Scheiding />
        <P>Bloggen en SEO beginnen niet bij zoveel mogelijk artikelen publiceren.</P>
        <P>Ze beginnen bij één doelgroep, één onderwerp en één nuttige pagina.</P>
        <P>Onderzoek welke vraag iemand heeft. Geef daar een duidelijk en eerlijk antwoord op. Verbind de pagina daarna met andere relevante informatie.</P>
        <P>Zo groeit een website niet als een losse verzameling teksten, maar als een duidelijke route waarmee bezoekers steeds een stap verder kunnen.</P>

        {/* ── VERKEN OOK ── */}
        <div className="mt-20 pt-10 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }}>
          <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: COLORS.gold }}>
            Verken ook een andere route
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { titel: "Affiliate marketing",   href: "/affiliate-marketing" },
              { titel: "Digitale producten",    href: "/digitale-producten" },
              { titel: "Apps & AI",             href: "/apps-en-ai" },
              { titel: "Freelancen",             href: "/freelancen" },
            ].map((route) => (
              <a key={route.titel} href={route.href}
                className="font-body text-sm px-5 py-2.5 border rounded-xl transition-colors hover:shadow-sm"
                style={{ borderColor: "rgba(26,46,26,0.15)", color: COLORS.forest }}>
                {route.titel} →
              </a>
            ))}
          </div>
        </div>

        <LesNavigatie />
      </article>
    </div>
  );
}
