"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const paragraphs = [
  "Online geld verdienen is toegankelijker dan ooit. Dankzij AI kun je vandaag websites bouwen, apps ontwikkelen, teksten schrijven en nieuwe vaardigheden leren — zonder jarenlange ervaring.",
  "Maar er is zóveel informatie dat veel mensen niet meer weten waar ze moeten beginnen. De één zweert bij affiliate marketing, de ander bij e-commerce, freelancen of content maken. Voor je het weet probeer je overal een beetje, en kom je nergens echt vooruit.",
  "Takwijzer geeft je overzicht. Geen honderden strategieën — gewoon een helder overzicht van verschillende online richtingen, zodat je ontdekt welke weg het beste bij jou past.",
];

export function IntroStory() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark"
          >
            <span className="h-px w-8 bg-amber" aria-hidden />
            Waarom Takwijzer
          </motion.span>

          <div className="mt-8 flex flex-col gap-6">
            {paragraphs.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                className={
                  i === 0
                    ? "text-pretty text-2xl font-medium leading-snug text-forest md:text-3xl"
                    : "text-pretty text-lg leading-relaxed text-forest/70"
                }
              >
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
