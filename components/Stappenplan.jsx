"use client";

import React from "react";
import { motion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";

/**
 * STAPPENPLAN — genummerd pad met verbindingslijn.
 * Voor elke volgorde van handelingen in een gids.
 *
 * Gebruik:
 *   <Stappenplan stappen={["Stap één...", "Stap twee..."]} />
 */
export default function Stappenplan({ stappen = [] }) {
  return (
    <ol className="mt-8 space-y-0">
      {stappen.map((stap, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          className="relative flex gap-5 pb-8 last:pb-0"
        >
          {i < stappen.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[17px] top-10 bottom-0 w-px"
              style={{ backgroundColor: TINTS.sage35 }}
            />
          )}
          <span
            className="font-display flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm"
            style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}
          >
            {i + 1}
          </span>
          <p
            className="font-body text-base leading-relaxed pt-1.5"
            style={{ color: COLORS.forest, opacity: 0.85 }}
          >
            {stap}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
