"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS, SHAPE, FADE_IN } from "@/design/tokens";
import Callout from "@/components/Callout";
import Stappenplan from "@/components/Stappenplan";
import Checklist from "@/components/Checklist";
import Inhoudsopgave from "@/components/Inhoudsopgave";
import PaginaMeta from "@/components/PaginaMeta";
import LesNavigatie from "@/components/LesNavigatie";
import AffiliateEcosysteemDiagram from "@/components/routes/visuals/AffiliateEcosysteemDiagram";
import { ROUTES } from "@/lib/routes";

/**
 * AFFILIATE MARKETING — routepagina
 * In het Next.js-project wordt dit: app/affiliate-marketing/page.tsx
 *
 * Opbouw: alle herbruikbare blokken komen uit /components,
 * alle vaste waarden uit /design/tokens. Deze pagina bevat
 * alleen nog: de teksten + de volgorde van de blokken.
 */

const HOOFDSTUKKEN = [
  { id: "hoe-werkt-affiliate-marketing", titel: "Hoe werkt affiliate marketing?" },
  { id: "soorten-commissies", titel: "Welke soorten commissies bestaan er?" },
  { id: "programmas-kiezen", titel: "Hoe kies je de juiste affiliateprogramma's?" },
  { id: "programmas-vinden", titel: "Waar vind je affiliateprogramma's?" },
  { id: "bezoekers-krijgen", titel: "Hoe krijg je bezoekers naar je affiliate links?" },
];

const STAPPEN = [
  "Je meldt je aan bij een affiliateprogramma.",
  "Je ontvangt een unieke affiliate link.",
  "Je deelt deze link op je website, blog of een andere geschikte plek.",
  "Een bezoeker klikt op jouw link en doet een aankoop of voert de gewenste actie uit.",
  "Je ontvangt een commissie volgens de voorwaarden van het affiliateprogramma.",
];

const CONTROLEVRAGEN = [
  "Is dit een product waar mensen langere tijd gebruik van maken?",
  "Lost het een echt probleem op?",
  "Heeft het bedrijf een goede reputatie?",
  "Zou ik dit product zelf ook aanbevelen aan familie of vrienden?",
];

const NETWERK_BIJHOUDT = [
  "hoeveel mensen op je links klikken",
  "welke verkopen of aanmeldingen via jou komen",
  "hoeveel commissie je hebt opgebouwd",
  "wanneer een vergoeding wordt goedgekeurd",
  "wanneer je wordt uitbetaald",
];

const PRODUCTEN_VOORBEELDEN = [
  "software",
  "webhosting",
  "online cursussen",
  "zakelijke hulpmiddelen",
  "abonnementsdiensten",
  "producten die bij jouw onderwerp passen",
];

const PRODUCT_VRAGEN = [
  "Begrijp ik hoe dit product werkt?",
  "Weet ik voor wie het geschikt is?",
  "Ken ik ook de mogelijke nadelen?",
  "Kan ik uitleggen waarom iemand dit product wel of niet nodig heeft?",
  "Past het bij de vragen van mijn bezoekers?",
];

const BEOORDELING_FACTOREN = [
  "het onderwerp van je website",
  "de kwaliteit van je content",
  "het aantal bestaande pagina's",
  "hoe je het product wilt promoten",
  "of je website al volledig en betrouwbaar overkomt",
];

const VOORWAARDEN_CHECKS = [
  "hoeveel commissie je ontvangt",
  "of de commissie eenmalig of terugkerend is",
  "welke actie nodig is om commissie te verdienen",
  "hoe lang een klik wordt bijgehouden",
  "wanneer commissies worden goedgekeurd",
  "vanaf welk bedrag wordt uitbetaald",
  "welke promotiemethoden zijn toegestaan",
  "of er landen of doelgroepen zijn uitgesloten",
];

const LEER_EERST = [
  "hoe het dashboard werkt",
  "waar je affiliate links vindt",
  "hoe klikken en verkopen worden bijgehouden",
  "welke content bezoekers helpt",
  "welke vragen mensen over het product hebben",
];

