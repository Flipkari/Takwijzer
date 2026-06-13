"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProsCons({
  pros,
  cons,
  accent = "#7A9E7E",
}: {
  pros: string[];
  cons: string[];
  accent?: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="rounded-3xl border border-sage/30 bg-sage/[0.08] p-8"
      >
        <h3 className="flex items-center gap-2 text-lg font-bold text-forest">
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-cream"
            style={{ backgroundColor: accent }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          Wat het je biedt
        </h3>
        <ul className="mt-5 flex flex-col gap-3">
          {pros.map((item) => (
            <li key={item} className="flex items-start gap-3 text-forest/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="rounded-3xl border border-forest/15 bg-cream-dark/40 p-8"
      >
        <h3 className="flex items-center gap-2 text-lg font-bold text-forest">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-forest/80 text-cream">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 9v4M12 17h.01M10.3 4.3 2.6 18a1.5 1.5 0 0 0 1.3 2.2h16.2a1.5 1.5 0 0 0 1.3-2.2L13.7 4.3a1.5 1.5 0 0 0-2.6 0Z" />
            </svg>
          </span>
          Waar je rekening mee houdt
        </h3>
        <ul className="mt-5 flex flex-col gap-3">
          {cons.map((item) => (
            <li key={item} className="flex items-start gap-3 text-forest/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest/40" />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
