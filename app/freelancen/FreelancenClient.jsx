"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";
import Navigatie from "@/components/Navigatie";
import Footer from "@/components/Footer";

// AA-veilige, donkerdere varianten van goud/salie voor kleine tekstlabels
// (dezelfde merkkleur, voldoende contrast op cream/beige — zie WCAG 1.4.3).
const GOUD_TEKST = "#6b5419";
const SALIE_TEKST = "#3a5140";

const HOOFDSTUKKEN = [
  { id: "wat-is-freelancen",   titel: "Wat is freelancen?" },
  { id: "hoe-werkt",           titel: "Hoe werkt freelancen?" },
  { id: "voor-wie",            titel: "Voor wie is freelancen geschikt?" },
  { id: "diensten",            titel: "Welke diensten kun je aanbieden?" },
  { id: "eerste-dienst",       titel: "Hoe kies je je eerste freelance-dienst?" },
  { id: "doelgroep",           titel: "Hoe kies je een duidelijke doelgroep?" },
  { id: "ervaring",            titel: "Heb je ervaring nodig om te beginnen?" },
  { id: "portfolio",           titel: "Hoe maak je een eenvoudig portfolio?" },
  { id: "eerste-klanten",      titel: "Hoe vind je je eerste klanten?" },
  { id: "eerste-bericht",      titel: "Hoe schrijf je een goed eerste bericht?" },
  { id: "prijs",               titel: "Hoe bepaal je je prijs?" },
  { id: "offerte",             titel: "Hoe maak je een duidelijke offerte?" },
  { id: "afspraken",           titel: "Wat moet je vooraf afspreken?" },
  { id: "opdracht-verloop",    titel: "Hoe verloopt een opdracht praktisch?" },
  { id: "kosten",              titel: "Wat kost het om te beginnen?" },
  { id: "terugkerend",         titel: "Hoe krijg je terugkerende opdrachten?" },
  { id: "groeien",             titel: "Hoe kun je groeien als freelancer?" },
  { id: "fouten",              titel: "Veelgemaakte fouten bij freelancen" },
  { id: "stappenplan",         titel: "Een eenvoudig stappenplan om te beginnen" },
  { id: "faq",                 titel: "Veelgestelde vragen over freelancen" },
];

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8"
      style={{ color: COLORS.forest, opacity: 0.7 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <a href="/#routes" className="hover:underline">Routes</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Freelancen</span>
    </nav>
  );
}

function Inhoudsopgave() {
  return (
    <div className="mt-12 p-7 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
      <p className="font-body text-xs tracking-widest uppercase mb-4" style={{ color: GOUD_TEKST }}>
        In deze gids
      </p>
      <ol className="font-body space-y-3">
        {HOOFDSTUKKEN.map((h, i) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="hover:underline inline-flex items-baseline gap-3"
              style={{ color: COLORS.forest }}>
              <span className="font-display" style={{ color: SALIE_TEKST }}>{i + 1}</span>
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
        style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}>
        Beginner-vriendelijk
      </span>
      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: COLORS.sage }} />
      <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.7 }}>16 min leestijd</span>
      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: COLORS.sage }} />
      <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.7 }}>Bijgewerkt: juli 2026</span>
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
            style={{ color: SALIE_TEKST }}>{i + 1}.</span>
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
          style={{ color: SALIE_TEKST }}>← Alle routes</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>
          Terug naar het overzicht
        </span>
      </a>
      <a href="/digitale-producten" className="block p-6 rounded-2xl transition-shadow hover:shadow-sm sm:text-right"
        style={{ backgroundColor: TINTS.forest08 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: GOUD_TEKST }}>Volgende route</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>Digitale producten</span>
      </a>
    </nav>
  );
}

