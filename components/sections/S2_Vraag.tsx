"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import LeafParticle, { type LeafParticleProps } from "@/components/ui/LeafParticle";

/** Twaalf bladeren met pseudo-willekeurige, maar stabiele eigenschappen. */
function makeLeaves(): LeafParticleProps[] {
  const seed = [5, 14, 23, 33, 42, 51, 60, 68, 77, 85, 92, 97];
  return seed.map((left, i) => ({
    left,
    size: 14 + ((i * 7) % 18),
    opacity: 0.15 + ((i * 5) % 20) / 100,
    duration: 6 + ((i * 3) % 8),
    delay: (i * 1.1) % 7,
    drift: (i % 2 === 0 ? 1 : -1) * (30 + ((i * 13) % 70)),
    color: i % 3 === 0 ? "#C8913A" : "#7A9E7E",
  }));
}

export default function S2_Vraag() {
  const reduce = useReducedMotion();
  const leaves = useMemo(() => makeLeaves(), []);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-forest">
      {/* Zwevende bladeren */}
      <div className="absolute inset-0">
        {leaves.map((leaf, i) => (
          <LeafParticle key={i} {...leaf} />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <AnimatedText
          as="h2"
          text="Welke tak past bij jou?"
          stagger={0.06}
          className="max-w-4xl font-playfair text-[12vw] font-bold leading-[1.05] text-cream md:text-[6.5rem]"
        />

        {/* Gouden lijn die vanuit het midden groeit */}
        <motion.span
          className="mt-10 block h-px w-40 origin-center bg-gold"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Subtekst die verschijnt nadat de woorden compleet zijn */}
        <motion.p
          className="mt-10 max-w-xl font-inter text-lg text-cream/60"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: reduce ? 0 : 0.7 }}
        >
          Acht eerlijke routes naar online inkomen. Elke tak groeit anders —
          de jouwe ook. Ontdek welke bij je past.
        </motion.p>
      </div>
    </section>
  );
}
