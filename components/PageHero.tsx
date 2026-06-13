"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Compacte hero voor binnenpagina's met optioneel kleuraccent. */
export function PageHero({
  eyebrow,
  title,
  intro,
  accent = "#C8913A",
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-10 pt-32 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-dark/60 to-cream" />
        <div
          className="absolute -top-20 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ backgroundColor: `${accent}22` }}
        />
      </div>
      <div className="container-page">
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              <span className="h-px w-8" style={{ backgroundColor: accent }} />
              {eyebrow}
            </motion.span>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
            className="mt-5 text-balance text-4xl leading-[1.08] text-forest sm:text-5xl md:text-6xl"
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
              className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-forest/70"
            >
              {intro}
            </motion.p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
