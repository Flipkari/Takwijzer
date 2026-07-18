"use client";

import React from "react";
import { motion } from "framer-motion";
import { COLORS, TINTS, SHAPE, FADE_IN } from "@/design/tokens";

/**
 * CALLOUT — één component, zes smaken.
 * Vervangt: Mijn ervaring, Tip, Waarschuwing, Veelgemaakte fout,
 * Kort samengevat en Belangrijk om te onthouden.
 *
 * Gebruik:
 *   <Callout soort="ervaring">...alinea's...</Callout>
 *   <Callout soort="tip" titel="Eigen titel">...</Callout>
 */
const SOORTEN = {
  ervaring:     { label: "💡 Mijn ervaring",             bg: TINTS.sage12,  labelKleur: COLORS.gold },
  tip:          { label: "Tip",                           bg: TINTS.gold10,  labelKleur: COLORS.gold },
  waarschuwing: { label: "Let op",                        bg: TINTS.terra10, labelKleur: COLORS.terra },
  fout:         { label: "Veelgemaakte fout",             bg: TINTS.terra10, labelKleur: COLORS.terra },
  samenvatting: { label: "Kort samengevat",               bg: COLORS.beige,  labelKleur: COLORS.gold },
  belangrijk:   { label: "Belangrijk om te onthouden",    bg: TINTS.gold10,  labelKleur: COLORS.gold },
};

export default function Callout({ soort = "tip", titel, children }) {
  const stijl = SOORTEN[soort] || SOORTEN.tip;
  return (
    <motion.aside
      {...FADE_IN}
      className={`mt-10 p-7 md:p-9 ${SHAPE.radius}`}
      style={{ backgroundColor: stijl.bg }}
    >
      <p
        className="font-body text-xs tracking-widest uppercase mb-5"
        style={{ color: stijl.labelKleur }}
      >
        {titel || stijl.label}
      </p>
      <div
        className="font-body text-base leading-relaxed space-y-5"
        style={{ color: COLORS.forest }}
      >
        {children}
      </div>
    </motion.aside>
  );
}
