"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS, TINTS, FADE_IN } from "@/design/tokens";
import { ROUTES } from "@/lib/routes";

/** Routekiezer met puntensysteem: elk antwoord geeft punten aan
    meerdere routes; de hoogste score wint. */
const QUIZ = [
  {
    vraag: "Wat past het beste bij jou?",
    opties: [
      { tekst: "Schrijven, uitleggen en mensen op weg helpen", punten: { affiliate: 2, blogseo: 2 } },
      { tekst: "Producten vinden, verkopen en verbeteren", punten: { ecommerce: 3, digitaal: 1 } },
      { tekst: "Je vaardigheden direct inzetten voor klanten", punten: { freelance: 3 } },
      { tekst: "Bouwen en technisch puzzelen", punten: { apps: 2, digitaal: 1 } },
    ],
  },
  {
    vraag: "Hoeveel tijd kun je wekelijks vrijmaken?",
    opties: [
      { tekst: "Minder dan 3 uur", punten: { affiliate: 1, blogseo: 1, digitaal: 1 } },
      { tekst: "3 tot 10 uur", punten: { freelance: 1, ecommerce: 1, affiliate: 1 } },
      { tekst: "Meer dan 10 uur", punten: { ecommerce: 1, apps: 1, freelance: 1 } },
    ],
  },
  {
    vraag: "Wat spreekt je meer aan?",
    opties: [
      { tekst: "Sneller eerste resultaat zien", punten: { freelance: 2, ecommerce: 1 } },
      { tekst: "Langzaam bouwen aan iets blijvends", punten: { blogseo: 1, affiliate: 1, digitaal: 1, apps: 1 } },
    ],
  },
];

const START_SCORES = { ecommerce: 0, affiliate: 0, blogseo: 0, freelance: 0, digitaal: 0, apps: 0 };

export default function Routekiezer() {
  const [stap, setStap] = useState(0);
  const [scores, setScores] = useState(START_SCORES);
  const [klaar, setKlaar] = useState(false);

  function kies(optie) {
    const nieuw = { ...scores };
    Object.entries(optie.punten).forEach(([route, p]) => (nieuw[route] += p));
    setScores(nieuw);
    if (stap + 1 < QUIZ.length) setStap(stap + 1);
    else setKlaar(true);
  }

  function opnieuw() {
    setStap(0);
    setScores(START_SCORES);
    setKlaar(false);
  }

  const winnaar = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0];
  const resultaat = ROUTES.find((r) => r.sleutel === winnaar) || ROUTES[0];

  return (
    <section id="routekiezer" className="w-full" style={{ backgroundColor: COLORS.cream }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
        <motion.div {...FADE_IN}>
          <span className="font-body text-xs tracking-widest uppercase mb-4 block" style={{ color: COLORS.gold }}>
            Routekiezer
          </span>
          <h2
            className="font-display leading-tight mb-4"
            style={{ color: COLORS.forest, fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Weet je niet waar je moet beginnen?
          </h2>
          <p className="font-body text-base leading-relaxed mb-12" style={{ color: COLORS.forest, opacity: 0.7 }}>
            Drie korte vragen. Geen account, geen e-mailadres nodig.
          </p>
        </motion.div>

        <motion.div
          {...FADE_IN}
          className="rounded-2xl p-8 md:p-12 mx-auto max-w-xl"
          style={{ backgroundColor: "white", boxShadow: "0 8px 30px rgba(26,46,26,0.08)" }}
        >
          <AnimatePresence mode="wait">
            {!klaar ? (
              <motion.div
                key={stap}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-body text-xs mb-6" style={{ color: COLORS.sage }}>
                  Vraag {stap + 1} van {QUIZ.length}
                </p>
                <h3 className="font-display text-xl mb-8" style={{ color: COLORS.forest }}>
                  {QUIZ[stap].vraag}
                </h3>
                <div className="flex flex-col gap-3">
                  {QUIZ[stap].opties.map((optie) => (
                    <button
                      key={optie.tekst}
                      onClick={() => kies(optie)}
                      className="font-body text-left px-5 py-3.5 rounded-xl border transition-colors hover:bg-[#7A9E7E1F]"
                      style={{ borderColor: TINTS.forest15, color: COLORS.forest }}
                    >
                      {optie.tekst}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="resultaat"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-body text-xs mb-4" style={{ color: COLORS.sage }}>
                  Jouw route om mee te beginnen
                </p>
                <h3 className="font-display text-2xl mb-3" style={{ color: COLORS.forest }}>
                  {resultaat.titel}
                </h3>
                <p className="font-body text-sm leading-relaxed mb-8" style={{ color: COLORS.forest, opacity: 0.75 }}>
                  {resultaat.resultaat}
                </p>
                <div className="flex flex-wrap justify-center items-center gap-4">
                  <a
                    href={resultaat.href}
                    className="font-body font-medium px-6 py-3 rounded-xl inline-block"
                    style={{ backgroundColor: COLORS.forest, color: COLORS.cream }}
                  >
                    Start deze route
                  </a>
                  <button
                    onClick={opnieuw}
                    className="font-body text-sm underline underline-offset-2"
                    style={{ color: COLORS.forest, opacity: 0.6 }}
                  >
                    Opnieuw
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
