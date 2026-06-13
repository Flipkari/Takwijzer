import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Vragen, ideeën of feedback over Takwijzer? Stuur ons een bericht — we lezen elk bericht persoonlijk.",
};

const points = [
  {
    title: "Persoonlijk antwoord",
    text: "Geen geautomatiseerde bots. Een mens leest je bericht en reageert.",
  },
  {
    title: "Suggesties welkom",
    text: "Mis je een vakgebied of onderwerp? Laat het weten — Takwijzer blijft groeien.",
  },
  {
    title: "Rustig tempo",
    text: "We reageren meestal binnen een paar werkdagen. Bedankt voor je geduld.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Laten we kennismaken"
        intro="Heb je een vraag, idee of gewoon iets te delen? We horen het graag. Vul het formulier in en we nemen contact met je op."
        accent="#C8913A"
      />

      <section className="pb-20">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
            <Reveal>
              <div className="rounded-[2rem] border border-forest/10 bg-cream-dark/30 p-7 md:p-10">
                <ContactForm />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="text-2xl font-bold text-forest">Goed om te weten</h2>
                  <p className="mt-2 text-forest/70">
                    Een paar dingen die je van ons kunt verwachten.
                  </p>
                </div>
                <ul className="flex flex-col gap-5">
                  {points.map((point) => (
                    <li key={point.title} className="flex items-start gap-4">
                      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sage-dark">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <div>
                        <h3 className="font-semibold text-forest">{point.title}</h3>
                        <p className="text-sm leading-relaxed text-forest/70">
                          {point.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-2 rounded-3xl bg-forest p-7 text-cream">
                  <p className="text-sm font-semibold uppercase tracking-widest text-amber-light">
                    Liever direct?
                  </p>
                  <a
                    href="mailto:hallo@takwijzer.nl"
                    className="mt-2 inline-block text-lg font-bold text-cream transition-colors hover:text-amber-light"
                  >
                    hallo@takwijzer.nl
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
