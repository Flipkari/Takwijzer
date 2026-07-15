"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COLORS } from "@/design/tokens";
import { HERO } from "@/lib/homeContent";
import { USP_ICONEN } from "@/components/home/MiniIconen";

export default function HeroDesktop() {
  const rustig = useReducedMotion();
  const verschijn = (d) =>
    rustig ? {} : {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] },
    };

  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
      <div className="max-w-3xl mx-auto px-10 pt-6 pb-6 text-center">
        <motion.h1
          {...verschijn(0)}
          className="font-display mb-4"
          style={{ color: COLORS.forest, fontSize: "3.1rem", lineHeight: 1.05 }}
        >
          {HERO.h1Voor}<br />
          <em style={{ fontStyle: "italic" }}>{HERO.h1Accent}</em><br />
          {HERO.h1Na}
        </motion.h1>

        <motion.p
          {...verschijn(0.15)}
          className="font-body leading-relaxed mb-6 mx-auto"
          style={{ color: COLORS.forest, opacity: 0.75, fontSize: "15px", maxWidth: "460px" }}
        >
          {HERO.sub}
        </motion.p>

        <motion.div {...verschijn(0.3)}>
          <a
            href={HERO.ctaHref}
            className="font-body font-medium px-8 py-3 rounded-xl inline-block transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: COLORS.forest, color: COLORS.cream }}
          >
            {HERO.ctaLabel}
          </a>
        </motion.div>

        <motion.div
          {...verschijn(0.45)}
          className="flex items-center justify-center gap-x-7 mt-5 font-body text-sm"
          style={{ color: COLORS.forest, opacity: 0.6 }}
        >
          {HERO.usps.map((tekst, i) => {
            const Icoon = USP_ICONEN[i];
            return (
              <span key={tekst} className="inline-flex items-center gap-2">
                {i > 0 && <span className="w-1 h-1 rounded-full -ml-3 mr-2" style={{ backgroundColor: COLORS.sage }} />}
                <Icoon /> {tekst}
              </span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
