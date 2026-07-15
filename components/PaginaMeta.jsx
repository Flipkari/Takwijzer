import React from "react";
import { COLORS, TINTS } from "@/design/tokens";

/**
 * PAGINAMETA — niveau, leestijd en laatst bijgewerkt in één rustige regel.
 * "Laatst bijgewerkt" bouwt vertrouwen bij lezers én bij Google.
 *
 * Gebruik:
 *   <PaginaMeta niveau="Beginner-vriendelijk" leesduur="7 min" bijgewerkt="juli 2026" />
 *
 * Tip voor het Next.js-project: bereken leesduur automatisch uit het
 * aantal woorden (woorden / 220 per minuut) — nooit handmatig bijhouden.
 */
export default function PaginaMeta({ niveau, leesduur, bijgewerkt }) {
  const Stip = () => (
    <span
      aria-hidden="true"
      className="w-1 h-1 rounded-full"
      style={{ backgroundColor: COLORS.sage }}
    />
  );
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
      {niveau && (
        <span
          className="font-body text-xs px-2.5 py-1 rounded-full"
          style={{ backgroundColor: TINTS.sage18, color: COLORS.forest }}
        >
          {niveau}
        </span>
      )}
      {leesduur && (
        <>
          <Stip />
          <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>
            {leesduur} leestijd
          </span>
        </>
      )}
      {bijgewerkt && (
        <>
          <Stip />
          <span className="font-body text-sm" style={{ color: COLORS.forest, opacity: 0.6 }}>
            Bijgewerkt: {bijgewerkt}
          </span>
        </>
      )}
    </div>
  );
}
