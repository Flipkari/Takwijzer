"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    label: "Ontdek",
    title: "Zie wat er mogelijk is",
    text: "Verken tien online richtingen op één plek. Geen ranglijst of hype — alleen een rustig overzicht van wat er bestaat en wat het inhoudt.",
  },
  {
    label: "Verdiep",
    title: "Lees het eerlijke verhaal",
    text: "Per vakgebied vind je voor wie het past, de echte voor- en nadelen en wat het van je vraagt. Zo kies je met je ogen open.",
  },
  {
    label: "Begin",
    title: "Zet je eerste stappen",
    text: "Elk vakgebied heeft een helder stappenplan voor beginners. Je weet precies waar je start — en wat de volgende stap is.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.6"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="hoe-het-werkt"
      className="relative scroll-mt-24 overflow-hidden bg-forest py-24 text-cream md:py-32"
    >
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Zo werkt het"
          title="Van overzicht naar je eerste stap"
          intro="Takwijzer is geen sprint maar een rustige wandeling. In drie stappen weet je waar je staat en waar je begint."
          align="center"
          className="mx-auto [&_h2]:text-cream [&_p]:text-cream/70 [&_span]:text-amber-light"
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-5xl">
          {/* Horizontale voortgangslijn (desktop) */}
          <span
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px bg-cream/15 md:block"
          />
          <motion.span
            aria-hidden
            style={{ scaleX: lineScale }}
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-amber md:block"
          />

          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <motion.li
                key={step.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                className="relative flex flex-col items-start"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-amber text-xl font-bold text-forest">
                  {i + 1}
                </span>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-amber-light">
                  {step.label}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-cream">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
