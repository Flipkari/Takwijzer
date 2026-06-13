"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    // Demo: hier zou de inschrijving naar de server gaan.
    setStatus("done");
  }

  return (
    <section id="nieuwsbrief" className="relative scroll-mt-24 py-20">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[2.5rem] bg-forest px-7 py-14 text-center text-cream md:px-16 md:py-20"
        >
          <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />
          {/* Decoratief blad-accent */}
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sage/20 blur-2xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-amber/15 blur-2xl" />

          <div className="relative mx-auto max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-1.5 text-sm text-cream/80">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Eén rustige mail per maand
            </span>
            <h2 className="mt-6 text-balance text-3xl font-bold leading-tight md:text-4xl">
              Blijf op de hoogte, in jouw tempo
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pretty text-cream/70">
              Ontvang nieuwe inzichten over de verschillende online richtingen.
              Geen spam, geen valse beloftes — je kunt je altijd uitschrijven.
            </p>

            {status === "done" ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-sage/25 px-6 py-3 font-semibold text-cream"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Welkom! Je staat op de lijst.
              </motion.p>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <div className="flex-1 text-left">
                  <label htmlFor="newsletter-email" className="sr-only">
                    E-mailadres
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    inputMode="email"
                    placeholder="jouw@email.nl"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    aria-invalid={status === "error"}
                    className="w-full rounded-full border border-cream/20 bg-cream/10 px-5 py-3.5 text-cream placeholder:text-cream/40 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/40"
                  />
                  {status === "error" && (
                    <span className="mt-2 block pl-4 text-sm text-amber-light">
                      Vul een geldig e-mailadres in.
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="focus-ring shrink-0 rounded-full bg-amber px-7 py-3.5 font-semibold text-forest transition-all duration-300 hover:bg-amber-light hover:-translate-y-0.5"
                >
                  Inschrijven
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
