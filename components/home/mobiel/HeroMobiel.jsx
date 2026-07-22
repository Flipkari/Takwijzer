"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COLORS } from "@/design/tokens";
import { HERO } from "@/lib/homeContent";

export default function HeroMobiel() {
  const rustig = useReducedMotion();
  const verschijn = (d) =>
    rustig ? {} : {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] },
    };

  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
      <div className="max-w-3xl mx-auto px-6 pt-12 pb-6 text-center">
        <h1
          className="font-display leading-[1.12] mb-5"
          style={{ color: COLORS.forest, fontSize: "clamp(1.85rem, 8vw, 2.4rem)" }}
        >
          {HERO.h1Voor} <span style={{ whiteSpace: "nowrap" }}>{HERO.h1Accent}</span> {HERO.h1Na}
        </h1>

        <motion.p
          {...verschijn(0.15)}
          className="font-body text-base leading-relaxed mb-8 max-w-xl mx-auto"
          style={{ color: COLORS.forest, opacity: 0.75 }}
        >
          {HERO.sub}
        </motion.p>
      </div>
    </section>
  );
}
