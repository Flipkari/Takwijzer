"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Eerlijk",
    text: "Geen gouden bergen. We benoemen ook het werk, de tijd en de risico's.",
  },
  {
    title: "Lange termijn",
    text: "We denken in jaren, niet in dagen. Duurzame groei boven snelle pieken.",
  },
  {
    title: "Educatief",
    text: "Geen verkooppraatjes maar uitleg. Jij beslist wat bij jou past.",
  },
  {
    title: "Rustig",
    text: "Een kalme gids door een luidruchtige wereld vol beloftes.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function TrustStrip() {
  return (
    <section className="relative py-20">
      <div className="container-page">
        <div className="rounded-[2rem] border border-forest/10 bg-cream-dark/50 px-7 py-12 md:px-14 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark">
                Onze belofte
              </p>
              <p className="mt-4 text-balance text-2xl font-bold leading-snug text-forest md:text-3xl">
                Wij verkopen geen droom. We geven je{" "}
                <span className="display-serif italic text-sage-dark">een eerlijk overzicht</span>{" "}
                — met respect voor jouw tijd.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-8">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                >
                  <h3 className="flex items-center gap-2 font-bold text-forest">
                    <span className="h-2 w-2 rounded-full bg-amber" />
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/70">
                    {value.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
