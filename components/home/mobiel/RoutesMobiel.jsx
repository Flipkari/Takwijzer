"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COLORS } from "@/design/tokens";
import { ROUTES } from "@/lib/routes";
import { ROUTES_INTRO } from "@/lib/homeContent";
import { RouteIcoon } from "@/components/RouteIconen";

/* Mobiele golf (Concept A: zachte enkele golf) — enkel de organische overgang, geen
   decoratie, geen lijn. Transparante achtergrond en een negatieve marge laten de golf
   over het onderste stuk van de hero-foto vallen, zodat de foto zichtbaar doorloopt
   tot onder de golfvorm zelf — geen losse crème- of vlakke kleurstrook, puur het
   kleurcontrast tussen foto en de vlakke groene vulling geeft de golf vorm. */
function GolfMobiel() {
  return (
    <div aria-hidden="true" style={{ marginTop: "-70px" }}>
      <svg viewBox="0 0 390 112" preserveAspectRatio="none" className="w-full h-16 block">
        <path d="M0 112 V64 C55 96 125 16 200 40 C275 64 335 22 390 54 V112 Z" fill={COLORS.forest} />
      </svg>
    </div>
  );
}

export default function RoutesMobiel() {
  const rustig = useReducedMotion();

  return (
    <section id="routes" className="w-full">
      <GolfMobiel />
      <div style={{ backgroundColor: COLORS.forest }}>
        <div className="max-w-3xl mx-auto px-6 pt-10 pb-20">
          <motion.div
            initial={rustig ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="font-body text-xs tracking-[0.25em] uppercase mb-4 block" style={{ color: COLORS.gold }}>
              {ROUTES_INTRO.label}
            </span>
            <h2 className="font-display leading-tight" style={{ color: COLORS.cream, fontSize: "clamp(1.75rem, 7vw, 2.25rem)" }}>
              {ROUTES_INTRO.titel}
            </h2>
            <p className="font-body text-sm leading-relaxed mt-4" style={{ color: COLORS.cream, opacity: 0.7 }}>
              {ROUTES_INTRO.p1}
            </p>
            <p className="font-body text-sm leading-relaxed mt-3" style={{ color: COLORS.cream, opacity: 0.7 }}>
              {ROUTES_INTRO.p2}
            </p>
          </motion.div>

          <div className="mt-8 space-y-4">
            {ROUTES.map((route) => (
              <motion.a
                key={route.sleutel}
                href={route.href}
                initial={rustig ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: rustig ? 0 : 0.05 }}
                className="flex items-center gap-5 rounded-2xl p-6 transition-transform active:scale-[0.99]"
                style={{
                  backgroundColor: COLORS.cream,
                  border: "1px solid rgba(26,46,26,0.06)",
                  boxShadow: "0 18px 40px rgba(26,46,26,0.20), 0 2px 8px rgba(26,46,26,0.10)",
                }}
              >
                <RouteIcoon sleutel={route.sleutel} className="w-12 h-12 flex-shrink-0" style={{ color: COLORS.forest }} dikte={1.45} />
                <span className="flex-1 min-w-0">
                  <span className="font-display text-lg block leading-snug" style={{ color: COLORS.forest }}>{route.titel}</span>
                  <span className="font-body text-[13px] block leading-snug mt-1" style={{ color: COLORS.forest, opacity: 0.65 }}>{route.resultaat}</span>
                </span>
                <span aria-hidden="true" className="font-body text-lg flex-shrink-0" style={{ color: COLORS.gold }}>→</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
