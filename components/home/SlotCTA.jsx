"use client";

import { motion } from "framer-motion";
import { COLORS, FADE_IN } from "@/design/tokens";

export default function SlotCTA() {
  return (
    <section className="w-full" style={{ backgroundColor: COLORS.forest }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
        <motion.h2
          {...FADE_IN}
          className="font-display leading-tight mb-5"
          style={{ color: COLORS.cream, fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
        >
          Eén richting. Eén rustige eerste stap.
        </motion.h2>
        <motion.p
          {...FADE_IN}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-body text-base leading-relaxed mb-8"
          style={{ color: COLORS.cream, opacity: 0.7 }}
        >
          Doe de routekiezer en ontdek waar jij het beste kunt beginnen.
        </motion.p>
        <a
          href="#routekiezer"
          className="font-body font-medium px-8 py-4 rounded-xl inline-block transition-transform hover:scale-[1.02]"
          style={{ backgroundColor: COLORS.gold, color: COLORS.forest }}
        >
          Ontdek jouw route
        </a>
      </div>
    </section>
  );
}
