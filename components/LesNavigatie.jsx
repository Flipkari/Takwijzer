import React from "react";
import { COLORS, TINTS, SHAPE } from "@/design/tokens";

/**
 * LESNAVIGATIE — "vorige les / volgende les" onderaan elke gids.
 * Dít maakt van een blog een leerplatform: een les heeft een vervolg.
 *
 * Gebruik:
 *   <LesNavigatie
 *     vorige={{ titel: "Alle routes", href: "/#routes" }}
 *     volgende={{ titel: "...", href: "..." }}   // weglaten = "volgt binnenkort"
 *   />
 */
export default function LesNavigatie({ vorige, volgende }) {
  return (
    <nav
      aria-label="Lesnavigatie"
      className="mt-16 grid sm:grid-cols-2 gap-4"
    >
      {vorige ? (
        <a
          href={vorige.href}
          className={`block p-6 border ${SHAPE.radius} transition-shadow hover:shadow-sm`}
          style={{ borderColor: TINTS.forest15 }}
        >
          <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.sage }}>
            ← Vorige
          </span>
          <span className="font-display text-lg" style={{ color: COLORS.forest }}>
            {vorige.titel}
          </span>
        </a>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}

      {volgende ? (
        <a
          href={volgende.href}
          className={`block p-6 border ${SHAPE.radius} transition-shadow hover:shadow-sm sm:text-right`}
          style={{ borderColor: TINTS.forest15 }}
        >
          <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.gold }}>
            Volgende route
          </span>
          <span className="font-display text-lg" style={{ color: COLORS.forest }}>
            {volgende.titel}
          </span>
        </a>
      ) : (
        <div
          className={`p-6 ${SHAPE.radius} sm:text-right`}
          style={{ backgroundColor: TINTS.forest08 }}
        >
          <span className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: COLORS.sage }}>
            Volgende route
          </span>
          <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>
            Volgende route volgt binnenkort
          </span>
        </div>
      )}
    </nav>
  );
}
