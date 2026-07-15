"use client";

import React from "react";
import { motion } from "framer-motion";
import { COLORS, TINTS, SHAPE } from "@/design/tokens";

/**
 * CHECKLIST — vinkjes-kaartjes voor "waar let je op"-lijsten.
 *
 * Gebruik:
 *   <Checklist items={["Vraag één?", "Vraag twee?"]} />
 */
export default function Checklist({ items = [] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: i * 0.07 }}
          className={`flex gap-4 items-start p-4 ${SHAPE.radiusSmall}`}
          style={{ backgroundColor: COLORS.beige }}
        >
          <span
            aria-hidden="true"
            className="flex-shrink-0 w-5 h-5 rounded-full mt-0.5 flex items-center justify-center text-xs"
            style={{ backgroundColor: TINTS.gold20, color: COLORS.gold }}
          >
            ✓
          </span>
          <span
            className="font-body text-base leading-relaxed"
            style={{ color: COLORS.forest, opacity: 0.85 }}
          >
            {item}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
