import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = {
  title: "Over ons",
  description:
    "Het verhaal achter Takwijzer: een rustige, eerlijke gids door de vele paden naar online inkomen. Onze filosofie en waarden.",
};

const values = [
  {
    title: "Eerlijkheid boven hype",
    text: "We laten zien wat werkt én wat het kost aan tijd, geduld en energie. Geen gouden bergen, geluk of trucjes.",
  },
  {
    title: "De lange termijn wint",
    text: "Duurzaam inkomen groeit langzaam. We helpen je een fundament te bouwen dat jaren meegaat, niet een piek van een week.",
  },
  {
    title: "Educatie, geen verkoop",
    text: "Wij verkopen je geen droom of cursus van duizenden euro's. We leggen uit, jij beslist.",
  },
  {
    title: "Rust in de ruis",
    text: "De wereld van online geld verdienen schreeuwt. Takwijzer fluistert — kalm, helder en met respect voor jouw aandacht.",
  },
];

export default function OverOnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Over ons"
        title="Een kalme gids door een luidruchtige wereld"
        intro="Takwijzer ontstond uit frustratie over alle valse beloftes online. Wij wilden iets anders: een eerlijke, rustige plek die de verschillende richtingen naar online inkomen helder in kaart brengt."
        accent="#7A9E7E"
      >
        <ButtonLink href="/#vakgebieden" variant="secondary">
          Verken de vakgebieden
        </ButtonLink>
      </PageHero>

      {/* Verhaal */}
      <section className="py-14 md:py-20">
        <div className="container-page">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:items-start">
            <Reveal>
              <div className="prose-takwijzer">
                <h2>Waarom Takwijzer?</h2>
                <p>
                  Online geld verdienen is toegankelijker dan ooit, en AI maakt
                  veel vaardigheden binnen handbereik. Maar door alle informatie
                  weten veel mensen niet meer waar ze moeten beginnen.
                </p>
                <p>
                  Takwijzer brengt rust in die ruis. Geen honderden strategieën,
                  maar een helder overzicht van verschillende online richtingen —
                  met eerlijke voor- en nadelen, zodat je ontdekt welke weg het
                  beste bij jou past.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="prose-takwijzer">
                <h2>Voor wie we dit maken</h2>
                <p>
                  Voor de student die wat bij wil verdienen. Voor de ouder die thuis
                  wil werken. Voor wie vastzit in een baan en stiekem droomt van meer
                  vrijheid. En voor iedereen die genoeg heeft van valse beloftes.
                </p>
                <p>
                  We hebben geen wondermiddel. Wel een eerlijke kaart, geduldig
                  getekend, zodat jij de weg kiest die bij jóu past. Want niet
                  iedereen bewandelt dezelfde weg naar online inkomen.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Waarden */}
      <section className="py-14 md:py-20">
        <div className="container-page">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Onze waarden
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold text-forest md:text-4xl">
                Waar we voor staan
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-forest/10 bg-cream-dark/40 p-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber/20 font-bold text-amber-dark">
                    0{i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-forest">{value.title}</h3>
                  <p className="mt-2 leading-relaxed text-forest/70">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14">
        <div className="container-page">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-[2rem] bg-forest px-8 py-14 text-center text-cream md:px-14">
              <h2 className="text-balance text-3xl font-bold md:text-4xl">
                Klaar om jouw richting te vinden?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-cream/70">
                Verken de vakgebieden en ontdek stap voor stap welke weg bij je past.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="/#vakgebieden" variant="secondary">
                  Bekijk de vakgebieden
                </ButtonLink>
                <Link
                  href="/contact"
                  className="focus-ring inline-flex items-center rounded-full border border-cream/30 px-6 py-3 font-semibold text-cream transition-colors hover:bg-cream/10"
                >
                  Neem contact op
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
