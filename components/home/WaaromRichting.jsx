"use client";

import { motion } from "framer-motion";
import { COLORS, FADE_IN } from "@/design/tokens";

/** Rustmoment zonder titel: waarom één richting kiezen werkt. */
export default function WaaromRichting() {
  return (
    <section className="w-full" style={{ backgroundColor: COLORS.forest }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-16 md:py-24 text-center">
        <motion.p
          {...FADE_IN}
          className="font-display leading-snug"
          style={{ color: COLORS.cream, fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
        >
          Eén richting geeft je iets wat tien ideeën nooit geven:
          <br />
          <span style={{ color: COLORS.gold }}>
            rust om ergens echt goed in te worden.
          </span>
        </motion.p>
        <motion.p
          {...FADE_IN}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-body text-base leading-relaxed mt-6 max-w-xl mx-auto"
          style={{ color: COLORS.cream, opacity: 0.65 }}
        >
          Elke stap in dezelfde richting telt op. Wat je vandaag leert, gebruik
          je morgen weer. Zo groeit kennis stap voor stap uit tot vaardigheid —
          en vaardigheid tot resultaat. Daarom begint alles hier met één keuze:
          de route die bij jou past.
        </motion.p>
      </div>
    </section>
  );
}
