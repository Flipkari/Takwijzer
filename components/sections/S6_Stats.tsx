"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";
import ParallaxLayer from "@/components/ui/ParallaxLayer";
import { staggerContainer, fadeUpVariant } from "@/lib/animations";
import type { StatItem } from "@/types";

const STATS: StatItem[] = [
  { value: 8, label: "Takken" },
  { value: 100, suffix: "%", label: "Gratis" },
  { value: 0, label: "Guru's" },
  { value: 0, prefix: "€", label: "Startkosten" },
];

/** Eenvoudig blad-pad voor de parallaxlagen. */
function LeafShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="currentColor" aria-hidden>
      <path d="M30 4C14 14 8 30 8 56c0 0 16-2 26-16S38 4 30 4z" />
    </svg>
  );
}

export default function S6_Stats() {
  return (
    <section className="relative w-full overflow-hidden bg-forest py-28 md:py-36">
      {/* Drie parallax-bladlagen op verschillende snelheden */}
      <div className="pointer-events-none absolute inset-0 text-cream">
        <ParallaxLayer speed={0.2} className="absolute inset-0">
          <LeafShape className="absolute left-[8%] top-[12%] h-40 w-40 opacity-[0.08] -rotate-12" />
          <LeafShape className="absolute right-[12%] top-[20%] h-56 w-56 opacity-[0.06] rotate-45" />
        </ParallaxLayer>
        <ParallaxLayer speed={0.45} className="absolute inset-0">
          <LeafShape className="absolute left-[20%] bottom-[10%] h-32 w-32 opacity-[0.08] rotate-12" />
          <LeafShape className="absolute right-[24%] bottom-[18%] h-24 w-24 opacity-[0.08] -rotate-45" />
        </ParallaxLayer>
        <ParallaxLayer speed={0.7} className="absolute inset-0">
          <LeafShape className="absolute left-[46%] top-[8%] h-20 w-20 opacity-[0.08] rotate-90" />
        </ParallaxLayer>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <motion.div
          className="grid grid-cols-2 gap-y-14 md:grid-cols-4"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-12% 0px" }}
        >
          {STATS.map((s) => (
            <motion.div key={s.label} variants={fadeUpVariant} className="text-center">
              <p className="font-playfair text-6xl font-bold text-cream md:text-[80px] md:leading-none">
                <CountUp
                  end={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  duration={2}
                />
              </p>
              <p className="mt-3 font-inter text-sm uppercase tracking-[0.2em] text-cream/50">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