export default function FreelancenPagina({ uitgelichteGidsen }) {
  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: COLORS.cream }}>

      <Navigatie />

      <main>
      <article className="max-w-3xl mx-auto px-6 md:px-10 pt-14 pb-24">
        <Broodkruimel />

        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <span className="inline-block font-body text-xs px-2.5 py-1 rounded-full mb-6"
            style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}>
            Freelancen
          </span>
          <h1 className="font-display leading-[1.15] mb-6"
            style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Freelancen voor beginners: van vaardigheid naar je eerste klant
          </h1>
          <PaginaMeta />
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}>
          <P>Bij freelancen verkoop je geen fysiek product.</P>
          <P>Je helpt iemand met een vaardigheid, taak of resultaat en ontvangt daarvoor een vergoeding.</P>
          <P>Denk aan teksten schrijven, ontwerpen maken, administratie ondersteunen, video's bewerken of websites onderhouden.</P>
          <P>Je hoeft niet direct een volledig bedrijf op te bouwen. Je kunt beginnen met één duidelijke dienst voor één soort klant.</P>
          <P>Dat klinkt eenvoudig, maar ook bij freelancen moet je keuzes maken.</P>
          <P>Welke dienst bied je aan? Voor wie werk je? Wat vraag je als prijs? En hoe zorg je dat afspraken duidelijk zijn?</P>
          <P>In deze gids leer je hoe freelancen werkt en hoe je rustig toewerkt naar je eerste echte opdracht.</P>
        </motion.div>

        <Inhoudsopgave />

        {/* ── 1. WAT IS FREELANCEN ── */}
        <H2 id="wat-is-freelancen">Wat is freelancen?</H2>
        <P>Freelancen betekent dat je zelfstandig opdrachten uitvoert voor klanten.</P>
        <P>Je bent meestal niet vast in dienst bij die klant. In plaats daarvan maak je afspraken over een bepaalde taak, een project of een aantal uren werk.</P>
        <P>Een freelancer kan bijvoorbeeld helpen met:</P>
        <Lijst items={[
          "teksten schrijven",
          "ontwerpen maken",
          "administratieve ondersteuning",
          "websites bouwen of onderhouden",
          "video's bewerken",
          "vertalen",
          "klantenservice",
          "sociale media beheren",
          "zoekmachineoptimalisatie",
          "gegevens invoeren",
          "presentaties maken",
          "online onderzoek uitvoeren",
        ]} />
        <P>Je verkoopt dus vooral een vaardigheid en je tijd. Dat maakt freelancen anders dan affiliate marketing of digitale producten.</P>
        <P>Bij affiliate marketing verwijs je bezoekers naar producten van andere bedrijven. Bij digitale producten maak je iets dat meerdere keren verkocht kan worden.</P>
        <P>Als freelancer voer je meestal werk uit voor een specifieke klant.</P>

        {/* ── 2. HOE WERKT ── */}
        <H2 id="hoe-werkt">Hoe werkt freelancen?</H2>
        <P>Een freelance-opdracht begint meestal met een probleem of taak.</P>
        <P>Een klant heeft bijvoorbeeld teksten nodig voor een website, maar heeft geen tijd om die zelf te schrijven.</P>
        <P>De freelancer bespreekt wat nodig is en maakt afspraken over:</P>
        <Lijst items={[
          "de opdracht",
          "het gewenste resultaat",
          "de planning",
          "het aantal correctierondes",
          "de prijs",
          "de betaling",
          "de manier van communiceren",
        ]} />
        <P>Daarna voert de freelancer het werk uit. De klant controleert het resultaat en geeft eventueel feedback.</P>
        <P>Na goedkeuring wordt de opdracht afgerond en betaald volgens de gemaakte afspraken.</P>
        <P>In werkelijkheid verloopt niet iedere opdracht zo netjes. Daarom zijn duidelijke afspraken belangrijk.</P>
        <P>Hoe beter je vooraf vastlegt wat wel en niet bij de opdracht hoort, hoe kleiner de kans op misverstanden.</P>

        {/* ── 3. VOOR WIE ── */}
        <H2 id="voor-wie">Voor wie is freelancen geschikt?</H2>
        <P>Freelancen kan passen bij mensen die een praktische vaardigheid hebben of bereid zijn er één te leren.</P>
        <P>Je hoeft niet de beste specialist van het land te zijn. Je moet wel een klant betrouwbaar kunnen helpen met een duidelijk resultaat.</P>
        <P>Deze route kan bij je passen wanneer je:</P>
        <Lijst items={[
          "graag zelfstandig werkt",
          "duidelijke afspraken kunt maken",
          "verantwoordelijkheid kunt nemen",
          "bereid bent om klanten te zoeken",
          "feedback kunt ontvangen",
          "deadlines kunt respecteren",
          "een vaardigheid verder wilt ontwikkelen",
          "liever met klanten werkt dan een product bouwt",
        ]} />
        <P>Freelancen past minder goed wanneer je verwacht dat klanten vanzelf komen.</P>
        <P>Ook moet je rekening houden met wisselende inkomsten. Sommige maanden kunnen drukker zijn dan andere.</P>
        <P>Daarom is freelancen niet alleen het uitvoeren van werk. Je moet ook tijd besteden aan communicatie, administratie en het vinden van nieuwe opdrachten.</P>

        {/* ── 4. DIENSTEN ── */}
        <H2 id="diensten">Welke diensten kun je als freelancer aanbieden?</H2>
        <P>Je eerste dienst hoeft niet ingewikkeld te zijn. Een eenvoudige taak die een bedrijf tijd bespaart, kan al waardevol zijn.</P>
        <P>Diensten kunnen grofweg worden verdeeld in verschillende groepen.</P>

        <H3>Schrijven en content</H3>
        <Lijst items={[
          "blogartikelen",
          "productteksten",
          "nieuwsbrieven",
          "correctiewerk",
          "samenvattingen",
          "teksten voor websites",
        ]} />

        <H3>Ontwerp en creatief werk</H3>
        <Lijst items={[
          "eenvoudige afbeeldingen",
          "presentaties",
          "sociale-mediaberichten",
          "logo's",
          "documenten",
          "videobewerking",
        ]} />

        <H3>Technische ondersteuning</H3>
        <Lijst items={[
          "websites aanpassen",
          "pagina's toevoegen",
          "eenvoudige automatiseringen",
          "technische problemen onderzoeken",
          "gegevens beheren",
          "online tools instellen",
        ]} />

        <H3>Marketing en vindbaarheid</H3>
        <Lijst items={[
          "zoekwoordonderzoek",
          "SEO-content",
          "e-mailmarketing",
          "contentplanning",
          "sociale media beheren",
          "eenvoudige marktonderzoeken",
        ]} />

        <H3>Administratieve ondersteuning</H3>
        <Lijst items={[
          "afspraken plannen",
          "e-mails organiseren",
          "gegevens invoeren",
          "documenten voorbereiden",
          "klanten opvolgen",
          "online onderzoek",
        ]} />

        <P>Kies niet direct vijf diensten. Begin met één dienst die je duidelijk kunt uitleggen en betrouwbaar kunt uitvoeren.</P>

        {/* ── 5. EERSTE DIENST ── */}
        <H2 id="eerste-dienst">Hoe kies je je eerste freelance-dienst?</H2>
        <P>Begin niet met:</P>
        <Citaat>"Ik kan van alles."</Citaat>
        <P>Dat klinkt flexibel, maar maakt het voor een klant moeilijk om te begrijpen waarvoor hij jou moet inschakelen.</P>
        <P>Begin liever met één duidelijke zin. Bijvoorbeeld:</P>
        <Citaat>"Ik help kleine webshops met het schrijven van duidelijke productteksten."</Citaat>
        <P>Of:</P>
        <Citaat>"Ik help zelfstandigen met het organiseren en beantwoorden van hun zakelijke e-mails."</Citaat>
        <P>Een goede eerste dienst bestaat uit drie onderdelen:</P>
        <Lijst items={[
          "wie je helpt",
          "waarmee je helpt",
          "welk resultaat je probeert te bereiken",
        ]} />
        <P>Vraag jezelf af:</P>
        <Lijst items={[
          "Welke taak kan ik nu al redelijk uitvoeren?",
          "Welke taak wil ik verder leren?",
          "Welk probleem kost bedrijven tijd?",
          "Kan ik een duidelijk resultaat leveren?",
          "Kan ik voorbeelden van mijn werk maken?",
          "Is deze dienst eenvoudig uit te leggen?",
          "Wil ik dit werk regelmatig uitvoeren?",
        ]} />
        <P>Kies niet alleen iets omdat je hebt gehoord dat er veel geld mee te verdienen is. Kies iets dat je zorgvuldig kunt leveren.</P>

        {/* ── 6. DOELGROEP ── */}
        <H2 id="doelgroep">Hoe kies je een duidelijke doelgroep?</H2>
        <P>Een dienst voor iedereen is moeilijk te verkopen.</P>
        <P>Een duidelijke doelgroep helpt je om betere voorbeelden, teksten en aanbiedingen te maken.</P>
        <P>Vergelijk deze twee omschrijvingen:</P>
        <Citaat>"Ik schrijf teksten voor bedrijven."</Citaat>
        <P>En:</P>
        <Citaat>"Ik schrijf productteksten voor kleine webshops die hun assortiment willen uitbreiden."</Citaat>
        <P>De tweede omschrijving is duidelijker. Je begrijpt meteen:</P>
        <Lijst items={[
          "wie de klant is",
          "wat de freelancer doet",
          "waarom de klant hulp nodig kan hebben",
        ]} />
        <P>Een doelgroep kan gebaseerd zijn op:</P>
        <Lijst items={[
          "een beroep",
          "een branche",
          "een bedrijfsgrootte",
          "een terugkerend probleem",
          "een bepaald soort project",
        ]} />
        <P>Je hoeft niet voor altijd bij dezelfde doelgroep te blijven. Een specifieke start maakt het alleen makkelijker om je eerste aanbod en portfolio te bouwen.</P>

        {/* ── 7. ERVARING NODIG ── */}
        <H2 id="ervaring">Heb je ervaring nodig om te beginnen met freelancen?</H2>
        <P>Je hebt niet altijd betaalde klantopdrachten nodig om te laten zien wat je kunt. Je kunt zelf voorbeelden maken.</P>
        <P>Wil je productteksten schrijven? Kies dan enkele bestaande producten en maak eigen voorbeeldteksten.</P>
        <P>Wil je websites ontwerpen? Maak dan een eenvoudige voorbeeldpagina voor een fictief bedrijf.</P>
        <P>Wil je administratieve ondersteuning aanbieden? Maak een voorbeeld van een georganiseerd klantenoverzicht of opvolgsysteem.</P>
        <P>Zeg altijd eerlijk dat het om voorbeeldwerk gaat. Doe niet alsof je voor bedrijven hebt gewerkt die nooit klant zijn geweest.</P>
        <P>Je eerste portfolio hoeft niet groot te zijn. Twee of drie sterke, relevante voorbeelden zijn vaak duidelijker dan twintig willekeurige bestanden.</P>

        {/* ── 8. PORTFOLIO ── */}
        <H2 id="portfolio">Hoe maak je een eenvoudig freelance-portfolio?</H2>
        <P>Een portfolio laat zien wat een klant van je kan verwachten. Het hoeft niet direct een uitgebreide website te zijn.</P>
        <P>Een eenvoudig document of een kleine webpagina kan voldoende zijn. Een basisportfolio bevat:</P>
        <Lijst items={[
          "een korte uitleg van je dienst",
          "voor wie de dienst bedoeld is",
          "enkele voorbeelden",
          "een beschrijving van je werkwijze",
          "je contactmogelijkheid",
          "eventueel een startprijs of manier om een prijs aan te vragen",
        ]} />
        <P>Beschrijf bij ieder voorbeeld:</P>
        <Lijst items={[
          "wat het probleem was",
          "wat je hebt gemaakt",
          "welke keuzes je hebt gemaakt",
          "welk resultaat het werk probeert te bereiken",
        ]} />
        <P>Laat niet alleen het eindresultaat zien. Leg ook kort uit waarom het nuttig is.</P>
        <P>Een klant zoekt niet alleen iemand die iets moois kan maken. Hij zoekt iemand die zijn probleem begrijpt.</P>

        {/* ── 9. EERSTE KLANTEN ── */}
        <H2 id="eerste-klanten">Hoe vind je je eerste freelance-klanten?</H2>
        <P>Je eerste klanten komen meestal niet vanzelf. Je moet zichtbaar maken welke hulp je aanbiedt.</P>
        <P>Er zijn verschillende manieren om opdrachten te vinden.</P>

        <H3>Begin bij je bestaande netwerk</H3>
        <P>Vertel mensen duidelijk welke dienst je aanbiedt. Zeg niet alleen dat je "freelancer" bent. Leg uit waarmee je bedrijven of zelfstandigen helpt.</P>
        <P>Een bekende hoeft niet direct klant te worden. Hij kan je wel doorverwijzen naar iemand die hulp nodig heeft.</P>

        <H3>Benader passende bedrijven</H3>
        <P>Je kunt bedrijven zoeken die waarschijnlijk jouw hulp nodig hebben. Stuur geen algemene boodschap naar honderden bedrijven.</P>
        <P>Bekijk eerst de website of situatie van het bedrijf. Noem een concrete observatie en leg rustig uit hoe je kunt helpen.</P>

        <H3>Gebruik freelanceplatforms</H3>
        <P>Een freelanceplatform brengt klanten en freelancers samen. Dat kan handig zijn om ervaring op te doen. Houd wel rekening met:</P>
        <Lijst items={[
          "veel concurrentie",
          "platformkosten",
          "prijsdruk",
          "afhankelijkheid van de regels van het platform",
        ]} />
        <P>Gebruik een platform eventueel als één kanaal. Bouw niet je volledige toekomst op één externe website.</P>

        <H3>Deel behulpzame content</H3>
        <P>Je kunt ook kennis delen via artikelen, sociale media of een eigen website. Laat zien dat je het probleem van je doelgroep begrijpt.</P>
        <P>Verkoop niet in ieder bericht direct je dienst. Behulpzame content kan eerst vertrouwen opbouwen.</P>

        <H3>Vraag om doorverwijzingen</H3>
        <P>Een tevreden klant kan nieuwe klanten opleveren. Vraag na een goed afgeronde opdracht of de klant iemand kent die vergelijkbare hulp nodig heeft.</P>
        <P>Doe dit rustig en zonder druk.</P>

        {/* ── 10. EERSTE BERICHT ── */}
        <H2 id="eerste-bericht">Hoe schrijf je een goed eerste bericht naar een klant?</H2>
        <P>Een goed bericht is kort, persoonlijk en duidelijk. Begin niet met een lange uitleg over jezelf. Start bij de situatie van de klant.</P>
        <P>Een eenvoudig bericht kan deze opbouw volgen:</P>
        <GenummerdeLijst items={[
          "Laat zien dat je het bedrijf hebt bekeken.",
          "Noem één concreet probleem of verbeterpunt.",
          "Leg uit waarmee je kunt helpen.",
          "Geef aan wat een logische volgende stap is.",
        ]} />
        <P>Voorbeeld:</P>
        <Citaat>
          "Hallo, ik zag dat verschillende producten in jullie webshop nog maar een korte
          omschrijving hebben. Ik help kleine webshops met duidelijke productteksten die
          klanten snel uitleggen wat een product doet. Ik kan vrijblijvend één voorbeeldtekst
          maken, zodat jullie mijn werkwijze kunnen beoordelen."
        </Citaat>
        <P>Stuur geen beloftes die je niet kunt waarmaken. Zeg niet dat je gegarandeerd meer omzet of bezoekers oplevert.</P>
        <P>Je kunt wel uitleggen welk werk je uitvoert en welk doel je ermee probeert te ondersteunen.</P>

        {/* ── 11. PRIJS ── */}
        <H2 id="prijs">Hoe bepaal je je prijs als freelancer?</H2>
        <P>Er bestaat geen vaste prijs die voor iedere freelancer klopt. Je prijs hangt onder andere af van:</P>
        <Lijst items={[
          "je ervaring",
          "de moeilijkheid van de opdracht",
          "de tijd die nodig is",
          "de waarde voor de klant",
          "het aantal correctierondes",
          "de snelheid waarmee het werk nodig is",
          "bijkomende kosten",
          "de markt waarin je werkt",
        ]} />
        <P>Je kunt op verschillende manieren rekenen.</P>

        <H3>Uurtarief</H3>
        <P>Je rekent een bedrag per gewerkt uur. Dit is eenvoudig wanneer de omvang van de opdracht nog onzeker is.</P>
        <P>Maak wel duidelijke afspraken over hoeveel uren je verwacht nodig te hebben.</P>

        <H3>Vaste projectprijs</H3>
        <P>Je spreekt vooraf één bedrag af voor een duidelijk omschreven opdracht. Dat geeft de klant zekerheid.</P>
        <P>Het werkt alleen goed wanneer duidelijk is wat bij de opdracht hoort.</P>

        <H3>Prijs per onderdeel</H3>
        <P>Bij sommige diensten kun je rekenen per tekst, pagina, ontwerp, video of ander onderdeel. Ook hier moet duidelijk zijn wat de klant precies ontvangt.</P>

        <H3>Abonnement of vaste samenwerking</H3>
        <P>Een klant kan maandelijks een vast bedrag betalen voor terugkerend werk. Bijvoorbeeld voor een bepaald aantal artikelen, uren ondersteuning of maandelijkse updates.</P>
        <P>Dit is pas verstandig wanneer je weet hoeveel tijd het werk werkelijk kost.</P>

        <P>Begin niet automatisch met de laagste prijs. Een extreem lage prijs kan het moeilijk maken om zorgvuldig werk te leveren en voldoende tijd voor communicatie vrij te houden.</P>
        <P>Vraag ook geen hoog bedrag zonder te kunnen uitleggen welke waarde en werkzaamheden daarbij horen.</P>

        {/* ── 12. OFFERTE ── */}
        <H2 id="offerte">Hoe maak je een duidelijke offerte?</H2>
        <P>Een offerte laat zien wat je gaat uitvoeren, wat de klant ontvangt en hoeveel de opdracht kost.</P>
        <P>Het hoeft geen ingewikkeld document te zijn.</P>
        <P>Het belangrijkste is dat de klant en jij dezelfde verwachtingen hebben voordat het werk begint.</P>

        <H3>Beschrijf de opdracht duidelijk</H3>
        <P>Schrijf zo concreet mogelijk wat je gaat doen. Niet alleen:</P>
        <Citaat>"Website verbeteren."</Citaat>
        <P>Maar bijvoorbeeld:</P>
        <Citaat>"Vijf bestaande productpagina's herschrijven, inclusief titels, productomschrijvingen en één correctieronde."</Citaat>
        <P>Hoe duidelijker de opdracht is, hoe kleiner de kans dat er later discussie ontstaat over extra werk.</P>

        <H3>Vermeld wat de klant ontvangt</H3>
        <P>Maak duidelijk wat bij de prijs inbegrepen is. Denk aan:</P>
        <Lijst items={[
          "het aantal teksten, pagina's of ontwerpen",
          "de lengte of omvang",
          "het bestandsformaat",
          "het aantal correctierondes",
          "de opleverdatum",
          "eventuele ondersteuning na oplevering",
        ]} />
        <P>Vermeld ook wat niet inbegrepen is wanneer dat belangrijk is.</P>

        <H3>Zet de prijs en betaling duidelijk neer</H3>
        <P>Vermeld of je werkt met:</P>
        <Lijst items={[
          "een uurtarief",
          "een vaste projectprijs",
          "een prijs per onderdeel",
          "een voorschot",
          "betaling in delen",
        ]} />
        <P>Schrijf ook wanneer de klant moet betalen. Bijvoorbeeld vóór de start, binnen een bepaald aantal dagen of deels vooraf en deels na oplevering.</P>

        <H3>Maak afspraken over extra werk</H3>
        <P>Een opdracht kan tijdens het werk groter worden.</P>
        <P>De klant vraagt bijvoorbeeld extra pagina's, nieuwe functies of meer correctierondes.</P>
        <P>Leg daarom vooraf uit dat werk buiten de afgesproken opdracht apart wordt besproken en berekend.</P>
        <P>Dat beschermt niet alleen jou. Het voorkomt ook verrassingen voor de klant.</P>

        <H3>Vraag om duidelijke goedkeuring</H3>
        <P>Begin niet alleen omdat een klant mondeling zegt dat het "goed klinkt".</P>
        <P>Vraag om schriftelijke bevestiging van de offerte of opdracht. Dat kan via e-mail, een ondertekend document of een offertesysteem.</P>
        <P>Bewaar die bevestiging samen met de belangrijkste afspraken.</P>

        <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: GOUD_TEKST }}>
            Kort samengevat
          </p>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
            Een goede offerte beschrijft duidelijk wat je doet, wat de klant ontvangt,
            hoeveel het kost en wanneer er betaald wordt. Hoe duidelijker de offerte,
            hoe kleiner de kans op misverstanden tijdens de opdracht.
          </p>
        </div>

        {/* ── 13. AFSPRAKEN ── */}
        <H2 id="afspraken">Wat moet je vooraf met een klant afspreken?</H2>
        <P>Duidelijke afspraken beschermen zowel jou als de klant. Bespreek minimaal:</P>
        <Lijst items={[
          "wat je precies uitvoert",
          "wat de klant aanlevert",
          "wanneer je begint",
          "wanneer je oplevert",
          "hoeveel correctierondes inbegrepen zijn",
          "wat de prijs is",
          "wanneer de klant betaalt",
          "wat gebeurt bij extra werk",
          "hoe de opdracht kan worden stopgezet",
          "wie de rechten op het werk krijgt",
        ]} />
        <P>Zet belangrijke afspraken op schrift. Dat kan via een overeenkomst, opdrachtbevestiging of duidelijke e-mail.</P>
        <P>Mondelinge afspraken worden makkelijk verschillend onthouden.</P>
        <P>Bij grotere opdrachten kan een voorschot verstandig zijn.</P>
        <P>Welke zakelijke, fiscale en juridische regels gelden, verschilt per land en situatie. Controleer daarom altijd de actuele regels voor jouw eigen onderneming en woonplaats.</P>

        {/* ── 13. OPDRACHT VERLOOP ── */}
        <H2 id="opdracht-verloop">Hoe verloopt een freelance-opdracht praktisch?</H2>
        <P>Een duidelijke opdracht verloopt meestal in stappen.</P>

        <H3>Stap 1: kennismaking</H3>
        <P>Je bespreekt het probleem, het doel en wat de klant verwacht. Stel vragen voordat je een prijs noemt.</P>

        <H3>Stap 2: opdracht afbakenen</H3>
        <P>Je beschrijft wat je gaat maken en wat niet bij de opdracht hoort. Zo voorkom je dat het project steeds groter wordt zonder aangepaste prijs.</P>

        <H3>Stap 3: prijs en planning bevestigen</H3>
        <P>De klant weet wat het kost en wanneer het werk wordt geleverd.</P>

        <H3>Stap 4: informatie verzamelen</H3>
        <P>Je vraagt de bestanden, voorbeelden en uitleg die je nodig hebt. Begin niet wanneer belangrijke informatie ontbreekt.</P>

        <H3>Stap 5: werk uitvoeren</H3>
        <P>Je voert de opdracht uit volgens de afgesproken planning. Laat het op tijd weten wanneer je tegen een probleem aanloopt.</P>

        <H3>Stap 6: feedback verwerken</H3>
        <P>De klant geeft feedback binnen de afgesproken correctierondes. Extra wijzigingen kunnen als aanvullend werk worden besproken.</P>

        <H3>Stap 7: opleveren en factureren</H3>
        <P>Je levert de definitieve bestanden of werkzaamheden op. Daarna volgt betaling volgens de gemaakte afspraken.</P>

        <H3>Stap 8: evalueren</H3>
        <P>Vraag of de klant tevreden is en wat beter kon. Je kunt ook toestemming vragen om het werk als portfolio of referentie te gebruiken.</P>

        {/* ── 14. KOSTEN ── */}
        <H2 id="kosten">Wat kost het om te beginnen als freelancer?</H2>
        <P>Freelancen kan met relatief lage startkosten beginnen. Je hoeft meestal geen voorraad in te kopen. Mogelijke kosten zijn:</P>
        <Lijst items={[
          "computer of telefoon",
          "internet",
          "domeinnaam",
          "eenvoudige website",
          "zakelijke e-mail",
          "software voor je werk",
          "facturatie of boekhouding",
          "betaalverwerking",
          "eventuele opleiding",
          "verzekeringen of andere zakelijke verplichtingen",
        ]} />
        <P>Begin niet direct met meerdere dure abonnementen. Kies eerst je dienst. Bepaal daarna welke hulpmiddelen je werkelijk nodig hebt om die dienst goed te leveren.</P>
        <P>Houd ook rekening met onbetaalde tijd. Niet ieder uur is een factureerbaar uur. Je besteedt ook tijd aan:</P>
        <Lijst items={[
          "klanten zoeken",
          "gesprekken voeren",
          "offertes maken",
          "administratie",
          "leren",
          "correcties",
          "planning",
        ]} />
        <P>Daarom moet je prijs niet alleen de tijd van het uitvoerende werk dekken.</P>

        {/* ── 15. TERUGKEREND ── */}
        <H2 id="terugkerend">Hoe krijg je terugkerende freelance-opdrachten?</H2>
        <P>Steeds nieuwe klanten zoeken kost tijd. Daarom zijn terugkerende opdrachten waardevol.</P>
        <P>Een klant kan bijvoorbeeld iedere maand hulp nodig hebben met:</P>
        <Lijst items={[
          "content",
          "administratie",
          "websiteonderhoud",
          "klanten opvolgen",
          "ontwerpen",
          "video's",
          "rapportages",
          "technische controles",
        ]} />
        <P>Terugkerend werk ontstaat meestal nadat je eerst betrouwbaar hebt geleverd. Dat betekent:</P>
        <Lijst items={[
          "afspraken nakomen",
          "op tijd communiceren",
          "fouten eerlijk oplossen",
          "werk overzichtelijk opleveren",
          "begrijpen wat de klant probeert te bereiken",
        ]} />
        <P>Probeer een klant niet direct in een groot abonnement te duwen. Rond eerst één duidelijke opdracht goed af.</P>
        <P>Kijk daarna samen of er terugkerend werk bestaat dat werkelijk nuttig is.</P>

        {/* ── 16. GROEIEN ── */}
        <H2 id="groeien">Hoe kun je als freelancer groeien?</H2>
        <P>Groei betekent niet automatisch dat je zoveel mogelijk klanten moet aannemen. Je kunt ook groeien door:</P>
        <Lijst items={[
          "beter te worden in één dienst",
          "duidelijkere processen te gebruiken",
          "betere klanten te kiezen",
          "je prijs aan te passen",
          "terugkerende opdrachten op te bouwen",
          "onderdelen te automatiseren",
          "minder geschikte opdrachten te weigeren",
          "vanuit je ervaring een digitaal product te maken",
        ]} />
        <P>Misschien merk je dat klanten steeds dezelfde vragen stellen. Daaruit kan later een checklist, template, gids of training ontstaan.</P>
        <P>Freelancen kan zo een beginpunt worden voor de route Digitale producten.</P>
        <P>Maar begin niet direct met schaal. Leer eerst hoe je één klant goed helpt.</P>

        {/* ── 17. FOUTEN ── */}
        <H2 id="fouten">Veelgemaakte fouten bij freelancen</H2>
        <P>Een veelgemaakte fout is een te breed aanbod. Wanneer je alles aanbiedt, begrijpt een klant niet waarvoor hij jou moet kiezen.</P>
        <P>Een andere fout is beginnen zonder duidelijke afspraken. Daardoor ontstaan discussies over prijs, planning en extra werk.</P>
        <P>Andere veelgemaakte fouten zijn:</P>
        <Lijst items={[
          "te lage prijzen vragen uit onzekerheid",
          "gratis blijven werken om ervaring op te doen",
          "geen voorschot of betaalafspraak maken",
          "geen grens stellen aan correctierondes",
          "deadlines beloven die niet haalbaar zijn",
          "iedere klant aannemen",
          "alleen afhankelijk zijn van één platform",
          "slecht communiceren wanneer iets misloopt",
          "geen tijd reserveren voor administratie",
          "inkomsten verwarren met winst",
          "doen alsof je meer ervaring hebt dan werkelijk zo is",
          "te veel geld uitgeven aan tools voordat je klanten hebt",
        ]} />
        <P>Freelancen draait niet alleen om goed werk leveren. Betrouwbare communicatie en duidelijke afspraken zijn minstens zo belangrijk.</P>

        {/* ── 18. STAPPENPLAN ── */}
        <H2 id="stappenplan">Een eenvoudig stappenplan om te beginnen met freelancen</H2>
        <P>Gebruik deze volgorde:</P>
        <GenummerdeLijst items={[
          "Kies één vaardigheid die je kunt uitvoeren of gericht wilt leren.",
          "Kies één duidelijke dienst.",
          "Bepaal voor welke klant die dienst nuttig is.",
          "Beschrijf je aanbod in één zin.",
          "Maak twee of drie eerlijke voorbeelden.",
          "Zet je werk in een eenvoudig portfolio.",
          "Bepaal een eerste prijs of prijsstructuur.",
          "Schrijf een kort persoonlijk bericht voor potentiële klanten.",
          "Benader een klein aantal passende bedrijven.",
          "Bespreek de eerste opdracht zorgvuldig.",
          "Leg prijs, omvang en planning schriftelijk vast.",
          "Lever betrouwbaar en op tijd.",
          "Vraag om feedback en eventueel een referentie.",
          "Verbeter daarna pas je aanbod.",
        ]} />
        <P>Je eerste doel hoeft geen volledig inkomen te zijn. Je eerste doel kan één echte opdracht zijn waarmee je leert hoe het proces werkt.</P>

        {/* ── 19. FAQ ── */}
        <H2 id="faq">Veelgestelde vragen over freelancen</H2>

        <FaqItem vraag="Heb je een diploma nodig om freelancer te worden?">
          <p>Dat hangt af van de dienst en de regels die voor een beroep gelden. Voor veel digitale diensten is geen specifiek diploma vereist. Je moet wel eerlijk zijn over je kennis en alleen werk aannemen dat je zorgvuldig kunt uitvoeren.</p>
        </FaqItem>

        <FaqItem vraag="Kun je freelancen zonder ervaring?">
          <p>Je kunt beginnen zonder betaalde klantopdrachten. Maak eerst eigen voorbeeldwerk en oefen je dienst. Doe niet alsof voorbeeldprojecten echte klanten waren.</p>
        </FaqItem>

        <FaqItem vraag="Hoe vind je als beginner je eerste klant?">
          <p>Begin met een duidelijke dienst, een kleine doelgroep en enkele relevante voorbeelden. Benader daarna gericht mensen of bedrijven die waarschijnlijk met dat probleem te maken hebben. Een persoonlijk bericht werkt meestal beter dan een algemene massamailing.</p>
        </FaqItem>

        <FaqItem vraag="Moet je meteen een website hebben?">
          <p>Niet altijd. Een eenvoudig portfolio kan voldoende zijn voor je eerste gesprekken. Een eigen website wordt later nuttiger voor vertrouwen, vindbaarheid en controle over je presentatie.</p>
        </FaqItem>

        <FaqItem vraag="Hoeveel kun je verdienen als freelancer?">
          <p>Daar bestaat geen vast bedrag voor. Het hangt af van je dienst, ervaring, klanten, prijzen, beschikbare tijd en zakelijke kosten. Wees voorzichtig met voorbeelden die alleen omzet tonen en kosten of onbetaalde uren vergeten.</p>
        </FaqItem>

        <FaqItem vraag="Moet je gratis werken om een portfolio te maken?">
          <p>Nee. Je kunt eigen voorbeeldprojecten maken. Een kleine testopdracht kan soms bewust worden ingezet, maar maak vooraf duidelijke afspraken en voorkom dat gratis werk de standaard wordt.</p>
        </FaqItem>

        <FaqItem vraag="Is freelancen hetzelfde als een eigen bedrijf?">
          <p>Als freelancer werk je zelfstandig en krijg je te maken met zakelijke, fiscale en administratieve verplichtingen. De precieze regels verschillen per land en situatie. Controleer daarom altijd wat voor jou nodig is voordat je betaalde opdrachten aanneemt.</p>
        </FaqItem>

        <FaqItem vraag="Kan AI helpen bij freelancen?">
          <p>AI kan helpen bij onderzoek, ideeën, structuur, communicatie en bepaalde onderdelen van het werk. Je blijft verantwoordelijk voor de kwaliteit, juistheid, vertrouwelijkheid en het eindresultaat. Deel geen gevoelige klantinformatie zonder toestemming in een AI-tool.</p>
        </FaqItem>

        <Scheiding />
        <P>Freelancen begint niet met een logo, duur abonnement of uitgebreid bedrijf.</P>
        <P>Het begint met één vaardigheid waarmee je iemand betrouwbaar kunt helpen.</P>
        <P>Kies één dienst. Kies één soort klant. Maak enkele eerlijke voorbeelden. Zoek daarna één passende eerste opdracht.</P>
        <P>Je hoeft niet direct alles te kunnen. Maar wat je belooft, moet je wel zorgvuldig uitvoeren.</P>
        <P>Eerst één klant goed helpen. Daarna kun je rustig verder bouwen.</P>

        {/* ── VERKEN OOK ── */}
        <div className="mt-20 pt-10 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }}>
          <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: GOUD_TEKST }}>
            Verken ook een andere route
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { titel: "Bloggen & SEO",       href: "/bloggen-en-seo" },
              { titel: "Digitale producten",  href: "/digitale-producten" },
              { titel: "Apps & AI",            href: "/apps-en-ai" },
              { titel: "Affiliate marketing", href: "/affiliate-marketing" },
              { titel: "E-commerce",           href: "/e-commerce" },
            ].map((route) => (
              <a key={route.titel} href={route.href}
                className="font-body text-sm px-5 py-2.5 border rounded-xl transition-colors hover:shadow-sm"
                style={{ borderColor: "rgba(26,46,26,0.15)", color: COLORS.forest }}>
                {route.titel} →
              </a>
            ))}
          </div>
        </div>

        {uitgelichteGidsen && uitgelichteGidsen.length > 0 && (
          <div className="mt-16 pt-12 border-t" style={{ borderColor: TINTS.forest10 }}>
            <h2
              className="font-display mb-6"
              style={{ color: COLORS.forest, fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)" }}
            >
              Verdiepende gidsen
            </h2>
            <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {uitgelichteGidsen.map(({ article }) => (
                <li key={article.slug}>
                  <a
                    href={`/${article.slug}`}
                    className="flex h-full flex-col justify-between rounded-2xl border px-6 py-5 transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      borderColor: "rgba(200, 145, 58, 0.24)",
                      background: "linear-gradient(155deg, #fbf8f1 0%, #f5f2eb 72%, #f1eadc 100%)",
                      boxShadow: "0 6px 20px -10px rgba(26,46,26,0.12)",
                      color: COLORS.forest,
                    }}
                  >
                    <span className="font-body text-sm font-medium leading-snug">
                      {article.title}
                    </span>
                    <span
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: COLORS.forest }}
                    >
                      Lees de gids
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" style={{ color: COLORS.gold }} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <LesNavigatie />
      </article>
      </main>

      <Footer />
    </div>
  );
}
