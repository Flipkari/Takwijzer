"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";

const FONT_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600&display=swap');
  .font-display { font-family: 'Playfair Display', serif; }
  .font-body { font-family: 'Inter', sans-serif; }
`;

const HOOFDSTUKKEN = [
  { id: "wat-is-ecommerce",     titel: "Wat is e-commerce?" },
  { id: "hoe-werkt-ecommerce",  titel: "Hoe werkt e-commerce?" },
  { id: "vormen-ecommerce",     titel: "Welke vormen van e-commerce bestaan er?" },
  { id: "waarom-bol",           titel: "Waarom starten veel beginners via Bol?" },
  { id: "hoe-begin-je",         titel: "Hoe begin je met verkopen op Bol?" },
  { id: "wat-heb-je-nodig",     titel: "Wat heb je nodig om te starten?" },
  { id: "kosten",               titel: "Wat kost verkopen op Bol realistisch?" },
  { id: "hoe-verloopt-verkoop", titel: "Hoe verloopt een verkoop op Bol praktisch?" },
  { id: "product-kiezen",       titel: "Hoe kies je het juiste product?" },
  { id: "leverancier",          titel: "Hoe vind je een betrouwbare leverancier?" },
  { id: "testbestelling",       titel: "Waarom is een testbestelling belangrijk?" },
  { id: "eigen-merk",           titel: "Hoe bouw je een eigen merk op?" },
  { id: "fouten",               titel: "Veelgemaakte fouten bij e-commerce beginners" },
  { id: "faq-ecommerce",        titel: "Veelgestelde vragen over e-commerce en verkopen op Bol" },
];

function Broodkruimel() {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-sm mb-8" style={{ color: COLORS.forest, opacity: 0.55 }}>
      <a href="/" className="hover:underline">Home</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <a href="/#routes" className="hover:underline">Routes</a>
      <span className="mx-2" aria-hidden="true">/</span>
      <span>E-commerce</span>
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
            <a href={`#${h.id}`} className="hover:underline inline-flex items-baseline gap-3" style={{ color: COLORS.forest }}>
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
      <span className="font-body text-xs px-2.5 py-1 rounded-full" style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}>
        Beginner-vriendelijk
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
      <div className="font-body text-base leading-relaxed space-y-3" style={{ color: COLORS.forest, opacity: 0.85 }}>
        {children}
      </div>
    </div>
  );
}

function Scheiding() {
  return <div className="mt-12 pt-8 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }} />;
}

function LesNavigatie() {
  return (
    <nav aria-label="Lesnavigatie" className="mt-16 grid sm:grid-cols-2 gap-4">
      <a href="/#routes" className="block p-6 border rounded-2xl transition-shadow hover:shadow-sm"
        style={{ borderColor: TINTS.forest15 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.sage }}>← Alle routes</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>Terug naar het overzicht</span>
      </a>
      <a href="/affiliate-marketing" className="block p-6 rounded-2xl transition-shadow hover:shadow-sm sm:text-right"
        style={{ backgroundColor: TINTS.forest08 }}>
        <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.gold }}>Volgende route</span>
        <span className="font-display text-lg" style={{ color: COLORS.forest }}>Affiliate marketing</span>
      </a>
    </nav>
  );
}

