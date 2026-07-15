"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";

const FONT_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600&display=swap');
  .font-display { font-family: 'Playfair Display', serif; }
  .font-body { font-family: 'Inter', sans-serif; }
`;

const HOOFDSTUKKEN = [
  { id: "wat-is-digitaal-product", titel: "Wat is een digitaal product?" },
  { id: "hoe-werken",              titel: "Hoe werken digitale producten?" },
  { id: "waarom-kiezen",           titel: "Waarom kiezen mensen voor digitale producten?" },
  { id: "voor-wie",                titel: "Voor wie is deze route geschikt?" },
  { id: "soorten",                 titel: "Welke soorten digitale producten bestaan er?" },
  { id: "goed-idee",               titel: "Hoe kies je een goed idee?" },
  { id: "controleren",             titel: "Hoe controleer je of mensen je product nodig hebben?" },
  { id: "eerste-product",          titel: "Hoe maak je je eerste digitale product?" },
  { id: "waardevol",               titel: "Hoe zorg je dat een digitaal product waardevol is?" },
  { id: "ai-gebruiken",            titel: "Mag je AI gebruiken om een product te maken?" },
  { id: "prijs",                   titel: "Hoe bepaal je de prijs?" },
  { id: "verkooppagina",           titel: "Hoe maak je een duidelijke verkooppagina?" },
  { id: "verkopen",                titel: "Waar kun je digitale producten verkopen?" },
  { id: "klanten-vinden",          titel: "Hoe vinden klanten je digitale product?" },
  { id: "leveren",                 titel: "Hoe lever je een digitaal product aan klanten?" },
  { id: "kosten",                  titel: "Wat kost het om een digitaal product te maken?" },
  { id: "geld-verdienen",          titel: "Hoe kun je geld verdienen met digitale producten?" },
  { id: "fouten",                  titel: "Veelgemaakte fouten bij digitale producten" },
  { id: "stappenplan",             titel: "Een eenvoudig stappenplan voor je eerste digitale product" },
  { id: "faq",                     titel: "Veelgestelde vragen over digitale producten" },
];

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8"
      style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <a href="/#routes" className="hover:underline">Routes</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Digitale producten</span>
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
      <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>18 min leestijd</span>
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

function P({ children, strong }) {
  return (
    <p className="font-body text-base md:text-lg leading-relaxed mt-4"
      style={{ color: COLORS.forest, opacity: 0.85, fontWeight: strong ? 500 : 400 }}>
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
      <a href="/apps-en-ai" className="block p-6 rounded-2xl transition-shadow hover:shadow-sm sm:text-right"
        style={{ backgroundColor: TINTS.forest08 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.gold }}>Volgende route</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>Apps & AI</span>
      </a>
    </nav>
  );
}

export default function DigitaleProductenPagina() {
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
            Digitale producten
          </span>
          <h1 className="font-display leading-[1.15] mb-6"
            style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Digitale producten maken en verkopen: de beginnersroute
          </h1>
          <PaginaMeta />
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}>
          <P>Een digitaal product maak je één keer en kun je daarna meerdere keren online verkopen.</P>
          <P>Denk bijvoorbeeld aan een gids, template, planner, werkboek, cursus of andere download.</P>
          <P>Dat klinkt aantrekkelijk.</P>
          <P>Je hoeft geen voorraad in te kopen, geen pakketten te verzenden en geen magazijn te beheren.</P>
          <P>Maar dat betekent niet dat ieder digitaal product vanzelf verkoopt.</P>
          <P>Je hebt nog steeds een duidelijk probleem, een bruikbare oplossing, vertrouwen en een manier nodig om de juiste mensen te bereiken.</P>
          <P>
            In deze gids leer je hoe digitale producten werken, welke soorten je kunt maken en
            hoe je klein begint zonder maanden te werken aan iets waarvan je niet weet of
            iemand het nodig heeft.
          </P>
        </motion.div>

        <Inhoudsopgave />

        {/* ── 1. WAT IS ── */}
        <H2 id="wat-is-digitaal-product">Wat is een digitaal product?</H2>
        <P>Een digitaal product is een product dat online wordt gemaakt, verkocht en geleverd.</P>
        <P>De klant ontvangt dus geen fysiek pakket. In plaats daarvan krijgt hij bijvoorbeeld toegang tot:</P>
        <Lijst items={[
          "een pdf",
          "een template",
          "een spreadsheet",
          "een online cursus",
          "een audiobestand",
          "een ontwerpbestand",
          "een werkboek",
          "een digitaal hulpmiddel",
          "een verzameling instructies of bronnen",
        ]} />
        <P>Een digitaal product kan automatisch worden geleverd nadat iemand heeft betaald. Dat maakt het anders dan een dienst.</P>
        <P>Bij een dienst verkoop je meestal je tijd. Denk aan schrijven, ontwerpen, advies geven of websites bouwen.</P>
        <P>Bij een digitaal product maak je iets dat meerdere klanten kunnen gebruiken zonder dat je het voor iedere klant opnieuw volledig hoeft te maken.</P>
        <P>Dat kan ruimte geven om te groeien. Maar alleen wanneer het product werkelijk nuttig is.</P>
        <P>Een bestand op zichzelf heeft weinig waarde. De waarde zit in het probleem dat het voor de klant helpt oplossen.</P>

        {/* ── 2. HOE WERKEN ── */}
        <H2 id="hoe-werken">Hoe werken digitale producten?</H2>
        <P>Het basisproces is eenvoudig.</P>
        <P>Je kiest een probleem. Daarna maak je een digitaal product dat helpt om dat probleem sneller, makkelijker of duidelijker op te lossen.</P>
        <P>Je plaatst het product op een eigen website of verkoopplatform. Een klant bekijkt de uitleg, rekent af en ontvangt daarna toegang tot het product.</P>
        <P>In de praktijk moet je vooraf over meer nadenken. Je moet bijvoorbeeld bepalen:</P>
        <Lijst items={[
          "voor wie het product bedoeld is",
          "welk probleem je oplost",
          "wat de klant precies ontvangt",
          "hoeveel uitleg nodig is",
          "hoe de betaling verloopt",
          "hoe het product wordt geleverd",
          "wat je doet bij vragen of problemen",
          "hoe mensen het product vinden",
        ]} />
        <P>Een digitaal product kan automatisch worden geleverd. Maar het werk vóór de verkoop verdwijnt niet.</P>
        <P>Je moet onderzoeken, maken, testen, uitleggen en verbeteren.</P>

        {/* ── 3. WAAROM KIEZEN ── */}
        <H2 id="waarom-kiezen">Waarom kiezen mensen voor digitale producten?</H2>
        <P>Digitale producten hebben enkele duidelijke voordelen.</P>
        <P>Je hoeft meestal geen fysieke voorraad te kopen. Er zijn geen dozen die beschadigd kunnen aankomen. Je hoeft niet voor iedere bestelling naar een afhaalpunt.</P>
        <P>En hetzelfde product kan aan meerdere klanten worden geleverd. Daardoor zijn de kosten per extra verkoop vaak lager dan bij een fysiek product.</P>
        <P>Toch is "geen voorraad" niet hetzelfde als "geen risico".</P>
        <P>Je kunt veel tijd besteden aan een product dat niemand wil kopen. Je kunt een mooi ontwerp maken dat het probleem niet goed oplost. Of je kunt ontdekken dat mensen de uitleg niet begrijpen.</P>
        <P>Het grootste risico zit daarom vaak niet in voorraad. Het zit in tijd besteden aan het verkeerde idee.</P>
        <P>Daarom beginnen we niet met maandenlang maken. We beginnen met controleren of het probleem belangrijk genoeg is.</P>

        {/* ── 4. VOOR WIE ── */}
        <H2 id="voor-wie">Voor wie is deze route geschikt?</H2>
        <P>Digitale producten passen goed bij mensen die kennis, ervaring of een handig systeem kunnen omzetten in een bruikbaar hulpmiddel.</P>
        <P>Je hoeft geen bekende expert te zijn. Je moet wel bereid zijn om een onderwerp duidelijk uit te leggen en het product vanuit de gebruiker te bekijken.</P>
        <P>Deze route kan bij je passen wanneer je:</P>
        <Lijst items={[
          "graag informatie organiseert",
          "een onderwerp eenvoudig kunt uitleggen",
          "vaak dezelfde vragen krijgt",
          "een handig eigen systeem gebruikt",
          "graag schrijft, ontwerpt of structureert",
          "iets wilt verkopen zonder fysieke voorraad",
          "bereid bent om feedback te verwerken",
        ]} />
        <P>Digitale producten passen minder goed wanneer je alleen iets wilt maken omdat je hebt gehoord dat het passief inkomen kan opleveren.</P>
        <P>Een product verkoopt niet omdat het digitaal is. Het verkoopt wanneer de juiste persoon begrijpt welke waarde het biedt.</P>

        {/* ── 5. SOORTEN ── */}
        <H2 id="soorten">Welke soorten digitale producten bestaan er?</H2>
        <P>Er zijn veel soorten digitale producten. Voor een beginner is het verstandig om eerst een eenvoudige vorm te kiezen.</P>

        <H3>Gidsen en e-books</H3>
        <P>Een gids helpt iemand om een onderwerp stap voor stap te begrijpen of een doel te bereiken.</P>
        <P>Een goede gids is niet alleen een lange verzameling tekst. Hij geeft structuur, voorbeelden en een duidelijke volgorde.</P>

        <H3>Templates</H3>
        <P>Een template geeft iemand een bruikbare basis die hij zelf kan aanpassen. Denk aan:</P>
        <Lijst items={[
          "planningen",
          "e-mails",
          "budgetoverzichten",
          "contentkalenders",
          "offertes",
          "werkbladen",
          "presentaties",
          "documenten",
        ]} />
        <P>De waarde zit vooral in tijd besparen.</P>

        <H3>Checklists en werkboeken</H3>
        <P>Een checklist helpt iemand om niets te vergeten. Een werkboek helpt iemand om actief na te denken, keuzes te maken of stappen uit te voeren.</P>
        <P>Deze producten zijn vaak geschikt voor beginners, omdat ze klein en praktisch kunnen blijven.</P>

        <H3>Spreadsheets en calculators</H3>
        <P>Een spreadsheet kan berekeningen, planningen of overzichten eenvoudiger maken. De klant hoeft dan niet zelf een systeem vanaf nul op te bouwen.</P>
        <P>Controleer berekeningen altijd zorgvuldig voordat je het product verkoopt.</P>

        <H3>Online cursussen</H3>
        <P>Een cursus bevat meestal meerdere lessen rond één duidelijk resultaat. Een cursus vraagt meer werk dan een eenvoudige gids. Je hebt lesmateriaal, uitleg, structuur en vaak ondersteuning nodig.</P>
        <P>Begin daarom niet automatisch met een grote cursus. Een kleine gids of workshop kan eerst aantonen waar mensen hulp bij nodig hebben.</P>

        <H3>Ontwerpen en creatieve bestanden</H3>
        <P>Denk aan illustraties, pictogrammen, printbare materialen, patronen of andere ontwerpbestanden. De klant koopt dan het recht om het bestand volgens jouw voorwaarden te gebruiken.</P>
        <P>Maak altijd duidelijk wat iemand wel en niet met het bestand mag doen.</P>

        <H3>Digitale hulpmiddelen</H3>
        <P>Een digitaal hulpmiddel kan een database, dashboard, promptsysteem of kleine interactieve tool zijn.</P>
        <P>Wanneer het product zich meer gedraagt als software of een app, sluit de route Apps & AI waarschijnlijk beter aan.</P>

        {/* ── 6. GOED IDEE ── */}
        <H2 id="goed-idee">Hoe kies je een goed idee voor een digitaal product?</H2>
        <P>Begin niet met de vraag:</P>
        <Citaat>"Wat kan ik maken?"</Citaat>
        <P>Begin met:</P>
        <Citaat>"Waar heeft iemand regelmatig moeite mee?"</Citaat>
        <P>Een goed digitaal product lost meestal één duidelijk probleem op. Het helpt iemand bijvoorbeeld om:</P>
        <Lijst items={[
          "tijd te besparen",
          "overzicht te krijgen",
          "fouten te voorkomen",
          "sneller een taak uit te voeren",
          "een onderwerp te begrijpen",
          "een plan te volgen",
          "niet vanaf nul te hoeven beginnen",
        ]} />
        <P>Vraag jezelf af:</P>
        <Lijst items={[
          "Voor wie maak ik dit?",
          "Wat probeert die persoon te bereiken?",
          "Waar loopt hij vast?",
          "Hoe lost hij het nu op?",
          "Wat kost hem daarbij tijd of moeite?",
          "Kan mijn product één onderdeel duidelijk makkelijker maken?",
          "Kan ik het resultaat in één zin uitleggen?",
        ]} />
        <P>"Een planner voor iedereen" is breed.</P>
        <P>"Een eenvoudige weekplanner voor mensen met wisselende diensten" is duidelijker.</P>
        <P>Een specifieke eerste doelgroep maakt het makkelijker om inhoud, vorm en uitleg te kiezen.</P>

        {/* ── 7. CONTROLEREN ── */}
        <H2 id="controleren">Hoe controleer je of mensen je product nodig hebben?</H2>
        <P>Veel beginners maken eerst het volledige product en zoeken daarna pas klanten.</P>
        <P>Draai die volgorde om. Controleer eerst of het probleem werkelijk bestaat. Je kunt daarvoor:</P>
        <Lijst items={[
          "vragen van mensen verzamelen",
          "reacties en forums bekijken",
          "zoekopdrachten onderzoeken",
          "bestaande producten en beoordelingen bestuderen",
          "met enkele mensen uit de doelgroep praten",
          "een eenvoudige voorbeeldpagina maken",
          "een kleine gratis of betaalde testversie aanbieden",
        ]} />
        <P>Let vooral op terugkerende problemen. Eén losse opmerking is nog geen bewijs dat veel mensen een product nodig hebben.</P>
        <P>Ook concurrentie is niet automatisch slecht. Bestaande producten kunnen aantonen dat mensen voor een oplossing willen betalen.</P>
        <P>De vraag is dan niet alleen of er concurrenten zijn. De vraag is:</P>
        <Citaat>Kun jij een duidelijkere, specifiekere of makkelijkere oplossing bieden?</Citaat>

        <H3>Test het idee voordat je maanden bouwt</H3>
        <P>Je eerste test hoeft niet perfect te zijn. Je kunt het idee in gewone taal uitleggen en vragen:</P>
        <Lijst items={[
          "Begrijp je wat dit product doet?",
          "Zou dit je werkelijk helpen?",
          "Welk onderdeel mis je?",
          "Wat gebruik je nu?",
          "Zou je hiervoor betalen?",
          "Waarom wel of niet?",
        ]} />
        <P>Mensen zeggen soms sneller dat een idee goed klinkt dan dat ze werkelijk willen betalen. Kijk daarom niet alleen naar complimenten.</P>
        <P>Let vooral op gedrag, concrete interesse en bereidheid om het product te gebruiken.</P>

        {/* ── 8. EERSTE PRODUCT ── */}
        <H2 id="eerste-product">Hoe maak je je eerste digitale product?</H2>
        <P>Begin met de kleinste versie die het belangrijkste probleem oplost. Je hoeft niet meteen een pakket van honderd pagina's te maken.</P>

        <H3>Stap 1: bepaal het resultaat</H3>
        <P>Schrijf in één zin wat de klant na gebruik van het product beter kan. Bijvoorbeeld:</P>
        <Citaat>"Deze planner helpt mensen met wisselende diensten om werk, slaap en afspraken per week te organiseren."</Citaat>
        <P>Dat is duidelijker dan:</P>
        <Citaat>"Een mooie planner voor een beter leven."</Citaat>

        <H3>Stap 2: bepaal wat noodzakelijk is</H3>
        <P>Schrijf alleen de onderdelen op die nodig zijn om het beloofde resultaat te bereiken.</P>
        <P>Extra pagina's en bonussen maken een product niet automatisch beter. Ze kunnen de klant juist overweldigen.</P>

        <H3>Stap 3: maak een eenvoudige eerste versie</H3>
        <P>Gebruik een vorm die bij het probleem past. Een korte checklist heeft geen uitgebreide videocursus nodig. Een berekening werkt misschien beter in een spreadsheet dan in een pdf.</P>
        <P>Kies dus niet eerst het formaat dat jij leuk vindt. Kies het formaat dat voor de gebruiker het handigst is.</P>

        <H3>Stap 4: test het product</H3>
        <P>Laat enkele mensen het product gebruiken zonder dat jij iedere stap uitlegt. Let op:</P>
        <Lijst items={[
          "begrijpen ze wat ze moeten doen?",
          "missen ze informatie?",
          "werkt ieder bestand?",
          "zijn de instructies duidelijk?",
          "staan er fouten in?",
          "werkt het product op verschillende apparaten?",
          "bereiken ze het beloofde resultaat?",
        ]} />

        <H3>Stap 5: verbeter de grootste problemen</H3>
        <P>Los eerst fouten en onduidelijkheden op. Voeg niet automatisch meer pagina's, video's of bonussen toe.</P>
        <P>Een klein product dat duidelijk werkt is waardevoller dan een groot product dat onoverzichtelijk is.</P>

        {/* ── 9. WAARDEVOL ── */}
        <H2 id="waardevol">Hoe zorg je dat een digitaal product waardevol is?</H2>
        <P>Een mooi ontwerp kan helpen. Maar een product wordt niet waardevol door kleuren en lettertypes alleen.</P>
        <P>De echte waarde zit in bruikbaarheid. Een sterk digitaal product is:</P>
        <Lijst items={[
          "duidelijk",
          "makkelijk te gebruiken",
          "gericht op één doelgroep",
          "opgebouwd rond één resultaat",
          "zorgvuldig gecontroleerd",
          "eerlijk beschreven",
          "anders of beter dan gratis losse informatie",
        ]} />
        <P>Je hoeft geen volledig nieuw onderwerp te bedenken. Veel informatie is al gratis online beschikbaar. Mensen betalen vaak voor:</P>
        <Lijst items={[
          "een duidelijke volgorde",
          "tijdsbesparing",
          "een kant-en-klaar systeem",
          "voorbeelden",
          "een specifieke toepassing",
          "gemak",
          "een oplossing die bij hun situatie past",
        ]} />
        <P>Voeg daarom eigen waarde toe. Dat kan bestaan uit je ervaring, voorbeelden, instructies, berekeningen, keuzes of een structuur die iemand niet zelf hoeft te bedenken.</P>

        {/* ── 10. AI GEBRUIKEN ── */}
        <H2 id="ai-gebruiken">Mag je AI gebruiken om een digitaal product te maken?</H2>
        <P>AI kan helpen bij het verzamelen van ideeën, het maken van een eerste structuur en het verbeteren van teksten.</P>
        <P>Maar AI maakt niet automatisch een goed product. Je blijft zelf verantwoordelijk voor:</P>
        <Lijst items={[
          "de juistheid",
          "de kwaliteit",
          "de originaliteit",
          "de bruikbaarheid",
          "de rechten op gebruikte materialen",
          "de verwachtingen die je bij de klant wekt",
        ]} />
        <P>Publiceer geen ongecontroleerde AI-tekst als betaald product. Controleer feiten. Verwijder herhaling en algemene opvulling. Voeg eigen voorbeelden, ervaring en keuzes toe.</P>
        <P>Een klant betaalt niet alleen voor hoeveelheid tekst. Hij betaalt voor een betrouwbare oplossing.</P>
        <P>AI mag het werk ondersteunen. Het mag niet de reden zijn dat kwaliteit en controle verdwijnen.</P>

        {/* ── 11. PRIJS ── */}
        <H2 id="prijs">Hoe bepaal je de prijs van een digitaal product?</H2>
        <P>Er bestaat geen perfecte prijs die voor ieder product werkt.</P>
        <P>De prijs hangt niet alleen af van hoeveel pagina's of bestanden iemand ontvangt.</P>
        <P>Een korte template kan veel waarde hebben wanneer hij iemand uren werk bespaart. Een lang e-book kan weinig waarde hebben wanneer het vooral algemene informatie bevat.</P>
        <P>Kijk daarom naar:</P>
        <Lijst items={[
          "welk probleem je oplost",
          "hoeveel tijd of moeite je bespaart",
          "hoe specifiek het product is",
          "welke alternatieven bestaan",
          "hoeveel ondersteuning je biedt",
          "voor welke doelgroep je het maakt",
          "hoe uitgebreid het product is",
        ]} />
        <P>Begin met een prijs die je eerlijk kunt uitleggen. Je kunt later testen of de prijs past bij de verwachtingen van klanten.</P>
        <P>Maak het product niet kunstmatig duur door tientallen nutteloze bonussen toe te voegen. En verkoop het ook niet automatisch te goedkoop uit onzekerheid.</P>
        <P>Een lage prijs kan meer klanten aantrekken. Maar ook meer vragen, minder ruimte voor ondersteuning en een lagere waardebeleving geven.</P>

        <H3>Eenmalige betaling of abonnement?</H3>
        <P>De meeste eenvoudige downloads passen bij een eenmalige betaling.</P>
        <P>Een abonnement past alleen wanneer je blijvende waarde levert. Bijvoorbeeld:</P>
        <Lijst items={[
          "regelmatig nieuwe inhoud",
          "actuele gegevens",
          "nieuwe templates",
          "toegang tot een doorlopend hulpmiddel",
          "voortdurende ondersteuning",
        ]} />
        <P>Vraag geen maandelijkse betaling voor een product dat na één download geen nieuwe waarde meer geeft.</P>

        {/* ── 12. VERKOOPPAGINA ── */}
        <H2 id="verkooppagina">Hoe maak je een duidelijke verkooppagina?</H2>
        <P>Een digitaal product verkoopt niet alleen omdat het goed gemaakt is.</P>
        <P>Een bezoeker moet ook snel begrijpen:</P>
        <Lijst items={[
          "voor wie het product bedoeld is",
          "welk probleem het oplost",
          "wat hij precies ontvangt",
          "hoe het product hem helpt",
          "hoeveel het kost",
          "wat er na betaling gebeurt",
        ]} />
        <P>Een verkooppagina hoeft niet overdreven of schreeuwerig te zijn.</P>
        <P>Duidelijkheid is belangrijker dan grote beloftes.</P>

        <H3>Begin bij het probleem</H3>
        <P>Laat eerst zien dat je begrijpt waar de klant mee worstelt.</P>
        <P>Beschrijf het probleem concreet en herkenbaar. Schrijf niet alleen:</P>
        <Citaat>"Deze planner helpt je productiever te worden."</Citaat>
        <P>Maar bijvoorbeeld:</P>
        <Citaat>"Deze weekplanner helpt mensen met wisselende diensten om werk, slaap en afspraken in één overzicht te zetten."</Citaat>
        <P>De tweede uitleg maakt duidelijker voor wie het product is en wat het doet.</P>

        <H3>Leg het resultaat duidelijk uit</H3>
        <P>Vertel wat iemand na gebruik van het product beter kan.</P>
        <P>Wees eerlijk en specifiek. Beloof geen resultaten die je niet kunt garanderen.</P>
        <P>Je kunt wel uitleggen dat het product helpt om:</P>
        <Lijst items={[
          "tijd te besparen",
          "meer overzicht te krijgen",
          "een taak makkelijker uit te voeren",
          "fouten te voorkomen",
          "niet vanaf nul te hoeven beginnen",
        ]} />

        <H3>Laat zien wat de klant ontvangt</H3>
        <P>Maak duidelijk welke bestanden of onderdelen inbegrepen zijn. Denk aan:</P>
        <Lijst items={[
          "aantal templates",
          "bestandsformaten",
          "pagina's of lessen",
          "instructies",
          "voorbeelden",
          "eventuele updates",
          "ondersteuning",
        ]} />
        <P>Gebruik indien mogelijk afbeeldingen of voorbeelden van het echte product. Zo weet de klant beter wat hij koopt.</P>

        <H3>Beantwoord belangrijke twijfels</H3>
        <P>Een bezoeker kan vragen hebben voordat hij koopt. Bijvoorbeeld:</P>
        <Lijst items={[
          "Werkt het bestand op mijn apparaat?",
          "Heb ik speciale software nodig?",
          "Is het geschikt voor beginners?",
          "Krijg ik direct toegang?",
          "Mag ik het product zakelijk gebruiken?",
          "Kan ik het bestand zelf aanpassen?",
        ]} />
        <P>Beantwoord de belangrijkste vragen op de verkooppagina. Dat helpt de klant om een rustige en geïnformeerde keuze te maken.</P>

        <H3>Maak de volgende stap duidelijk</H3>
        <P>De bezoeker moet weten wat er gebeurt wanneer hij op de koopknop klikt. Vermeld duidelijk:</P>
        <Lijst items={[
          "de prijs",
          "wat inbegrepen is",
          "hoe betaling verloopt",
          "hoe het product wordt geleverd",
          "waar iemand terechtkan bij problemen",
        ]} />
        <P>Gebruik geen kunstmatige tijdsdruk of verzonnen schaarste.</P>
        <P>Een digitaal bestand is niet plotseling uitverkocht. Vertrouwen is op lange termijn belangrijker dan een snelle verkoop.</P>

        <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
            Kort samengevat
          </p>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
            Een goede verkooppagina legt rustig uit voor wie het product is, welk
            probleem het oplost en wat de klant ontvangt. Gebruik duidelijke
            voorbeelden en eerlijke verwachtingen. Een bezoeker moet begrijpen wat
            hij koopt voordat hij betaalt.
          </p>
        </div>

        {/* ── 13. VERKOPEN ── */}
        <H2 id="verkopen">Waar kun je digitale producten verkopen?</H2>
        <P>Je kunt een digitaal product via verschillende kanalen verkopen.</P>

        <H3>Via een eigen website</H3>
        <P>Een eigen website geeft je meer controle over je merk, uitleg, klantrelatie en interne structuur. Je moet dan wel zelf bezoekers aantrekken en de technische verkoop goed regelen.</P>

        <H3>Via een verkoopplatform</H3>
        <P>Een verkoopplatform kan betalingen en automatische levering eenvoudiger maken. Sommige platforms hebben ook een bestaande groep gebruikers.</P>
        <P>Daar staat meestal tegenover dat je kosten betaalt en minder controle hebt.</P>

        <H3>Via een marktplaats</H3>
        <P>Een marktplaats kan geschikt zijn voor bepaalde soorten templates, ontwerpen of downloads. Je krijgt toegang tot bestaande bezoekers, maar hebt vaak veel concurrentie en bent afhankelijk van de regels van het platform.</P>

        <H3>Via je bestaande publiek</H3>
        <P>Heb je al een blog, e-maillijst, kanaal of klantenkring? Dan kun je een product rechtstreeks aanbieden aan mensen die je onderwerp al kennen.</P>
        <P>Dat is vaak natuurlijker dan eerst een product maken en daarna vanaf nul een publiek zoeken.</P>
        <P>Kies het verkoopkanaal pas nadat je weet:</P>
        <Lijst items={[
          "welk product je verkoopt",
          "wie de klant is",
          "hoeveel controle je nodig hebt",
          "welke kosten je accepteert",
          "hoe je klanten wilt ondersteunen",
        ]} />

        {/* ── 13. KLANTEN VINDEN ── */}
        <H2 id="klanten-vinden">Hoe vinden klanten je digitale product?</H2>
        <P>Een product verkoopt niet alleen omdat het online staat. Mensen moeten het eerst ontdekken en vertrouwen. Dat kan via:</P>
        <Lijst items={[
          "behulpzame blogartikelen",
          "SEO",
          "e-mailmarketing",
          "sociale media",
          "een bestaand netwerk",
          "samenwerkingen",
          "verkoopplatforms",
          "een gratis voorbeeld of kleine weggever",
          "bestaande klanten",
        ]} />
        <P>Voor Takwijzer is Bloggen & SEO een belangrijke route. Je kunt artikelen maken rond vragen die jouw doelgroep al stelt.</P>
        <P>Vanuit die artikelen kun je op een logisch moment verwijzen naar een product dat de volgende stap makkelijker maakt. Bijvoorbeeld:</P>
        <P>Een artikel legt uit hoe iemand een contentplanning maakt. Een template helpt de bezoeker om die planning direct in te vullen. Dat is een natuurlijke aansluiting.</P>
        <P>Het artikel helpt eerst. Het product maakt de uitvoering makkelijker.</P>
        <P>Plaats niet in ieder artikel dezelfde commerciële oproep. De aanbeveling moet passen bij de vraag van die pagina.</P>

        {/* ── 14. LEVEREN ── */}
        <H2 id="leveren">Hoe lever je een digitaal product aan klanten?</H2>
        <P>De levering moet eenvoudig en betrouwbaar zijn. Na betaling moet de klant duidelijk weten:</P>
        <Lijst items={[
          "waar het product staat",
          "hoe hij het downloadt of opent",
          "welke bestanden hij ontvangt",
          "hoe hij het gebruikt",
          "waar hij terechtkan bij een probleem",
        ]} />
        <P>Test het volledige bestelproces zelf. Controleer:</P>
        <Lijst items={[
          "werkt de betaling?",
          "komt de bevestiging aan?",
          "werkt de downloadlink?",
          "zijn de bestanden correct?",
          "zijn de bestandsnamen duidelijk?",
          "werkt het product op mobiel en desktop?",
          "staan de instructies op een logische plek?",
        ]} />
        <P>Denk ook vooraf na over ondersteuning. Zelfs bij een automatisch geleverd product kunnen klanten vragen hebben.</P>
        <P>Maak duidelijk wat je wel en niet aanbiedt. Automatische levering betekent niet dat klantenservice volledig verdwijnt.</P>

        {/* ── 15. KOSTEN ── */}
        <H2 id="kosten">Wat kost het om een digitaal product te maken?</H2>
        <P>Een eenvoudig digitaal product kan met lage financiële kosten worden gemaakt. Maar er zijn nog steeds mogelijke uitgaven. Denk aan:</P>
        <Lijst items={[
          "domeinnaam",
          "website of verkoopplatform",
          "betaalverwerking",
          "ontwerpsoftware",
          "e-mailsoftware",
          "hosting",
          "afbeeldingen of andere materialen",
          "advertenties",
          "eventuele professionele hulp",
        ]} />
        <P>Daarnaast kost het tijd. Je moet onderzoeken, schrijven, ontwerpen, testen, verbeteren en klanten helpen.</P>
        <P>Begin daarom niet direct met meerdere betaalde abonnementen. Gebruik eerst alleen wat nodig is om een eenvoudige eerste versie te testen.</P>
        <P>Een dure verzameling tools maakt een zwak idee niet sterker.</P>
        <P>Controleer bij verkoop ook altijd welke actuele belasting-, consumenten- en terugbetalingsregels op jouw situatie van toepassing zijn. Die regels kunnen per land, product en verkoopmethode verschillen.</P>

        {/* ── 16. GELD VERDIENEN ── */}
        <H2 id="geld-verdienen">Hoe kun je geld verdienen met digitale producten?</H2>
        <P>De meest directe manier is het product tegen een eenmalige prijs verkopen. Maar er zijn meerdere mogelijkheden.</P>

        <H3>Eén los product</H3>
        <P>Je verkoopt één gids, template, werkboek of andere download. Dit is vaak de eenvoudigste start.</P>

        <H3>Een bundel</H3>
        <P>Je combineert meerdere producten die samen één groter probleem oplossen. Een bundel moet logisch samenhangen. Voeg niet zomaar bestanden toe om de prijs hoger te maken.</P>

        <H3>Een uitgebreidere versie</H3>
        <P>Je kunt een eenvoudige basisversie en een uitgebreidere versie aanbieden. Het verschil moet duidelijk en nuttig zijn.</P>

        <H3>Een abonnement</H3>
        <P>Dit past alleen wanneer je regelmatig nieuwe waarde toevoegt.</P>

        <H3>Een product als aanvulling op een dienst</H3>
        <P>Een freelancer kan een template, werkboek of handleiding aanbieden naast zijn persoonlijke dienstverlening.</P>

        <H3>Een digitaal product als eerste stap</H3>
        <P>Een klein product kan iemand laten kennismaken met je aanpak. Later kan die klant interesse krijgen in een uitgebreider product, een dienst of software.</P>

        <Samenvatting>
          <p>
            Het verdienmodel moet aansluiten bij de waarde die je blijft leveren. Begin niet
            met ingewikkelde pakketten. Eén duidelijk product met één eerlijke prijs is
            voldoende om te leren.
          </p>
        </Samenvatting>

        {/* ── 17. FOUTEN ── */}
        <H2 id="fouten">Veelgemaakte fouten bij digitale producten</H2>
        <P>Een veelgemaakte fout is te lang werken aan een product zonder te controleren of iemand het nodig heeft.</P>
        <P>Je kunt maanden besteden aan schrijven en ontwerpen. Maar een groot product is niet automatisch een goed product.</P>
        <P>Een andere fout is te breed beginnen. Een product "voor iedereen die productiever wil zijn" is moeilijker uit te leggen dan een planner voor één duidelijke doelgroep.</P>
        <P>Andere fouten zijn:</P>
        <Lijst items={[
          "algemene informatie als uniek product verkopen",
          "ongecontroleerde AI-content publiceren",
          "te veel bonussen toevoegen",
          "geen duidelijke doelgroep kiezen",
          "het resultaat niet helder uitleggen",
          "alleen naar het ontwerp kijken",
          "geen testgebruikers inschakelen",
          "het bestel- en downloadproces niet testen",
          "verkeerde of overdreven verwachtingen wekken",
          "denken dat automatisch leveren hetzelfde is als passief inkomen",
          "geen rekening houden met vragen, updates of terugbetalingen",
          "direct meerdere producten maken voordat het eerste is getest",
        ]} />
        <P>De oplossing is meestal niet meer maken. De oplossing is duidelijker kiezen en beter testen.</P>

        {/* ── 18. STAPPENPLAN ── */}
        <H2 id="stappenplan">Een eenvoudig stappenplan voor je eerste digitale product</H2>
        <P>Gebruik deze volgorde:</P>
        <GenummerdeLijst items={[
          "Kies één duidelijke doelgroep.",
          "Zoek één terugkerend probleem.",
          "Beschrijf het gewenste resultaat in één zin.",
          "Kies het eenvoudigste productformaat.",
          "Controleer of mensen het probleem herkennen.",
          "Maak een kleine eerste versie.",
          "Laat enkele mensen het product gebruiken.",
          "Verbeter fouten en onduidelijkheden.",
          "Bepaal een eerlijke prijs.",
          "Kies één verkoopkanaal.",
          "Test betaling en levering.",
          "Publiceer het product.",
          "Verzamel feedback van echte klanten.",
          "Beslis daarna pas of uitbreiding logisch is.",
        ]} />
        <P>Je eerste product hoeft niet je grootste product te zijn. Het moet vooral goed genoeg zijn om van echte gebruikers te leren.</P>

        {/* ── 19. FAQ ── */}
        <H2 id="faq">Veelgestelde vragen over digitale producten</H2>

        <FaqItem vraag="Welk digitaal product is geschikt voor een beginner?">
          <p>Een eenvoudig product met één duidelijke taak is meestal de beste start. Denk aan een checklist, template, korte gids, werkboek of spreadsheet. Kies de vorm die het probleem het makkelijkst oplost.</p>
        </FaqItem>

        <FaqItem vraag="Heb ik een groot publiek nodig?">
          <p>Niet noodzakelijk. Maar je hebt wel een manier nodig om de juiste mensen te bereiken. Een kleine, specifieke doelgroep kan waardevoller zijn dan een groot maar ongericht publiek.</p>
        </FaqItem>

        <FaqItem vraag="Moet mijn digitale product volledig uniek zijn?">
          <p>Nee. Het probleem mag al door anderen worden opgelost. Jouw product kan waarde toevoegen door eenvoudiger, specifieker, duidelijker of praktischer te zijn. Kopieer geen materiaal van anderen. Maak je eigen oplossing en uitleg.</p>
        </FaqItem>

        <FaqItem vraag="Kan ik digitale producten maken met mijn telefoon?">
          <p>Voor eenvoudige producten is dat soms mogelijk. Maar schrijven, ontwerpen, bestanden beheren en testen kan op een computer makkelijker zijn. Het hangt af van het soort product dat je maakt.</p>
        </FaqItem>

        <FaqItem vraag="Kan ik AI gebruiken voor een e-book of template?">
          <p>Ja, als hulpmiddel. Controleer en verbeter alles zelf. Voeg eigen kennis, voorbeelden en structuur toe. Je blijft verantwoordelijk voor de inhoud en kwaliteit.</p>
        </FaqItem>

        <FaqItem vraag="Zijn digitale producten passief inkomen?">
          <p>Niet volledig. De levering kan automatisch verlopen. Maar onderzoek, marketing, klantenservice, verbeteringen en updates vragen nog steeds werk.</p>
        </FaqItem>

        <FaqItem vraag="Moet ik meteen meerdere producten maken?">
          <p>Nee. Begin met één product. Leer eerst waarom mensen het wel of niet kopen en welke vragen ze hebben. Gebruik die informatie voordat je verder uitbreidt.</p>
        </FaqItem>

        <FaqItem vraag="Is een app ook een digitaal product?">
          <p>Ja. Een app is een vorm van een digitaal product. Maar bij de route Apps & AI ligt de nadruk op interactieve software en het bouwen van toepassingen. Deze route richt zich vooral op downloads, kennisproducten, templates en andere eenvoudiger digitale producten.</p>
        </FaqItem>

        <Scheiding />
        <P>Een digitaal product begint niet bij een mooi ontwerp of een verkoopplatform.</P>
        <P>Het begint bij een probleem dat je goed begrijpt.</P>
        <P>Kies één doelgroep. Maak één kleine oplossing. Laat echte mensen ermee werken. Verbeter wat onduidelijk is.</P>
        <P>Denk daarna pas aan uitbreiding, automatisering en meer producten.</P>
        <P>Je hoeft niet meteen een volledige productwinkel te bouwen. Eén bruikbaar product is genoeg om deze route te leren kennen.</P>

        {/* ── VERKEN OOK ── */}
        <div className="mt-20 pt-10 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }}>
          <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: COLORS.gold }}>
            Verken ook een andere route
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { titel: "Bloggen & SEO",       href: "/bloggen-en-seo" },
              { titel: "Apps & AI",            href: "/apps-en-ai" },
              { titel: "Affiliate marketing", href: "/affiliate-marketing" },
              { titel: "Freelancen",           href: "/freelancen" },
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
