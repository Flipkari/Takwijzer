"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";

const FONT_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600&display=swap');
  .font-display { font-family: 'Playfair Display', serif; }
  .font-body { font-family: 'Inter', sans-serif; }
`;

const HOOFDSTUKKEN = [
  { id: "wat-betekent",     titel: "Wat betekent een app maken met AI?" },
  { id: "hoe-werkt",        titel: "Hoe werkt een AI-appbuilder?" },
  { id: "zonder-code",      titel: "Kun je een app maken zonder te programmeren?" },
  { id: "voor-wie",         titel: "Voor wie is deze route geschikt?" },
  { id: "welke-apps",       titel: "Welke apps kun je als beginner bouwen?" },
  { id: "goed-idee",        titel: "Hoe kies je een goed app-idee?" },
  { id: "eerste-app",       titel: "Hoe bouw je je eerste app met AI?" },
  { id: "kosten",           titel: "Wat kost het om een app met AI te maken?" },
  { id: "gebruikers",       titel: "Hoe krijg je gebruikers voor je app?" },
  { id: "geld-verdienen",   titel: "Hoe kun je geld verdienen met een app?" },
  { id: "fouten",           titel: "Veelgemaakte fouten bij apps bouwen met AI" },
  { id: "stappenplan",      titel: "Een eenvoudig stappenplan voor je eerste AI-app" },
  { id: "faq",              titel: "Veelgestelde vragen over apps maken met AI" },
];

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8"
      style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <a href="/#routes" className="hover:underline">Routes</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>Apps & AI</span>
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
        style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}>
        Gevorderd
      </span>
      <span className="w-1 h-1 rounded-full" style={{ backgroundColor: COLORS.sage }} />
      <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>13 min leestijd</span>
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
      <a href="/e-commerce" className="block p-6 rounded-2xl transition-shadow hover:shadow-sm sm:text-right"
        style={{ backgroundColor: TINTS.forest08 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.gold }}>Volgende route</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>E-commerce</span>
      </a>
    </nav>
  );
}

export default function AppsEnAIPagina() {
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
            style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}>
            Apps & AI
          </span>
          <h1 className="font-display leading-[1.15] mb-6"
            style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Een app maken met AI: de beginnersroute zonder programmeerkennis
          </h1>
          <PaginaMeta />
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}>
          <P>Een app bouwen klonk vroeger als iets waarvoor je jarenlang moest leren programmeren.</P>
          <P>Dat is veranderd.</P>
          <P>
            Met moderne AI-tools kun je een idee uitleggen in gewone taal en daar stap voor stap
            een eenvoudige website, app of online tool van laten maken.
          </P>
          <P>Dat betekent niet dat AI al het werk voor je doet.</P>
          <P>
            Je moet nog steeds bepalen welk probleem je oplost, voor wie je bouwt en hoe de app
            moet werken. Je moet ook testen of mensen de app begrijpen en echt willen gebruiken.
          </P>
          <P>
            In deze gids leer je wat apps maken met AI betekent, hoe het proces werkt en hoe je
            klein kunt beginnen zonder meteen een ingewikkeld softwarebedrijf te willen bouwen.
          </P>
        </motion.div>

        <Inhoudsopgave />

        {/* ── 1. WAT BETEKENT ── */}
        <H2 id="wat-betekent">Wat betekent een app maken met AI?</H2>
        <P>
          Een app maken met AI betekent dat je kunstmatige intelligentie gebruikt om een deel
          van het ontwikkelwerk sneller en eenvoudiger uit te voeren.
        </P>
        <P>In plaats van iedere regel code zelf te schrijven, beschrijf je wat je wilt bouwen.</P>
        <P>Je kunt bijvoorbeeld uitleggen:</P>
        <Lijst items={[
          "welke pagina's de app nodig heeft",
          "wat een gebruiker moet kunnen doen",
          "welke informatie zichtbaar moet zijn",
          "welke knoppen en formulieren nodig zijn",
          "hoe de app er ongeveer uit moet zien",
        ]} />
        <P>Een AI-tool kan vervolgens een eerste versie maken.</P>
        <P>
          Dat kan een eenvoudige website zijn, maar ook een calculator, planningshulpmiddel,
          zoektool, dashboard, leerapp of kleine softwaredienst.
        </P>
        <P>De eerste versie is meestal niet direct perfect.</P>
        <P>
          Je bekijkt wat er is gebouwd, geeft verbeteringen door en test opnieuw. Je werkt dus
          samen met AI. De AI helpt met bouwen. Jij blijft verantwoordelijk voor de richting.
        </P>

        {/* ── 2. HOE WERKT ── */}
        <H2 id="hoe-werkt">Hoe werkt een AI-appbuilder?</H2>
        <P>
          Een AI-appbuilder is een hulpmiddel waarmee je software kunt bouwen door instructies
          in gewone taal te geven.
        </P>
        <P>Je begint meestal met een beschrijving van je idee. Bijvoorbeeld:</P>
        <div className="mt-4 p-5 rounded-xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85, fontStyle: "italic" }}>
            "Maak een eenvoudige app waarmee beginners hun maandelijkse inkomsten en uitgaven
            kunnen invoeren en een overzicht krijgen van wat er overblijft."
          </p>
        </div>
        <P>De tool maakt daarna een eerste ontwerp en de technische basis. Vervolgens kun je aanpassingen vragen:</P>
        <Lijst items={[
          "voeg een extra invoerveld toe",
          "maak de uitleg duidelijker",
          "verander de volgorde van de onderdelen",
          "voeg een gebruikersaccount toe",
          "maak de mobiele versie eenvoudiger",
          "laat een berekening automatisch uitvoeren",
        ]} />
        <P>
          Een tool zoals Lovable is een voorbeeld van zo'n AI-appbuilder. Maar de tool is niet
          het belangrijkste onderdeel. Een goed idee met een duidelijk probleem is waardevoller
          dan een dure tool zonder duidelijke richting.
        </P>

        {/* ── 3. ZONDER CODE ── */}
        <H2 id="zonder-code">Kun je een app maken zonder te programmeren?</H2>
        <P>Voor een eenvoudige eerste app hoef je tegenwoordig niet altijd zelf te kunnen programmeren.</P>
        <P>AI-tools kunnen veel technisch werk overnemen.</P>
        <P>Toch is "zonder programmeren" niet hetzelfde als "zonder nadenken". Je moet nog steeds begrijpen:</P>
        <Lijst items={[
          "wat de gebruiker probeert te bereiken",
          "welke stappen logisch zijn",
          "welke informatie nodig is",
          "wat er gebeurt als iets fout gaat",
          "hoe je controleert of de app goed werkt",
        ]} />
        <P>
          Bij een eenvoudige calculator, checklist of planningstool kun je waarschijnlijk ver
          komen zonder zelf code te schrijven.
        </P>
        <P>
          Bij ingewikkeldere apps wordt technische kennis sneller belangrijk. Denk bijvoorbeeld
          aan apps met betalingen, gevoelige gegevens, complexe gebruikersaccounts of
          koppelingen met andere systemen.
        </P>
        <P>
          Begin daarom niet met je grootste idee. Bouw eerst iets kleins dat je volledig kunt
          begrijpen en testen.
        </P>

        {/* ── 4. VOOR WIE ── */}
        <H2 id="voor-wie">Voor wie is deze route geschikt?</H2>
        <P>Apps & AI kan interessant zijn wanneer je graag problemen oplost en ideeën praktisch maakt.</P>
        <P>Je hoeft geen ervaren programmeur te zijn.</P>
        <P>Deze route past vooral bij mensen die:</P>
        <Lijst items={[
          "een eenvoudig probleem herkennen",
          "graag dingen testen en verbeteren",
          "bereid zijn om rustig te leren",
          "niet bang zijn om fouten te maken",
          "een digitaal product willen bouwen",
          "liever iets maken dan alleen content schrijven",
        ]} />
        <P>
          Deze route is minder geschikt wanneer je verwacht dat AI in één opdracht een volledig
          winstgevend bedrijf bouwt. De eerste versie van een app is meestal een test. Je
          gebruikt die versie om te ontdekken wat werkt, wat onduidelijk is en wat gebruikers
          echt nodig hebben.
        </P>

        {/* ── 5. WELKE APPS ── */}
        <H2 id="welke-apps">Welke apps kun je als beginner bouwen?</H2>
        <P>Je eerste app hoeft niet uniek of ingewikkeld te zijn.</P>
        <P>
          Een eenvoudige tool die één probleem goed oplost, is vaak een betere start dan een
          groot platform met tientallen functies.
        </P>
        <P>Voorbeelden van eenvoudige projecten zijn:</P>
        <Lijst items={[
          "een budgetcalculator",
          "een maaltijdplanner",
          "een studieplanner",
          "een prijsberekening",
          "een checklist voor een specifieke taak",
          "een eenvoudige zoek- of vergelijkingstool",
          "een voortgangstracker",
          "een generator voor documenten of plannen",
          "een kleine tool voor ondernemers",
          "een hulpmiddel voor een bepaalde hobby of doelgroep",
        ]} />
        <P>Het belangrijkste is dat de gebruiker snel begrijpt wat de app doet.</P>
        <P>Een goede beginnersapp heeft meestal één duidelijke taak. Niet tien. Dat maakt de app makkelijker om te bouwen, uit te leggen en te testen.</P>

        {/* ── 6. GOED IDEE ── */}
        <H2 id="goed-idee">Hoe kies je een goed app-idee?</H2>
        <P>Veel beginners beginnen met een oplossing. Ze denken: "Ik wil een app bouwen." Maar ze weten nog niet welk probleem die app moet oplossen.</P>
        <P>Draai die volgorde om. Begin met een klein probleem dat mensen regelmatig tegenkomen.</P>
        <P>Vraag jezelf af:</P>
        <Lijst items={[
          "Wie heeft dit probleem?",
          "Hoe lossen mensen het nu op?",
          "Kost die oplossing veel tijd?",
          "Maken mensen hierbij vaak fouten?",
          "Kan een eenvoudige app één stap makkelijker maken?",
          "Begrijpt iemand binnen enkele seconden wat de app doet?",
        ]} />
        <P>
          Een goed idee hoeft niet volledig nieuw te zijn. Bestaande oplossingen bewijzen
          juist dat er behoefte kan zijn. Jouw versie kan eenvoudiger zijn, beter gericht op
          één doelgroep of prettiger in gebruik.
        </P>

        <H3>Begin bij een specifieke doelgroep</H3>
        <P>"Een planningstool voor iedereen" is erg breed.</P>
        <P>"Een eenvoudige weekplanner voor mensen met wisselende diensten" is duidelijker.</P>
        <P>
          Hoe specifieker je eerste doelgroep is, hoe makkelijker je kunt bepalen wat de app
          nodig heeft. Je hoeft later niet altijd klein te blijven. Maar een duidelijke eerste
          doelgroep helpt je om verstandig te starten.
        </P>

        <H3>Controleer het probleem voordat je bouwt</H3>
        <P>Praat eerst met mensen die het probleem mogelijk hebben.</P>
        <P>
          Je kunt ook kijken naar vragen in zoekmachines, forums, reacties, groepen en
          bestaande apps. Let daarbij op terugkerende frustraties.
        </P>
        <P>
          Bouwen is tegenwoordig makkelijker geworden. Daardoor is het nog belangrijker om
          niet te snel te bouwen. Een app die technisch goed werkt, maar die niemand nodig
          heeft, blijft een slechte investering.
        </P>

        {/* ── 7. EERSTE APP ── */}
        <H2 id="eerste-app">Hoe bouw je je eerste app met AI?</H2>
        <P>Begin met een kleine eerste versie.</P>
        <P>
          Zo'n eerste bruikbare versie wordt vaak een MVP genoemd. Dat staat voor minimum
          viable product. In gewone taal betekent dat: de eenvoudigste versie waarmee je
          kunt testen of het idee nuttig is.
        </P>

        <H3>Stap 1: beschrijf het probleem</H3>
        <P>Schrijf in één zin welk probleem je oplost. Bijvoorbeeld:</P>
        <div className="mt-4 p-5 rounded-xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85, fontStyle: "italic" }}>
            "Deze app helpt mensen met wisselende diensten om hun werk, slaap en afspraken
            overzichtelijk te plannen."
          </p>
        </div>
        <P>Als je het probleem niet eenvoudig kunt uitleggen, is het idee waarschijnlijk nog te breed.</P>

        <H3>Stap 2: bepaal de belangrijkste taak</H3>
        <P>Vraag jezelf af wat een gebruiker als eerste moet kunnen doen. Misschien moet iemand:</P>
        <Lijst items={[
          "gegevens invoeren",
          "een planning maken",
          "een berekening uitvoeren",
          "resultaten opslaan",
          "een overzicht bekijken",
        ]} />
        <P>Begin alleen met de belangrijkste taak. Extra functies kunnen later komen.</P>

        <H3>Stap 3: schrijf de gebruikersstappen uit</H3>
        <P>Beschrijf wat de gebruiker doet vanaf het openen van de app. Bijvoorbeeld:</P>
        <GenummerdeLijst items={[
          "De gebruiker opent de app.",
          "De gebruiker voert zijn werktijden in.",
          "De app maakt een overzicht.",
          "De gebruiker past het overzicht aan.",
          "De gebruiker bewaart het resultaat.",
        ]} />
        <P>Deze eenvoudige volgorde helpt de AI-tool om een logischere app te bouwen.</P>

        <H3>Stap 4: laat een eerste versie maken</H3>
        <P>Geef je beschrijving aan een AI-appbuilder. Wees duidelijk over:</P>
        <Lijst items={[
          "de doelgroep",
          "het probleem",
          "de belangrijkste functie",
          "de benodigde pagina's",
          "de gewenste rustige stijl",
        ]} />
        <P>Probeer niet alles in één opdracht perfect te krijgen. Laat eerst de basis maken.</P>

        <H3>Stap 5: test zelf iedere stap</H3>
        <P>Klik door de app alsof je hem nog nooit hebt gezien. Controleer:</P>
        <Lijst items={[
          "werkt iedere knop?",
          "zijn de teksten duidelijk?",
          "worden berekeningen correct uitgevoerd?",
          "werkt de app ook op mobiel?",
          "gebeurt er iets vreemds bij een foutieve invoer?",
          "begrijpt een nieuwe gebruiker wat hij moet doen?",
        ]} />
        <P>Laat daarna ook iemand anders testen. De maker begrijpt zijn eigen app bijna altijd beter dan een nieuwe gebruiker.</P>

        <H3>Stap 6: verbeter alleen wat nodig is</H3>
        <P>Voeg niet direct extra functies toe. Los eerst onduidelijkheden en fouten op.</P>
        <P>Een kleine app die betrouwbaar werkt is waardevoller dan een grote app die half af is.</P>

        {/* ── 8. KOSTEN ── */}
        <H2 id="kosten">Wat kost het om een app met AI te maken?</H2>
        <P>De kosten hangen af van de tool, het soort app en het aantal gebruikers.</P>
        <P>Je kunt soms gratis een eerste versie testen. Maar een app die echt online staat kan kosten met zich meebrengen. Denk aan:</P>
        <Lijst items={[
          "abonnement op een AI-appbuilder",
          "domeinnaam",
          "hosting",
          "database",
          "e-maildiensten",
          "betaalprovider",
          "externe koppelingen",
          "onderhoud",
          "eventuele hulp van een ontwikkelaar",
        ]} />
        <P>Begin daarom niet meteen met meerdere betaalde tools. Maak eerst duidelijk wat je werkelijk nodig hebt.</P>
        <P>
          Houd ook rekening met tijd. AI kan het bouwen versnellen, maar je moet nog steeds
          testen, verbeteren, teksten schrijven en gebruikers helpen. Gratis bouwen betekent
          dus niet automatisch dat het project niets kost.
        </P>

        {/* ── 9. GEBRUIKERS ── */}
        <H2 id="gebruikers">Hoe krijg je gebruikers voor je app?</H2>
        <P>Een werkende app is nog maar het begin.</P>
        <P>Om te ontdekken of je app werkelijk nuttig is, heb je mensen nodig die hem gebruiken.</P>
        <P>
          Je hoeft niet direct duizenden gebruikers te bereiken. Voor een eerste versie
          zijn enkele echte testgebruikers vaak waardevoller dan veel bezoekers die
          snel weer vertrekken.
        </P>

        <H3>Begin bij mensen met het probleem</H3>
        <P>Zoek eerst mensen die werkelijk met het probleem te maken hebben dat je app probeert op te lossen. Dat kunnen bijvoorbeeld zijn:</P>
        <Lijst items={[
          "mensen uit je eigen netwerk",
          "leden van een relevante online groep",
          "kleine bedrijven binnen je doelgroep",
          "bezoekers van forums waar het probleem wordt besproken",
          "bestaande klanten of contacten",
          "mensen die eerder feedback op je idee hebben gegeven",
        ]} />
        <P>Vraag niet alleen of ze de app mooi vinden.</P>
        <P>Laat ze een concrete taak uitvoeren en kijk waar ze vastlopen.</P>

        <H3>Deel je app op een relevante plek</H3>
        <P>Plaats je app niet willekeurig overal. Kies plekken waar je doelgroep al aanwezig is. Leg kort uit:</P>
        <Lijst items={[
          "welk probleem de app oplost",
          "voor wie hij bedoeld is",
          "wat iemand ermee kan doen",
          "waarom je feedback zoekt",
        ]} />
        <P>Een persoonlijke en duidelijke uitleg werkt meestal beter dan alleen een link plaatsen.</P>

        <H3>Trek gebruikers aan via behulpzame content</H3>
        <P>Je kunt ook artikelen maken rond vragen die jouw doelgroep al heeft.</P>
        <P>Stel dat je een planningstool maakt voor mensen met wisselende diensten. Dan kun je bijvoorbeeld schrijven over:</P>
        <Lijst items={[
          "een weekplanning maken met wisselende diensten",
          "slaap en afspraken combineren met ploegendienst",
          "overzicht houden bij onregelmatige werktijden",
        ]} />
        <P>Het artikel helpt eerst met de vraag.</P>
        <P>
          Daarna kun je op een logisch moment verwijzen naar je app als praktisch
          hulpmiddel. Wil je leren hoe je dat soort artikelen maakt? De route{" "}
          <a href="/bloggen-en-seo" className="underline underline-offset-2" style={{ color: COLORS.gold }}>
            Bloggen & SEO
          </a>{" "}
          laat zien hoe dat werkt.
        </P>

        <H3>Gebruik feedback om de app beter te maken</H3>
        <P>Let bij de eerste gebruikers vooral op:</P>
        <Lijst items={[
          "begrijpen ze direct wat de app doet?",
          "weten ze waar ze moeten beginnen?",
          "werkt de belangrijkste functie goed?",
          "welke stappen voelen onduidelijk?",
          "welke functie missen ze echt?",
          "zouden ze de app opnieuw gebruiken?",
        ]} />
        <P>Voeg niet iedere gevraagde functie automatisch toe.</P>
        <P>Zoek naar problemen die meerdere gebruikers ervaren. Dat zijn meestal de verbeteringen die het belangrijkst zijn.</P>

        <H3>Denk pas later aan grotere groei</H3>
        <P>Advertenties, samenwerkingen en uitgebreide marketing kunnen later nuttig zijn.</P>
        <P>Maar betaal niet voor grote aantallen bezoekers wanneer de basis van de app nog niet goed werkt.</P>
        <P>Test eerst of mensen de app begrijpen, gebruiken en opnieuw willen openen.</P>

        <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
            Kort samengevat
          </p>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
            Je eerste doel is niet zoveel mogelijk bezoekers krijgen. Je eerste doel is
            een kleine groep echte gebruikers vinden die het probleem herkennen en
            eerlijke feedback geven. Wanneer de app nuttig blijkt, kun je via
            behulpzame content, SEO en andere passende kanalen rustig verder groeien.
          </p>
        </div>

        {/* ── 10. GELD VERDIENEN ── */}
        <H2 id="geld-verdienen">Hoe kun je geld verdienen met een app?</H2>
        <P>
          Een app kan op verschillende manieren geld opleveren. Welke manier logisch is, hangt
          af van het probleem dat je oplost en hoe vaak mensen de app gebruiken.
        </P>

        <H3>Eenmalige betaling</H3>
        <P>
          De gebruiker betaalt één keer voor toegang of voor het downloaden van een product.
          Dit kan passen bij een eenvoudige tool die iemand maar af en toe nodig heeft.
        </P>

        <H3>Abonnement</H3>
        <P>
          De gebruiker betaalt iedere maand of ieder jaar. Dit past vooral bij een app die
          voortdurend waarde biedt. Bijvoorbeeld een planningstool, dashboard of zakelijke
          software.
        </P>
        <P>
          Een abonnement klinkt aantrekkelijk, maar brengt ook verantwoordelijkheid mee. De
          app moet blijven werken en gebruikers verwachten ondersteuning en verbeteringen.
        </P>

        <H3>Gratis versie met betaalde functies</H3>
        <P>
          De basis is gratis. Voor extra functies betaalt de gebruiker. Dit kan mensen helpen
          om de app eerst te proberen. De gratis versie moet wel nuttig genoeg zijn om
          vertrouwen op te bouwen.
        </P>

        <H3>Dienst of maatwerk</H3>
        <P>
          Je kunt een eenvoudige app ook gebruiken als startpunt voor een dienst. Je bouwt
          bijvoorbeeld een tool voor één bedrijf en past die later aan voor vergelijkbare
          bedrijven. Dit vraagt vaak meer persoonlijk contact, maar je hebt niet direct
          duizenden gebruikers nodig.
        </P>

        <H3>Affiliate marketing</H3>
        <P>
          Een app kan soms relevante producten of diensten aanbevelen via affiliate links.
          Dat moet wel natuurlijk en nuttig zijn. Een aanbeveling hoort het probleem van de
          gebruiker te helpen oplossen. De app mag niet veranderen in een verzameling
          commerciële links.
        </P>

        <Samenvatting>
          <p>
            Een verdienmodel komt pas nadat je begrijpt wie de app gebruikt en waarom. Begin
            dus niet bij: "Hoe verdien ik hiermee geld?" Begin bij: "Welk klein probleem los
            ik betrouwbaar op?"
          </p>
        </Samenvatting>

        {/* ── 10. FOUTEN ── */}
        <H2 id="fouten">Veelgemaakte fouten bij apps bouwen met AI</H2>
        <P>AI maakt bouwen sneller. Daardoor wordt het ook makkelijker om te snel te beginnen.</P>
        <P>Een veelgemaakte fout is een te groot idee kiezen. Beginners willen direct een marktplaats, sociaal netwerk of compleet bedrijfsplatform bouwen. Zo'n project heeft veel onderdelen, regels en risico's.</P>
        <P>Een andere fout is te veel functies toevoegen. Iedere nieuwe functie maakt de app ingewikkelder om te bouwen, testen en onderhouden.</P>
        <P>Andere veelgemaakte fouten zijn:</P>
        <Lijst items={[
          "bouwen zonder het probleem te controleren",
          "alleen naar het ontwerp kijken",
          "niet testen op mobiel",
          "fouten en lege invoer vergeten",
          "gevoelige gegevens zonder goede bescherming bewaren",
          "betalingen toevoegen voordat de basis werkt",
          "denken dat AI-uitvoer altijd correct is",
          "geen feedback van echte gebruikers vragen",
          "te vroeg geld uitgeven aan meerdere tools",
          "blijven bouwen zonder ooit iets te publiceren",
        ]} />
        <P>De oplossing is niet meer functies toevoegen. De oplossing is kleiner beginnen.</P>

        {/* ── 11. STAPPENPLAN ── */}
        <H2 id="stappenplan">Een eenvoudig stappenplan voor je eerste AI-app</H2>
        <P>Je hoeft na deze gids niet meteen een volledig bedrijf te starten. Gebruik deze eenvoudige volgorde:</P>
        <GenummerdeLijst items={[
          "Kies één kleine doelgroep.",
          "Zoek één terugkerend probleem.",
          "Beschrijf de eenvoudigste oplossing.",
          "Bepaal één belangrijke functie.",
          "Maak een eerste versie met een AI-appbuilder.",
          "Test iedere stap zelf.",
          "Laat enkele andere mensen testen.",
          "Verbeter de grootste problemen.",
          "Publiceer een eenvoudige versie.",
          "Beslis daarna pas of verdere investering logisch is.",
        ]} />
        <P>Dat is voldoende voor een eerste project. Je hoeft nog geen merk, uitgebreid abonnementssysteem of groot marketingplan te hebben. Eerst bewijzen dat de app nuttig is. Daarna kun je rustig verder bouwen.</P>

        {/* ── 12. FAQ ── */}
        <H2 id="faq">Veelgestelde vragen over apps maken met AI</H2>

        <FaqItem vraag="Kan ik echt een app maken zonder programmeerkennis?">
          <p>Voor een eenvoudige app kan dat vaak. Een AI-appbuilder kan veel technisch werk uitvoeren. Bij ingewikkelde functies, beveiliging, betalingen of grote aantallen gebruikers kan technische hulp wel nodig zijn.</p>
        </FaqItem>

        <FaqItem vraag="Hoe lang duurt het om een eenvoudige app te maken?">
          <p>Een eerste eenvoudige versie kan relatief snel worden gebouwd. Maar een betrouwbare en duidelijke app vraagt meer tijd voor testen en verbeteren. De snelheid waarmee iets wordt gegenereerd zegt dus niet hoeveel tijd nodig is voordat het klaar is voor echte gebruikers.</p>
        </FaqItem>

        <FaqItem vraag="Welke AI-tool heb ik nodig?">
          <p>Dat hangt af van wat je wilt bouwen. Kies niet direct de tool met de meeste functies. Kies een hulpmiddel waarmee je jouw eenvoudige eerste versie kunt maken en begrijpen. Later kunnen we verschillende AI-appbuilders apart vergelijken.</p>
        </FaqItem>

        <FaqItem vraag="Moet mijn app een volledig nieuw idee zijn?">
          <p>Nee. Veel succesvolle producten lossen een bestaand probleem op een eenvoudigere of specifiekere manier op. Het is belangrijker dat je een duidelijke doelgroep helpt dan dat niemand ooit eerder aan het idee heeft gedacht.</p>
        </FaqItem>

        <FaqItem vraag="Kan ik geld verdienen met een eenvoudige app?">
          <p>Dat is mogelijk, maar niet gegarandeerd. Een eenvoudige app kan waardevol zijn als hij een duidelijk probleem oplost. Je hebt nog steeds gebruikers, vertrouwen, onderhoud en een passend verdienmodel nodig.</p>
        </FaqItem>

        <FaqItem vraag="Is een AI-app hetzelfde als een digitaal product?">
          <p>Een app is een vorm van een digitaal product. Maar de routes hebben een ander zwaartepunt. Bij Digitale producten gaat het bijvoorbeeld ook over gidsen, templates en downloads. Bij Apps & AI ligt de nadruk op interactieve tools en software.</p>
        </FaqItem>

        <Scheiding />
        <P>Apps bouwen is toegankelijker geworden. Maar toegankelijker betekent niet automatisch makkelijker om er een goed bedrijf van te maken.</P>
        <P>AI kan je helpen om sneller een eerste versie te bouwen. Jouw belangrijkste werk blijft hetzelfde: een echt probleem kiezen, de oplossing eenvoudig houden en rustig testen of mensen ermee geholpen zijn.</P>
        <P>Je hoeft niet te beginnen met je grootste idee. Eén kleine werkende app is genoeg om te leren hoe deze route voelt.</P>

        {/* ── VERKEN OOK ── */}
        <div className="mt-20 pt-10 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }}>
          <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: COLORS.gold }}>
            Verken ook een andere route
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { titel: "Digitale producten",  href: "/digitale-producten" },
              { titel: "Bloggen & SEO",       href: "/bloggen-en-seo" },
              { titel: "Affiliate marketing", href: "/affiliate-marketing" },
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