export default function EcommercePagina() {
  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: COLORS.cream }}>
      <style>{FONT_CSS}</style>

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-8 flex items-center justify-between">
        <a href="/" className="font-display text-xl tracking-tight" style={{ color: COLORS.forest }}>Takwijzer</a>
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
            E-commerce
          </span>
          <h1 className="font-display leading-[1.15] mb-6"
            style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            E-commerce beginnen: de eerlijke route voor beginners
          </h1>
          <PaginaMeta />
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}>
          <P>E-commerce klinkt vaak groter dan het is.</P>
          <P>
            Veel mensen denken meteen aan een eigen webshop, grote voorraden en ingewikkelde
            systemen. Maar je kunt ook klein beginnen. Met één product, één platform en een
            duidelijke berekening.
          </P>
          <P>
            In deze gids leer je wat e-commerce is, hoe het werkt en waarom verkopen via Bol
            voor veel beginners een praktische eerste stap kan zijn. Niet omdat Bol de enige
            manier is om te starten, maar omdat je er de basis van online verkopen goed kunt
            leren.
          </P>
          <P>
            Je leert ook waar beginners vaak de fout ingaan: te snel inkopen, te weinig
            rekenen, verzendkosten onderschatten en geen testbestelling doen.
          </P>
        </motion.div>

        <Inhoudsopgave />

        {/* ── 1. WAT IS E-COMMERCE ── */}
        <H2 id="wat-is-ecommerce">Wat is e-commerce?</H2>
        <P>E-commerce betekent simpel gezegd: producten of diensten online verkopen.</P>
        <P>Dat kan via een eigen webshop, via een platform zoals Bol, of via een andere online marktplaats.</P>
        <P>Aan de buitenkant lijkt e-commerce vaak eenvoudig. Je zet een product online, iemand klikt, iemand koopt en jij verdient geld.</P>
        <P>Maar achter die ene verkoop zitten veel keuzes. Je moet nadenken over je product, je leverancier, je prijs, je marge, je verzending, je verpakking, retouren en klantenservice.</P>
        <P>Daarom begint e-commerce niet met zomaar een product kopen. Het begint met begrijpen hoe het model werkt.</P>
        <P>Een goed product is namelijk pas interessant als het na alle kosten nog logisch klopt.</P>

        {/* ── 2. HOE WERKT E-COMMERCE ── */}
        <H2 id="hoe-werkt-ecommerce">Hoe werkt e-commerce?</H2>
        <P>E-commerce werkt in de basis heel simpel.</P>
        <P>Je kiest een product dat mensen willen kopen. Je biedt dat product online aan. Een klant plaatst een bestelling. Jij zorgt dat het product bij de klant komt. Daarna ontvang jij de betaling, min de kosten die erbij komen kijken.</P>
        <P>Maar tussen die stappen zit veel praktijk. Je moet bijvoorbeeld weten:</P>
        <Lijst items={[
          "waar je het product inkoopt",
          "hoeveel het product echt kost",
          "hoeveel verzending kost",
          "hoeveel commissie een platform inhoudt",
          "hoeveel marge er overblijft",
          "wat er gebeurt bij een retour",
          "hoe je klanttevredenheid behoudt",
        ]} />
        <P>Dat maakt e-commerce interessant, maar ook riskant voor beginners. Je kunt geld verdienen met een goed gekozen product. Maar je kunt ook snel marge verliezen als je te weinig rekent.</P>
        <P>Daarom is de belangrijkste les: begin niet met enthousiasme alleen. Begin met rekenen.</P>

        {/* ── 3. WELKE VORMEN ── */}
        <H2 id="vormen-ecommerce">Welke vormen van e-commerce bestaan er?</H2>
        <P>E-commerce is breder dan verkopen via één platform.</P>
        <P>Er zijn verschillende manieren waarop je online producten kunt verkopen. Iedere vorm heeft eigen voordelen, kosten en risico's.</P>

        <H3>Verkopen via een online marktplaats</H3>
        <P>Bij een online marktplaats verkoop je via een bestaand platform, zoals Bol.</P>
        <P>Het voordeel is dat er al bezoekers en kopers aanwezig zijn.</P>
        <P>Daar staat tegenover dat je te maken krijgt met concurrentie, commissies en de regels van het platform.</P>
        <P>Voor beginners kan een marktplaats een praktische plek zijn om te leren hoe productpagina's, bestellingen, verzending en retouren werken.</P>

        <H3>Verkopen via een eigen webshop</H3>
        <P>Met een eigen webshop heb je meer controle over je merk, prijzen, productpagina's en klantrelatie.</P>
        <P>Je bent minder afhankelijk van één verkoopplatform.</P>
        <P>Maar je moet wel zelf bezoekers aantrekken en vertrouwen opbouwen.</P>
        <P>
          Daarom vraagt een eigen webshop meestal meer werk op het gebied van
          marketing,{" "}
          <a href="/bloggen-en-seo" className="underline underline-offset-2" style={{ color: COLORS.gold }}>
            SEO
          </a>{" "}
          en techniek.
        </P>

        <H3>Dropshipping</H3>
        <P>Bij dropshipping houd je meestal zelf geen voorraad.</P>
        <P>Wanneer een klant bestelt, verstuurt een leverancier het product rechtstreeks naar de klant.</P>
        <P>Dat verlaagt de kosten van voorraad, maar neemt andere risico's niet weg.</P>
        <P>Je hebt minder controle over kwaliteit, levertijd, verpakking en retouren. Daardoor is dropshipping niet automatisch makkelijker of zonder risico.</P>

        <H3>Print-on-demand</H3>
        <P>Bij print-on-demand wordt een product pas bedrukt of gemaakt nadat iemand bestelt.</P>
        <P>Denk aan posters, bekers, kleding of andere gepersonaliseerde producten.</P>
        <P>Je hoeft meestal geen grote voorraad te kopen, maar de marge kan lager zijn en de kwaliteit hangt sterk af van de leverancier.</P>

        <H3>Eigen voorraad en eigen merk</H3>
        <P>Je kunt producten inkopen, zelf bewaren en onder een eigen merk verkopen.</P>
        <P>Dat geeft meer controle over kwaliteit, verpakking en presentatie.</P>
        <P>Maar je loopt ook meer financieel risico, omdat je vooraf voorraad moet inkopen.</P>
        <P>De memory box uit deze gids was een voorbeeld van deze manier van beginnen.</P>

        <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
            Kort samengevat
          </p>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
            Er bestaat niet één juiste vorm van e-commerce. Je kunt verkopen via een
            marktplaats, eigen webshop, dropshipping, print-on-demand of met eigen
            voorraad. In deze gids richten we ons vooral op Bol, omdat je daar als
            beginner veel onderdelen van online verkopen binnen één bestaand platform
            kunt leren.
          </p>
        </div>

        {/* ── 4. WAAROM BOL ── */}
        <H2 id="waarom-bol">Waarom starten veel beginners via Bol?</H2>
        <P>Veel beginners denken bij e-commerce meteen aan een eigen webshop. Dat kan, maar het is niet altijd de makkelijkste eerste stap.</P>
        <P>Een eigen webshop moet je vanaf nul opbouwen. Je hebt bezoekers nodig, vertrouwen, betaalmethodes, productpagina's, verzending en marketing.</P>
        <P>Bol heeft dat grote voordeel al voor een deel. Mensen zoeken daar al actief naar producten. Ze kennen het platform en zijn gewend om daar te kopen.</P>
        <P>Voor een beginner kan dat handig zijn. Je hoeft niet eerst een hele webshop bekend te maken. Je kunt leren hoe online verkopen werkt binnen een bestaand platform.</P>
        <P>Maar Bol is geen magische oplossing. Je betaalt commissie. Je hebt concurrentie. Je moet goede productinformatie geven. En je marge moet kloppen.</P>
        <P>Daarom gebruiken we Bol in deze route als praktische startplek. Niet omdat het de enige manier is, maar omdat je er veel basislessen snel leert.</P>

        {/* ── 4. HOE BEGIN JE ── */}
        <H2 id="hoe-begin-je">Hoe begin je met verkopen op Bol?</H2>
        <P>De meeste mensen die willen starten met verkopen op Bol maken dezelfde fout. Ze zien een product, denken "dit verkoopt vast goed", kopen voorraad en ontdekken daarna pas wat het echt kost.</P>
        <P>Dat is precies waarom je niet begint met inkopen. Je begint met onderzoek.</P>
        <P>Je kijkt eerst of mensen het product zoeken. Daarna bekijk je hoeveel concurrentie er is. Vervolgens reken je uit wat het product je echt kost. Pas daarna beslis je of het product interessant is.</P>

        <Ervaringsblok>
          <p>Mijn eerste product was een memory box voor baby's.</p>
          <p>
            Ik zag op Bol dat er maar één pagina met resultaten was voor memory boxes. Dat voelde
            als een kans. Weinig concurrentie. Een mooi product. Een niche die logisch leek.
          </p>
          <p>
            Ik bestelde via Alibaba, rekende de aankoopprijs uit en dacht dat ik goed bezig was.
            Maar ik had niet alles goed meegerekend.
          </p>
          <p>
            De doos was groter dan ik dacht. Daardoor werden de verzendkosten hoger. Daarna kwamen
            er nog douanekosten bij. Mijn marge werd veel kleiner dan ik vooraf had verwacht.
          </p>
          <p>En toen kwamen de retouren. Niet omdat klanten het product niet mooi vonden, maar omdat de hoeken beschadigd waren aangekomen. Het karton had te lang in een warehouse gestaan. De lijm had het begeven.</p>
          <p>Dat was een dure les. Maar ook een belangrijke.</p>
          <p>Weinig concurrentie is niet genoeg. Een product moet ook sterk zijn, goed verpakt kunnen worden en na alle kosten nog voldoende marge overhouden.</p>
        </Ervaringsblok>

        {/* ── 5. WAT HEB JE NODIG ── */}
        <H2 id="wat-heb-je-nodig">Wat heb je nodig om te starten met verkopen op Bol?</H2>
        <P>Je hebt minder nodig dan veel mensen denken. Maar je hebt wel de juiste basis nodig.</P>
        <Lijst items={[
          "een verkoopaccount",
          "een product",
          "goede productfoto's",
          "een duidelijke titel",
          "een duidelijke omschrijving",
          "een eerlijke prijs",
          "verpakking",
          "een manier om bestellingen te verzenden",
          "een berekening van je marge",
        ]} />
        <P>Vooral dat laatste is belangrijk. Veel beginners denken eerst aan het product. Maar je berekening is minstens zo belangrijk. Want een product kan er interessant uitzien, terwijl er na verzending, commissie, verpakking en retouren bijna niets overblijft.</P>
        <P>Begin daarom klein. Eén product is genoeg om het systeem te leren. Eerst begrijpen hoe één verkoop werkt. Daarna kun je rustig verder bouwen.</P>

        {/* ── 6. KOSTEN ── */}
        <H2 id="kosten">Wat kost verkopen op Bol realistisch?</H2>
        <P>Er is geen vast bedrag dat voor iedereen klopt. De kosten hangen af van je product, je leverancier, je voorraad, je verpakking en je manier van verzenden.</P>
        <P>Maar één ding is duidelijk: je moet verder kijken dan alleen de aankoopprijs.</P>
        <P>Reken vooraf met:</P>
        <Lijst items={[
          "aankoopprijs",
          "verzending van leverancier naar jou",
          "douane en invoerkosten",
          "verpakking",
          "verzendkosten naar de klant",
          "Bol-commissie",
          "mogelijke retouren",
          "beschadigde producten",
          "btw en andere zakelijke kosten",
        ]} />
        <P>Wat daarna overblijft, is je marge. Als die marge te klein is, heb je weinig ruimte voor fouten. En in e-commerce komen fouten bijna altijd voor, zeker in het begin.</P>
        <P>Daarom is klein starten verstandig. Niet omdat je klein moet blijven, maar omdat je eerst wilt leren zonder te veel risico.</P>

        {/* ── 7. HOE VERLOOPT EEN VERKOOP ── */}
        <H2 id="hoe-verloopt-verkoop">Hoe verloopt een verkoop op Bol praktisch?</H2>
        <P>Een verkoop op Bol verloopt meestal eenvoudiger dan beginners denken.</P>
        <P>Een klant zoekt een product. Jouw product verschijnt in de resultaten. De klant klikt, leest je productpagina en plaatst een bestelling. Daarna krijg jij een melding.</P>
        <P>In het begin verzend je waarschijnlijk zelf. Je pakt het product in, plakt het verzendlabel erop en brengt het pakket naar een afhaalpunt. Daarna verwerkt Bol de bestelling en word jij uitbetaald.</P>
        <P>Dat klinkt simpel, maar juist in deze praktische stappen leer je veel. Je merkt hoe lang verzenden duurt. Je ziet welke verpakking goed werkt. Je ontdekt welke vragen klanten stellen. Je leert wat retouren met je marge doen.</P>
        <P>Later kun je delen van het proces misschien uitbesteden. Maar in het begin is het goed om zelf te begrijpen hoe één verkoop echt verloopt.</P>

        <Scheiding />
        <p className="font-body text-base font-medium" style={{ color: COLORS.forest }}>
          Eerst begrijpen. Dan testen. Daarna pas groter denken.
        </p>

        {/* ── 8. PRODUCT KIEZEN ── */}
        <H2 id="product-kiezen">Hoe kies je het juiste product?</H2>
        <P>Een goed product kiezen begint niet met de vraag: "Vind ik dit mooi?"</P>
        <P>Maar met de vraag: "Kan ik hier na alle kosten nog gezond op verdienen?"</P>
        <P>Dat lijkt logisch, maar veel beginners slaan deze stap over. Ze kiezen een product omdat het goedkoop lijkt, omdat het er mooi uitziet of omdat er weinig concurrentie is.</P>
        <P>Maar een goed product moet aan meer voorwaarden voldoen. Je moet kijken naar vraag, concurrentie, marge, grootte, gewicht, kwetsbaarheid en retourrisico.</P>

        <H3>Kijk niet alleen naar weinig concurrentie</H3>
        <P>Weinig concurrentie lijkt aantrekkelijk. Maar het betekent niet automatisch dat je een goede kans hebt.</P>
        <P>Soms is er weinig concurrentie omdat weinig mensen het product zoeken. Soms omdat de marges te laag zijn. Soms omdat andere verkopers al ontdekt hebben dat het product te veel problemen geeft.</P>
        <P>Daarom is weinig concurrentie alleen nooit genoeg. Het product moet als geheel kloppen.</P>

        <H3>Let op grootte, gewicht en verzending</H3>
        <P>Grootte en gewicht kunnen je marge breken. Een product kan goedkoop lijken bij de leverancier, maar duur worden zodra je het moet verzenden.</P>
        <P>Bij mijn memory box was dat precies de les. De aankoopprijs leek interessant, maar de doos was groter dan ik had ingeschat. Daardoor liepen de verzendkosten op en bleef er minder over dan verwacht.</P>
        <P>Sindsdien kijk ik niet meer alleen naar de productprijs. Ik kijk naar het volledige plaatje.</P>

        <H3>Controleer of het product kwetsbaar is</H3>
        <P>Een kwetsbaar product kan winstgevend lijken totdat het beschadigd aankomt bij de klant. Let daarom op:</P>
        <Lijst items={[
          "dun karton",
          "scherpe hoeken",
          "glas of breekbare onderdelen",
          "lijm die kan loslaten",
          "producten die gevoelig zijn voor vocht",
          "producten die snel beschadigen tijdens transport",
        ]} />
        <P>Bij mijn eerste product kwamen er retouren door beschadigde hoeken. Dat was niet alleen vervelend voor de klant. Het raakte ook direct mijn marge. Een retour kost geld, tijd en vertrouwen.</P>

        <H3>Reken je marge vooraf uit</H3>
        <P>Voordat je bestelt, moet je weten wat er ongeveer overblijft. Niet perfect tot op de cent. Maar wel eerlijk genoeg om te zien of het product kans maakt.</P>
        <P>Als er te weinig overblijft, is het geen goed beginnersproduct. Dan heb je geen fout gemaakt. Dan heb je juist geld bespaard door niet te bestellen.</P>

        <div className="mt-8 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
          <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>Kort samengevat</p>
          <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
            Een goed product kiezen gaat niet alleen over vraag of concurrentie. Je kijkt ook naar kosten, verzending, kwetsbaarheid, retouren en marge. Begin niet met kopen. Begin met rekenen.
          </p>
        </div>

        {/* ── 9. LEVERANCIER ── */}
        <H2 id="leverancier">Hoe vind je een betrouwbare leverancier?</H2>
        <P>Een leverancier kiezen is meer dan zoeken naar de laagste prijs. Een goedkope leverancier kan duur worden als de kwaliteit slecht is, de communicatie traag verloopt of de verpakking niet goed is.</P>
        <P>Daarom vergelijk je altijd meerdere leveranciers. Kijk niet alleen naar wat het product kost. Kijk ook naar hoe de leverancier reageert. Stelt hij goede vragen? Geeft hij duidelijke antwoorden? Stuurt hij echte foto's?</P>
        <P>Stel vooraf duidelijke vragen. Vraag naar:</P>
        <Lijst items={[
          "afmetingen en gewicht",
          "materiaal en afwerking",
          "verpakking",
          "levertijd",
          "verzendkosten",
          "minimale bestelling",
          "mogelijkheden voor branding",
          "foto's van het echte product",
          "ervaring met verzending naar Europa",
        ]} />
        <P>Bestel nooit direct groot. Ook niet als de prijs goed lijkt. Begin met een sample of kleine testvoorraad. Je wilt eerst weten of de leverancier doet wat hij belooft.</P>
        <P>Een betrouwbare leverancier hoeft niet de goedkoopste te zijn. Hij moet vooral duidelijk, eerlijk en voorspelbaar zijn.</P>

        {/* ── 10. TESTBESTELLING ── */}
        <H2 id="testbestelling">Waarom is een testbestelling belangrijk?</H2>
        <P>Een testbestelling is niet optioneel. Zeker niet als je een product voor het eerst verkoopt.</P>
        <P>Foto's van een leverancier zeggen niet genoeg. Een product kan er online goed uitzien, maar in het echt goedkoper aanvoelen. De kleur kan anders zijn. Het materiaal kan zwakker zijn. De verpakking kan slechter zijn dan verwacht.</P>
        <P>Controleer het product alsof jij de klant bent. Kijk naar:</P>
        <Lijst items={[
          "materiaal en stevigheid",
          "afwerking en geur",
          "verpakking en hoeken",
          "beschadigingen bij aankomst",
          "gebruiksgemak",
          "of het product voelt zoals verwacht",
        ]} />
        <P>Bij mijn memory box had een betere test vooraf veel duidelijk kunnen maken. Niet alleen over het product zelf, maar ook over de verpakking en de kans op schade.</P>
        <P>Een testbestelling kost geld. Maar geen testbestelling kan veel duurder worden. Want als je meteen groot bestelt en de kwaliteit valt tegen, zit je met voorraad die moeilijk te verkopen is.</P>
        <P>Bestel dus eerst klein. Test rustig. Pas als het product klopt, denk je verder.</P>

        {/* ── 11. EIGEN MERK ── */}
        <H2 id="eigen-merk">Hoe bouw je een eigen merk op?</H2>
        <P>Een merk bouwen klinkt groot. Maar in het begin hoeft het niet ingewikkeld te zijn.</P>
        <P>Een merk begint met vertrouwen. De klant moet begrijpen wat je verkoopt, waarom het product handig is en waarom hij bij jou kan bestellen.</P>
        <P>Dat begint bij één duidelijk product. Maak je productpagina sterker dan die van de gemiddelde verkoper. Gebruik duidelijke foto's. Schrijf een eerlijke omschrijving. Leg uit wat het product doet, voor wie het geschikt is en waar iemand op moet letten.</P>
        <P>Denk ook aan verpakking en presentatie. Een simpele verpakking kan al beter aanvoelen als ze netjes, schoon en stevig is.</P>
        <P>Later kun je denken aan een merknaam, logo, kaartje in de doos of een kleine productlijn. Maar dat hoeft niet op dag één.</P>
        <P>Begin met één product dat klopt. Zorg dat klanten tevreden zijn. Verzamel reviews. Leer van vragen en retouren. Daarna kun je stap voor stap verbeteren.</P>
        <P>Een merk bouw je niet door groot te doen. Je bouwt het door betrouwbaar te leveren.</P>

        {/* ── 12. VEELGEMAAKTE FOUTEN ── */}
        <H2 id="fouten">Veelgemaakte fouten bij e-commerce beginners</H2>
        <P>Beginners maken vaak dezelfde fouten. Niet omdat ze dom zijn, maar omdat e-commerce aan de buitenkant eenvoudiger lijkt dan het is.</P>
        <P>De meest voorkomende fout is te snel voorraad kopen. Je ziet een product, je wordt enthousiast en je wilt meteen beginnen. Maar zonder berekening weet je niet of het product echt winstgevend is.</P>
        <P>Een tweede fout is alleen naar de aankoopprijs kijken. Verzending, verpakking, commissie, retouren en schade kunnen je marge snel kleiner maken.</P>
        <P>Een derde fout is geen testbestelling doen. Daardoor ontdek je problemen pas wanneer je al voorraad hebt.</P>
        <P>Andere veelgemaakte fouten:</P>
        <Lijst items={[
          "slechte foto's en zwakke productteksten",
          "te weinig marge",
          "te groot of zwaar product kiezen",
          "kwetsbare producten onderschatten",
          "retourkosten vergeten",
          "leverancier te snel vertrouwen",
          "geen duidelijke productinformatie geven",
          "meteen te breed willen starten",
        ]} />
        <P>De oplossing is simpel, maar niet altijd makkelijk: rustig starten, goed rekenen en klein testen.</P>

        {/* ── 13. FAQ ── */}
        <H2 id="faq-ecommerce">Veelgestelde vragen over e-commerce en verkopen op Bol</H2>

        <FaqItem vraag="Kun je als beginner starten met e-commerce?">
          <p>Ja, maar begin klein. Je hoeft niet meteen een grote webshop of groot assortiment te hebben. Eén product is genoeg om te leren hoe online verkopen werkt.</p>
        </FaqItem>

        <FaqItem vraag="Is verkopen op Bol geschikt voor beginners?">
          <p>Voor veel beginners kan Bol een praktische start zijn. Je leert hoe productpagina's, bestellingen, verzending, marge en klantvragen werken binnen een bestaand platform. Maar je moet nog steeds goed rekenen. Bol neemt niet alle risico's weg.</p>
        </FaqItem>

        <FaqItem vraag="Heb je veel geld nodig om te starten?">
          <p>Niet per se. Je kunt klein beginnen met een testproduct of kleine voorraad. Het belangrijkste is dat je niet al je geld stopt in een product dat je nog niet goed hebt getest.</p>
        </FaqItem>

        <FaqItem vraag="Is verkopen op Bol beter dan een eigen webshop?">
          <p>Niet altijd. Bol kan makkelijker zijn om te starten, omdat er al bezoekers zijn. Een eigen webshop geeft meer vrijheid, maar vraagt ook meer werk. Voor beginners kan Bol een goede leerplek zijn. Later kun je altijd nog kijken of een eigen webshop logisch is.</p>
        </FaqItem>

        <FaqItem vraag="Wat is de grootste fout van beginners?">
          <p>De grootste fout is te snel inkopen zonder goede berekening. Veel beginners kijken naar de aankoopprijs, maar vergeten verzending, commissie, verpakking, retouren en schade. Daardoor lijkt een product winstgevend, terwijl er in de praktijk weinig overblijft.</p>
        </FaqItem>

        <FaqItem vraag="Moet je meteen een eigen merk hebben?">
          <p>Nee. Een merk kan later groeien. In het begin is het belangrijker dat je product klopt, je pagina duidelijk is en klanten tevreden zijn. Een sterk merk begint met betrouwbaarheid. Niet met een logo alleen.</p>
        </FaqItem>

        <Scheiding />
        <P>E-commerce hoeft niet groot te beginnen. Begin met begrijpen hoe het werkt. Kies één product. Reken eerlijk. Test klein. Leer van je eerste verkoop. Daarna kun je rustig verder bouwen.</P>

        {/* ── VERKEN OOK ── */}
        <div className="mt-20 pt-10 border-t" style={{ borderColor: "rgba(26,46,26,0.1)" }}>
          <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: COLORS.gold }}>
            Verken ook een andere route
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { titel: "Affiliate marketing", href: "/affiliate-marketing" },
              { titel: "Bloggen & SEO",       href: "/bloggen-en-seo" },
              { titel: "Freelancen",           href: "/freelancen" },
              { titel: "Digitale producten",  href: "/digitale-producten" },
              { titel: "Apps & AI",            href: "/apps-en-ai" },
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
