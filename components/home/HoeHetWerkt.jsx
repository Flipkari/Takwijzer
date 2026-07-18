"use client";

import { motion } from "framer-motion";
import { COLORS, TINTS, FADE_IN } from "@/design/tokens";

const STAPPEN = [
  {
    titel: "Kies je richting",
    tekst: "Verken de zes routes of doe de routekiezer. Eerst richting, dan pas actie.",
  },
  {
    titel: "Volg de gidsen",
    tekst: "Elke route heeft heldere lessen die je stap voor stap doorloopt, zonder jargon.",
  },
  {
    titel: "Bouw in je eigen tempo",
    tekst: "Geen deadlines, geen druk. Je bouwt aan iets dat op de lange termijn waarde oplevert.",
  },
];

export default function HoeHetWerkt() {
  return (
    <section id="hoe-het-werkt" className="w-full" style={{ backgroundColor: COLORS.beige }}>
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <motion.div {...FADE_IN} className="text-center mb-14">
          <span className="font-body text-xs tracking-widest uppercase mb-4 block" style={{ color: COLORS.gold }}>
            Hoe het werkt
          </span>
          <h2
            className="font-display leading-tight"
            style={{ color: COLORS.forest, fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Rustig beginnen, gericht groeien
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {STAPPEN.map((stap, i) => (
            <motion.div
              key={stap.titel}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center md:text-left"
            >
              <span
                className="font-display inline-flex w-10 h-10 rounded-full items-center justify-center text-base mb-5"
                style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}
              >
                {i + 1}
              </span>
              <h3 className="font-display text-xl mb-3" style={{ color: COLORS.forest }}>
                {stap.titel}
              </h3>
              <p className="font-body text-sm leading-relaxed" style={{ color: COLORS.forest, opacity: 0.7 }}>
                {stap.tekst}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
