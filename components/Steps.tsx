"use client";

import { motion } from "framer-motion";
import type { Step } from "@/data/fields";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Genummerd stappenplan met een meelopende verticale lijn. */
export function Steps({
  steps,
  accent = "#C8913A",
}: {
  steps: Step[];
  accent?: string;
}) {
  return (
    <ol className="relative flex flex-col gap-8">
      {/* Verbindende lijn achter de nummers */}
      <span
        aria-hidden
        className="absolute left-[23px] top-3 bottom-3 w-px bg-forest/10"
      />
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
          className="relative flex items-start gap-5"
        >
          <span
            className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream text-lg font-bold ring-1 ring-inset"
            style={{ color: accent, boxShadow: `inset 0 0 0 1px ${accent}40` }}
          >
            {i + 1}
          </span>
          <div className="pt-1">
            <h3 className="text-lg font-bold text-forest">{step.title}</h3>
            <p className="mt-1.5 leading-relaxed text-forest/70">{step.body}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
