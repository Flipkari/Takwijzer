import React from "react";
import { COLORS } from "@/design/tokens";

/**
 * SECTIEKOP — gouden label + kop + intro, de vaste opening van
 * elke sectie (vooral op de homepage en overzichtspagina's).
 *
 * Gebruik:
 *   <SectieKop label="Zes routes" titel="Eén route is genoeg" intro="..." />
 *   Met als="h1" wordt de kop een H1 (voor paginatitels).
 */
export default function SectieKop({ label, titel, intro, als = "h2", centreer = false }) {
  const Kop = als;
  return (
    <div className={`max-w-xl mb-12 ${centreer ? "mx-auto text-center" : ""}`}>
      {label && (
        <span
          className="font-body text-xs tracking-widest uppercase mb-4 block"
          style={{ color: COLORS.gold }}
        >
          {label}
        </span>
      )}
      <Kop
        className="font-display leading-tight mb-4"
        style={{ color: COLORS.forest, fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
      >
        {titel}
      </Kop>
      {intro && (
        <p
          className="font-body text-base leading-relaxed"
          style={{ color: COLORS.forest, opacity: 0.7 }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