const VERKEERSBRONNEN = [
  "behulpzame blogartikelen",
  "zoekmachines zoals Google",
  "sociale media",
  "video's",
  "een e-maillijst",
  "een bestaande website of community",
];

// Eenvoudige opsommingslijst — dezelfde visuele taal als de rest van Takwijzer
const Lijst = ({ items }) => (
  <ul className="mt-4 space-y-2">
    {items.map((item, i) => (
      <li
        key={i}
        className="font-body text-base md:text-lg leading-relaxed flex gap-3"
        style={{ color: COLORS.forest, opacity: 0.85 }}
      >
        <span style={{ color: COLORS.sage }} aria-hidden="true">—</span>
        {item}
      </li>
    ))}
  </ul>
);

const SOORTEN_OVERZICHT = [
  { label: "1 · Eenmalig", tekst: "Eén betaling per verkoop via jouw link. Duidelijk en direct.", bg: COLORS.beige },
  { label: "2 · Terugkerend", tekst: "Iedere maand een vergoeding zolang de klant abonnee blijft.", bg: TINTS.sage12 },
  { label: "3 · Per lead", tekst: "Vergoeding per actie, zoals een offerte-aanvraag of gratis account.", bg: TINTS.gold10 },
];

// Vaste tekststijlen — voorkomt herhaling van dezelfde regels
const P = ({ children }) => (
  <p style={{ opacity: 0.85 }}>{children}</p>
);
const TekstBlok = ({ children, className = "" }) => (
  <div
    className={`font-body text-base md:text-lg leading-relaxed space-y-6 ${className}`}
    style={{ color: COLORS.forest }}
  >
    {children}
  </div>
);
const H3 = ({ children }) => (
  <h3
    className="font-display mt-12 mb-4"
    style={{ color: COLORS.forest, fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}
  >
    {children}
  </h3>
);

export default function AffiliateArtikel() {
  return (
    <div className="w-full min-h-screen">
      <article className="max-w-3xl mx-auto px-6 md:px-10 pt-14 pb-24">
        {/* Broodkruimel */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-body text-sm mb-8"
          style={{ color: COLORS.forest, opacity: 0.55 }}
        >
          <a href="/" className="hover:underline">Home</a>
          <span className="mx-2" aria-hidden="true">/</span>
          <a href="/#routes" className="hover:underline">Routes</a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span>Affiliate marketing</span>
        </motion.nav>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="font-display leading-[1.15] mb-6"
            style={{ color: COLORS.forest, fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Wat is affiliate marketing?
          </h1>
          <PaginaMeta niveau="Beginner-vriendelijk" leesduur="10 min" bijgewerkt="juli 2026" />
        </motion.header>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TekstBlok>
            <P>
              Affiliate marketing is een manier om geld te verdienen door producten of
              diensten van andere bedrijven aan te bevelen. Wanneer iemand via jouw
              unieke affiliate link een aankoop doet of zich aanmeldt, ontvang jij een
              commissie.
            </P>
            <P>
              Voor veel beginners is dit een van de makkelijkste manieren om online te
              starten. Je hoeft namelijk geen eigen product te maken, geen voorraad te
              beheren en geen klantenservice te verzorgen. Je richt je vooral op het
              helpen van mensen en het aanbevelen van producten die bij hun vraag passen.
            </P>
            <P>
              Sommige affiliateprogramma's betalen eenmalig per verkoop. Andere betalen
              iedere maand zolang de klant abonnee blijft. Denk bijvoorbeeld aan een
              internetabonnement, een e-mailmarketingtool of een streamingdienst.
              Hierdoor kun je op termijn een terugkerend inkomen opbouwen.
            </P>
            <P>
              Maar niet ieder bedrijf heeft een affiliateprogramma. Sommige programma's
              kun je binnen enkele minuten aanvragen, terwijl andere eerst controleren of
              je bijvoorbeeld een website, blog of relevant publiek hebt.
            </P>
            <P>
              In deze gids ontdek je hoe affiliate marketing werkt, welke soorten
              commissies er bestaan en hoe je de juiste affiliateprogramma's kiest.
            </P>
          </TekstBlok>
        </motion.div>

        <Inhoudsopgave items={HOOFDSTUKKEN} />

        <div className="mt-16 space-y-16">
          {/* ------------------------------------------------------ */}
          {/* HOOFDSTUK 1                                             */}
          {/* ------------------------------------------------------ */}
          <section id="hoe-werkt-affiliate-marketing">
            <h2 className="font-display mb-5" style={{ color: COLORS.forest, fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
              Hoe werkt affiliate marketing?
            </h2>

            <TekstBlok>
              <P>
                Affiliate marketing is eenvoudiger dan veel mensen denken. Het idee is
                simpel: je beveelt producten of diensten van een ander bedrijf aan, en
                bij elke verkoop of aanmelding via jouw link verdien jij een commissie.
              </P>
              <P>Het proces verloopt meestal in vijf eenvoudige stappen:</P>
            </TekstBlok>

            <Stappenplan stappen={STAPPEN} />

            <AffiliateEcosysteemDiagram />

            <p className="font-body text-base md:text-lg leading-relaxed mt-8" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Het bedrag dat je verdient, verschilt per bedrijf en per product. Sommige
              programma's betalen een vast bedrag per verkoop, terwijl andere een
              percentage van de verkoopprijs uitkeren.{" "}
              <a href="#soorten-commissies" className="underline underline-offset-2" style={{ color: COLORS.gold }}>
                Later in deze gids
              </a>{" "}
              leggen we uit welke soorten commissies er bestaan en waar je op moet letten.
            </p>

            <Callout soort="ervaring">
              <P>
                Ik weet nog goed hoe verbaasd ik was toen ik voor het eerst over
                affiliate marketing hoorde.
              </P>
              <P>
                In mijn hoofd moest online geld verdienen ingewikkeld zijn. Ik dacht
                dat je zelf een product moest maken, een groot bedrijf nodig had of
                technisch heel sterk moest zijn. Daardoor voelde de wereld van online
                marketing in het begin behoorlijk overweldigend.
              </P>
              <P>Pas na een paar dagen viel het kwartje.</P>
              <P>
                Ik ontdekte dat affiliate marketing in de basis verrassend eenvoudig
                werkt: je meldt je aan bij een affiliateprogramma, ontvangt een unieke
                link en krijgt een commissie wanneer iemand via die link een aankoop
                doet of zich aanmeldt. Sommige bedrijven betalen zelfs een terugkerende
                commissie zolang de klant abonnee blijft.
              </P>
              <P>Dat idee fascineerde mij. Ik had nooit gedacht dat zo'n systeem bestond.</P>
              <P>
                Toch bleef één belangrijke vraag door mijn hoofd spelen: hoe krijg je
                mensen zover om op jouw affiliate link te klikken?
              </P>
              <P>
                Voor mij was YouTube geen optie. Niet omdat ik verlegen ben, maar omdat
                ik liever achter de schermen werk. Ik wilde mensen helpen zonder zelf
                voortdurend in beeld te hoeven zijn.
              </P>
              <P>Die zoektocht bracht mij uiteindelijk bij SEO.</P>
              <P>
                Daardoor ontdekte ik dat je ook bezoekers kunt bereiken via Google.
                Dat is nog altijd mijn favoriete manier om mensen te helpen én
                affiliate marketing toe te passen. Later in deze gids leg ik uit hoe
                SEO daarbij een belangrijke rol kan spelen.
              </P>
            </Callout>
          </section>

          {/* ------------------------------------------------------ */}
          {/* HOOFDSTUK 2                                             */}
          {/* ------------------------------------------------------ */}
          <section id="soorten-commissies">
            <h2 className="font-display mb-5" style={{ color: COLORS.forest, fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
              Welke soorten commissies bestaan er?
            </h2>

            <TekstBlok>
              <P>
                Niet elk affiliateprogramma betaalt op dezelfde manier. Sommige
                bedrijven betalen je één keer wanneer iemand via jouw link iets koopt.
                Andere bedrijven betalen je juist iedere maand zolang de klant blijft
                betalen.
              </P>
              <P>
                Daarom is het belangrijk om niet alleen naar het commissiepercentage te
                kijken, maar ook naar de manier waarop je wordt betaald. Een hoog
                percentage klinkt aantrekkelijk, maar zegt niet altijd alles. Een lage
                terugkerende commissie kan op lange termijn soms meer waard zijn dan
                één hoge eenmalige betaling.
              </P>
              <P>
                Tegelijk kan een hoge eenmalige commissie juist interessant zijn
                wanneer je de juiste doelgroep bereikt en sneller resultaat wilt zien.
                In dat geval kun je met relatief weinig verkopen al een mooi inkomen
                opbouwen.
              </P>
            </TekstBlok>

            {/* Scanbaar overzicht — wordt in Prioriteit 2 het VergelijkingsBlok */}
            <div className="grid sm:grid-cols-3 gap-5 mt-8">
              {SOORTEN_OVERZICHT.map((soort, i) => (
                <motion.div
                  key={soort.label}
                  {...FADE_IN}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`p-6 ${SHAPE.radius}`}
                  style={{ backgroundColor: soort.bg }}
                >
                  <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
                    {soort.label}
                  </p>
                  <p className="font-body text-sm leading-relaxed" style={{ color: COLORS.forest, opacity: 0.8 }}>
                    {soort.tekst}
                  </p>
                </motion.div>
              ))}
            </div>

            <H3>1. Eenmalige commissie</H3>
            <TekstBlok>
              <P>
                Bij een eenmalige commissie ontvang je één keer geld wanneer iemand via
                jouw affiliate link een aankoop doet. Dit is een van de meest
                voorkomende vormen van affiliate marketing.
              </P>
              <P>
                Stel dat je een softwaretool aanbeveelt en iemand koopt via jouw link
                een jaarabonnement. Dan ontvang jij een commissie voor die verkoop.
                Daarna stopt de vergoeding, ook als de klant de tool jarenlang blijft
                gebruiken.
              </P>
              <P>
                Eenmalige commissies kunnen interessant zijn wanneer het bedrag per
                verkoop hoog genoeg is. Denk bijvoorbeeld aan webhosting, cursussen,
                software of digitale producten. Het voordeel is dat je meteen duidelijk
                weet wat je ongeveer per verkoop kunt verdienen.
              </P>
              <P>
                Het nadeel is dat je steeds nieuwe verkopen nodig hebt om te blijven
                verdienen. Je bouwt dus minder snel een terugkerend inkomen op dan bij
                programma's die maandelijks blijven uitbetalen.
              </P>
            </TekstBlok>

            <H3>2. Terugkerende commissie</H3>
            <TekstBlok>
              <P>
                Bij een terugkerende commissie ontvang je niet één keer een vergoeding,
                maar iedere maand zolang de klant abonnee blijft. Dit model komt vooral
                voor bij software, e-mailmarketingtools, webhosting en andere
                abonnementsdiensten.
              </P>
              <P>Persoonlijk spreekt dit type commissie mij het meest aan.</P>
              <P>
                Op het eerste gezicht lijken bedragen van €20, €30 of €50 per klant
                misschien niet bijzonder hoog. Maar na verloop van tijd kan dat
                veranderen. Stel dat je deze week tien nieuwe klanten aanbrengt. Een
                paar maanden later komen daar weer nieuwe klanten bij. Ondertussen leer
                je steeds beter hoe je meer bezoekers bereikt en hoe je waardevolle
                content maakt.
              </P>
              <P>
                Ik vergelijk het graag met een sneeuwbal die langzaam van een heuvel
                begint te rollen. In het begin lijkt hij klein, maar naarmate je blijft
                bouwen en ervaring opdoet, kan hij steeds groter worden.
              </P>
              <P>
                Natuurlijk blijven niet alle klanten voor altijd abonnee. Toch gaf
                juist dit model mij de motivatie om mij verder te verdiepen in
                affiliate marketing. Je bouwt namelijk niet alleen aan nieuwe verkopen,
                maar ook aan een inkomen dat iedere maand kan blijven terugkomen.
              </P>
              <P>
                Wat mij ook aansprak, was de rust die dit gaf. Op internet word je
                voortdurend verleid door nieuwe ideeën en de volgende 'gouden kans'.
                Daardoor is het gemakkelijk om steeds opnieuw te beginnen en nergens
                echt goed in te worden.
              </P>
              <P>
                Juist daarom koos ik ervoor om mij te richten op één strategie die ik
                stap voor stap kon verbeteren. In plaats van steeds achter nieuwe
                trends aan te gaan, bouw je langzaam verder aan iets dat op de lange
                termijn steeds meer waarde kan opleveren.
              </P>
            </TekstBlok>

            <H3>3. Commissie per lead</H3>
            <TekstBlok>
              <P>
                Bij een commissie per lead hoeft iemand niet direct iets te kopen. Je
                ontvangt een vergoeding zodra iemand een bepaalde actie uitvoert. Dat
                kan bijvoorbeeld het aanvragen van een offerte zijn, het aanmaken van
                een gratis account of het invullen van een contactformulier.
              </P>
              <P>
                Dit type commissie komt regelmatig voor bij bedrijven die eerst nieuwe
                potentiële klanten willen verzamelen voordat ze iets verkopen.
              </P>
              <P>
                De vergoeding per lead ligt vaak lager dan bij een verkoop. Daar staat
                tegenover dat bezoekers minder snel afhaken, omdat zij nog geen geld
                hoeven uit te geven. Daardoor kan dit model interessant zijn wanneer je
                veel bezoekers naar je website trekt.
              </P>
              <P>
                Niet ieder commissiemodel past bij dezelfde strategie. Sommige
                affiliate marketeers geven de voorkeur aan hoge eenmalige commissies,
                terwijl anderen juist kiezen voor terugkerende commissies of commissies
                per lead.
              </P>
              <P>
                Welke keuze het beste is, hangt af van jouw doelen, de producten die je
                promoot en de doelgroep die je wilt bereiken.
              </P>
              <P>
                In{" "}
                <a href="#programmas-kiezen" className="underline underline-offset-2" style={{ color: COLORS.gold }}>
                  het volgende hoofdstuk
                </a>{" "}
                bekijken we hoe je een affiliateprogramma kiest dat past bij jouw
                situatie en waar je op moet letten voordat je je aanmeldt.
              </P>
            </TekstBlok>
          </section>

          {/* ------------------------------------------------------ */}
          {/* HOOFDSTUK 3                                             */}
          {/* ------------------------------------------------------ */}
          <section id="programmas-kiezen">
            <h2 className="font-display mb-5" style={{ color: COLORS.forest, fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
              Hoe kies je de juiste affiliateprogramma's?
            </h2>

            <TekstBlok>
              <P>
                Niet ieder affiliateprogramma is automatisch een goede keuze. Een hoge
                commissie klinkt aantrekkelijk, maar zegt weinig over de kwaliteit van
                het product of de kans dat mensen het ook echt blijven gebruiken.
              </P>
              <P>
                Toen ik zelf begon met affiliate marketing, keek ik vooral naar hoeveel
                ik kon verdienen. Later ontdekte ik dat een goed affiliateprogramma
                veel meer is dan alleen een hoog commissiepercentage.
              </P>
            </TekstBlok>

            <H3>Kies een product waar je zelf achter staat</H3>
            <TekstBlok>
              <P>
                Voordat je een product aanbeveelt, is het belangrijk dat je begrijpt
                wat het doet, voor wie het bedoeld is en welk probleem het oplost. Pas
                dan kun je er eerlijk over schrijven en bepalen of het echt bij jouw
                doelgroep past.
              </P>
              <P>
                Wanneer je zelf achter een product staat, wordt het bovendien veel
                makkelijker om er waardevolle content over te maken. Je hoeft mensen
                niet te overtuigen — je helpt hen bij het maken van een goede keuze.
              </P>
            </TekstBlok>

            <H3>Kijk verder dan alleen de commissie</H3>
            <TekstBlok>
              <P>
                Een hoog commissiepercentage is mooi meegenomen, maar mag nooit de
                enige reden zijn om een affiliateprogramma te kiezen.
              </P>
              <P>Vraag jezelf bijvoorbeeld af:</P>
            </TekstBlok>

            <Checklist items={CONTROLEVRAGEN} />

            <p className="font-body text-base md:text-lg leading-relaxed mt-8" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Vaak blijkt dat een betrouwbaar product met een iets lagere commissie op
              de lange termijn meer oplevert dan een product met een hoge commissie
              waar weinig mensen tevreden over zijn.
            </p>

            <H3>Denk aan de lange termijn</H3>
            <TekstBlok>
              <P>
                Wat mij uiteindelijk het meest hielp, was anders leren kijken naar
                affiliate marketing. Ik zocht niet langer naar producten waarmee ik
                snel iets kon verdienen, maar naar producten die mensen langere tijd
                blijven gebruiken.
              </P>
              <P>
                Daardoor bouw je niet alleen aan losse verkopen, maar ook aan
                vertrouwen bij je bezoekers. En juist dat vertrouwen is op de lange
                termijn vaak meer waard dan een hoge commissie op één verkoop.
              </P>
              <P>
                In het volgende hoofdstuk bekijken we waar je affiliateprogramma's
                kunt vinden en hoe je bepaalt welke het beste bij jouw website passen.
              </P>
            </TekstBlok>
          </section>

          {/* ------------------------------------------------------ */}
          <section id="programmas-vinden">
            <h2 className="font-display mb-5" style={{ color: COLORS.forest, fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
              Waar vind je affiliateprogramma's?
            </h2>

            <TekstBlok>
              <P>
                Je hoeft niet direct tientallen affiliateprogramma's te zoeken. Begin
                bij producten en diensten die passen bij het onderwerp van je website
                en die je zelf goed begrijpt.
              </P>
              <P>
                Wanneer je weet voor wie een product bedoeld is en welk probleem het
                oplost, kun je er ook eerlijker en duidelijker over schrijven.
              </P>
            </TekstBlok>

            <H3>Kijk op de website van het bedrijf</H3>
            <TekstBlok>
              <P>
                Veel bedrijven beheren hun affiliateprogramma zelf. Kijk daarom eerst
                op de officiële website van het bedrijf dat je wilt aanbevelen.
              </P>
              <P>Onderaan de website vind je soms een link met een naam zoals:</P>
            </TekstBlok>
            <Lijst items={["Affiliateprogramma", "Partnerprogramma", "Partners", "Affiliates", "Referralprogramma"]} />
            <TekstBlok className="mt-6">
              <P>
                Via die pagina lees je meestal hoe het programma werkt, hoeveel
                commissie je kunt ontvangen en aan welke voorwaarden je moet voldoen.
              </P>
              <P>Kun je geen partnerpagina vinden? Zoek dan in een zoekmachine op:</P>
            </TekstBlok>
            <div className="mt-4 p-5 rounded-xl" style={{ backgroundColor: COLORS.beige }}>
              <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85, fontStyle: "italic" }}>
                bedrijfsnaam + affiliateprogramma
              </p>
            </div>
            <TekstBlok className="mt-6">
              <P>Je kunt ook zoeken op:</P>
            </TekstBlok>
            <div className="mt-4 p-5 rounded-xl" style={{ backgroundColor: COLORS.beige }}>
              <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85, fontStyle: "italic" }}>
                bedrijfsnaam + partnerprogramma
              </p>
            </div>
            <p className="font-body text-base md:text-lg leading-relaxed mt-6" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Controleer altijd of je op de officiële website van het bedrijf
              terechtkomt voordat je je aanmeldt.
            </p>

            <H3>Zoek via een affiliatenetwerk</H3>
            <TekstBlok>
              <P>Sommige bedrijven beheren hun affiliateprogramma niet zelf. Ze werken via een affiliatenetwerk.</P>
              <P>
                Een affiliatenetwerk is een platform dat bedrijven en affiliatepartners
                bij elkaar brengt. Je maakt daar meestal één account aan. Daarna kun je
                verschillende programma's bekijken en je aanmelden bij bedrijven die
                bij jouw onderwerp passen.
              </P>
              <P>Het netwerk houdt onder andere bij:</P>
            </TekstBlok>
            <Lijst items={NETWERK_BIJHOUDT} />
            <p className="font-body text-base md:text-lg leading-relaxed mt-6" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Een netwerk kan handig zijn omdat je meerdere programma's op één plek
              beheert. Toch hoef je je niet direct bij ieder beschikbaar programma aan
              te melden. Kies alleen programma's die werkelijk passen bij je doelgroep.
            </p>

            <H3>Begin bij producten die je al kent</H3>
            <TekstBlok>
              <P>
                Een goede eerste stap is kijken naar hulpmiddelen die je zelf gebruikt
                of goed kent. Denk bijvoorbeeld aan:
              </P>
            </TekstBlok>
            <Lijst items={PRODUCTEN_VOORBEELDEN} />
            <TekstBlok className="mt-6">
              <P>
                Dat betekent niet dat je ieder product dat je gebruikt automatisch
                moet aanbevelen. Vraag jezelf eerst af:
              </P>
            </TekstBlok>
            <Checklist items={PRODUCT_VRAGEN} />
            <p className="font-body text-base md:text-lg leading-relaxed mt-6" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Hoe beter je het product kent, hoe makkelijker het wordt om behulpzame
              content te maken in plaats van alleen een affiliate link te plaatsen.
            </p>

            <H3>Niet ieder programma accepteert beginners direct</H3>
            <TekstBlok>
              <P>
                Bij sommige affiliateprogramma's kun je je snel aanmelden. Andere
                bedrijven beoordelen eerst je aanvraag. Ze kunnen bijvoorbeeld kijken
                naar:
              </P>
            </TekstBlok>
            <Lijst items={BEOORDELING_FACTOREN} />
            <TekstBlok className="mt-6">
              <P>
                Een afwijzing betekent niet automatisch dat je website slecht is. Soms
                zoekt een bedrijf alleen partners met een bestaand publiek of een
                website die al langer actief is.
              </P>
              <P>Werk in dat geval eerst verder aan je content en probeer het later opnieuw.</P>
            </TekstBlok>

            <H3>Lees de voorwaarden voordat je begint</H3>
            <TekstBlok>
              <P>Ieder affiliateprogramma heeft eigen regels. Controleer daarom vóór je je aanmeldt:</P>
            </TekstBlok>
            <Lijst items={VOORWAARDEN_CHECKS} />
            <TekstBlok className="mt-6">
              <P>
                Sommige programma's staan bijvoorbeeld niet toe dat je op hun merknaam
                adverteert. Andere programma's hebben regels voor e-mail, sociale
                media, kortingscodes of betaalde advertenties.
              </P>
              <P>
                Door de voorwaarden vooraf te lezen, voorkom je dat opgebouwde
                commissies later worden afgekeurd.
              </P>
            </TekstBlok>

            <H3>Begin met één of twee programma's</H3>
            <TekstBlok>
              <P>
                Meer programma's betekent niet automatisch meer inkomsten. Wanneer je
                te veel producten tegelijk probeert te promoten, wordt het moeilijker
                om ieder product goed te begrijpen en er sterke content over te maken.
              </P>
              <P>
                Begin daarom met één of twee programma's die logisch aansluiten bij
                je onderwerp. Leer eerst:
              </P>
            </TekstBlok>
            <Lijst items={LEER_EERST} />
            <p className="font-body text-base md:text-lg leading-relaxed mt-6" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Daarna kun je rustig uitbreiden.
            </p>

            <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
              <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
                Kort samengevat
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
                Je vindt affiliateprogramma's via de officiële website van een bedrijf
                of via een affiliatenetwerk. Begin bij producten die je begrijpt en die
                passen bij je doelgroep. Lees altijd de voorwaarden en meld je niet
                zonder reden bij tientallen programma's aan. Eén betrouwbaar programma
                is genoeg om te leren hoe het systeem in de praktijk werkt.
              </p>
            </div>
          </section>

          {/* ------------------------------------------------------ */}
          <section id="bezoekers-krijgen">
            <h2 className="font-display mb-5" style={{ color: COLORS.forest, fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
              Hoe krijg je bezoekers naar je affiliate links?
            </h2>

            <TekstBlok>
              <P>Een affiliate link levert pas iets op wanneer de juiste mensen hem vinden.</P>
              <P>
                Je hoeft daarom niet alleen te weten welk product je wilt aanbevelen.
                Je hebt ook een manier nodig om bezoekers te bereiken die al interesse
                hebben in dat onderwerp.
              </P>
              <P>Dat kan bijvoorbeeld via:</P>
            </TekstBlok>
            <Lijst items={VERKEERSBRONNEN} />
            <p className="font-body text-base md:text-lg leading-relaxed mt-6" style={{ color: COLORS.forest, opacity: 0.85 }}>
              Je hoeft niet ieder kanaal tegelijk te gebruiken. Kies liever één manier
              die bij je past en leer die stap voor stap beter gebruiken.
            </p>

            <H3>Bezoekers krijgen via SEO</H3>
            <TekstBlok>
              <P>Voor mij voelde SEO het meest natuurlijk.</P>
              <P>
                Ik wilde liever achter de schermen werken dan voortdurend zelf in beeld
                verschijnen. Met SEO kun je artikelen maken rond vragen waar mensen al
                naar zoeken.
              </P>
              <P>
                Iemand zoekt bijvoorbeeld naar een uitleg, vergelijking of oplossing.
                Wanneer jouw artikel goed aansluit bij die vraag, kan die bezoeker via
                een zoekmachine op je website terechtkomen.
              </P>
              <P>
                In het artikel kun je eerst behulpzame informatie geven. Daarna kun
                je, wanneer het echt relevant is, verwijzen naar een passend product
                via je affiliate link.
              </P>
              <P>Dat is anders dan willekeurig links verspreiden.</P>
              <P>
                Je helpt eerst iemand met zijn vraag. De affiliate link is pas de
                volgende stap wanneer het product werkelijk past.
              </P>
            </TekstBlok>

            <H3>Kies één verkeersbron om mee te beginnen</H3>
            <TekstBlok>
              <P>
                Veel beginners proberen tegelijk te bloggen, video's te maken,
                sociale media bij te houden en een e-maillijst op te bouwen.
              </P>
              <P>Daardoor wordt het moeilijk om ergens goed in te worden.</P>
              <P>Begin liever met één verkeersbron.</P>
              <P>
                Wil je leren hoe je behulpzame artikelen maakt die via zoekmachines
                gevonden kunnen worden? Ga dan verder met de route{" "}
                <a href="/bloggen-en-seo" className="underline underline-offset-2" style={{ color: COLORS.gold }}>
                  Bloggen & SEO
                </a>.
              </P>
            </TekstBlok>

            <div className="mt-10 p-6 rounded-2xl" style={{ backgroundColor: COLORS.beige }}>
              <p className="font-body text-xs tracking-widest uppercase mb-3" style={{ color: COLORS.gold }}>
                Kort samengevat
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: COLORS.forest, opacity: 0.85 }}>
                Een affiliate link heeft bezoekers nodig. Kies één manier om de juiste
                mensen te bereiken en bouw die rustig op. Voor wie liever via
                behulpzame artikelen werkt, is Bloggen & SEO een logische volgende
                route.
              </p>
            </div>
          </section>
        </div>

        <LesNavigatie
          vorige={{ titel: "Alle routes", href: "/#routes" }}
          volgende={{ titel: "Bloggen & SEO", href: "/bloggen-en-seo" }}
        />

        {/* Verken ook een andere route — wordt in Prioriteit 2 de InterneLinkKaart */}
        <div className="mt-16 pt-10 border-t" style={{ borderColor: TINTS.forest10 }}>
          <p className="font-body text-xs tracking-widest uppercase mb-5" style={{ color: COLORS.gold }}>
            Verken ook een andere route
          </p>
          <div className="flex flex-wrap gap-3">
            {ROUTES.filter((r) => r.sleutel !== "affiliate").map((route) => (
              <a
                key={route.titel}
                href={route.href}
                className={`font-body text-sm px-5 py-2.5 border ${SHAPE.radiusSmall} transition-colors hover:shadow-sm`}
                style={{ borderColor: TINTS.forest15, color: COLORS.forest }}
              >
                {route.titel} →
              </a>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
