import type { FieldIcon } from "@/data/fields";
import { cn } from "@/lib/utils";

const FOREST = "#1A2E1A";
const CREAM = "#F5F2EB";
const SAGE = "#7A9E7E";
const SAGE_DARK = "#5E8062";

/**
 * Eén unieke scene-illustratie per vakgebied, in de merkkleuren.
 * `c` is de accentkleur van het vakgebied. Drijvende accenten krijgen
 * float-animaties (uit via prefers-reduced-motion).
 */
const scenes: Record<FieldIcon, (c: string) => React.ReactNode> = {
  // E-commerce — winkelpui met tas
  cart: (c) => (
    <>
      <rect x="58" y="64" width="104" height="62" rx="8" fill={CREAM} stroke={FOREST} strokeOpacity="0.12" />
      <path d="M52 64h116l-8-22H60z" fill={c} />
      <path d="M52 64h116l-8-22H60z" fill={FOREST} fillOpacity="0.12" />
      <path d="M60 42h100M76 42l-3 22M100 42v22M124 42l3 22" stroke={CREAM} strokeOpacity="0.7" strokeWidth="2" />
      <rect x="92" y="84" width="36" height="42" rx="6" fill={c} fillOpacity="0.18" stroke={c} strokeWidth="2" />
      <path d="M102 92v-4a8 8 0 0 1 16 0v4" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
      <circle className="animate-float" cx="150" cy="40" r="7" fill={c} />
      <circle className="animate-float-slow" cx="70" cy="34" r="4" fill={SAGE} />
    </>
  ),
  // Affiliate — twee verbonden knooppunten + commissie
  link: (c) => (
    <>
      <circle cx="74" cy="86" r="22" fill={SAGE} fillOpacity="0.2" stroke={SAGE_DARK} strokeWidth="2" />
      <circle cx="148" cy="74" r="26" fill={c} fillOpacity="0.18" stroke={c} strokeWidth="2" />
      <path d="M92 80c12-14 24-12 38-8" stroke={FOREST} strokeWidth="3" strokeDasharray="3 6" strokeLinecap="round" fill="none" />
      <path d="M66 86a8 8 0 0 0 12 6l6-5M82 86a8 8 0 0 0-12-6l-6 5" stroke={SAGE_DARK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <text x="148" y="80" textAnchor="middle" fontSize="22" fontWeight="700" fill={c}>%</text>
      <circle className="animate-float" cx="120" cy="40" r="6" fill={c} />
      <circle className="animate-float-slow" cx="58" cy="48" r="4" fill={SAGE} />
    </>
  ),
  // Freelance — open laptop met cursor en sterren
  laptop: (c) => (
    <>
      <rect x="60" y="50" width="100" height="64" rx="6" fill={FOREST} />
      <rect x="66" y="56" width="88" height="52" rx="3" fill={CREAM} />
      <path d="M46 122l10-10h108l10 10z" fill={c} fillOpacity="0.25" stroke={c} strokeWidth="2" strokeLinejoin="round" />
      <path d="M78 70h40M78 80h52M78 90h30" stroke={SAGE_DARK} strokeWidth="3" strokeLinecap="round" />
      <path d="M132 86l16 6-6 3-3 6z" fill={FOREST} />
      <path d="M120 44l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" className="animate-float" fill={c} />
      <circle className="animate-float-slow" cx="62" cy="40" r="4" fill={SAGE} />
    </>
  ),
  // Apps — telefoon met zwevende UI-kaartjes
  smartphone: (c) => (
    <>
      <rect x="86" y="40" width="48" height="86" rx="11" fill={FOREST} />
      <rect x="91" y="48" width="38" height="70" rx="5" fill={CREAM} />
      <rect x="103" y="121" width="14" height="2.5" rx="1.25" fill={CREAM} />
      <rect x="97" y="56" width="26" height="14" rx="3" fill={c} fillOpacity="0.3" />
      <path d="M99 79h22M99 87h16M99 95h22M99 103h12" stroke={SAGE_DARK} strokeWidth="2.5" strokeLinecap="round" />
      <rect className="animate-float" x="138" y="56" width="30" height="22" rx="5" fill={c} />
      <path d="M146 67l4 4 8-8" stroke={CREAM} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="animate-float-slow" cx="64" cy="92" r="11" fill={SAGE} fillOpacity="0.35" />
      <path d="M59 92h10M64 87v10" stroke={SAGE_DARK} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  // Content — afspeelscherm met reacties
  video: (c) => (
    <>
      <rect x="56" y="50" width="108" height="68" rx="9" fill={FOREST} />
      <rect x="62" y="56" width="96" height="56" rx="5" fill={c} fillOpacity="0.22" />
      <path d="M100 70l24 14-24 14z" fill={CREAM} />
      <rect className="animate-float" x="130" y="38" width="34" height="22" rx="11" fill={c} />
      <path d="M140 49h14" stroke={CREAM} strokeWidth="3" strokeLinecap="round" />
      <path className="animate-float-slow" d="M58 116c-6 0-9-4-9-9 0-6 5-9 10-9s10 3 10 9c0 3-1 5-3 7l1 6z" fill={SAGE} fillOpacity="0.4" />
      <circle cx="150" cy="98" r="5" fill={SAGE} />
    </>
  ),
  // E-mail — envelop met papieren vliegtuig
  mail: (c) => (
    <>
      <rect x="58" y="62" width="104" height="64" rx="8" fill={CREAM} stroke={FOREST} strokeOpacity="0.12" />
      <path d="M58 70l52 34 52-34" fill="none" stroke={c} strokeWidth="3" strokeLinejoin="round" />
      <rect x="58" y="62" width="104" height="64" rx="8" fill="none" stroke={c} strokeWidth="2" />
      <path className="animate-float" d="M120 36l34 12-16 10-2 14-9-13-16 2z" fill={c} />
      <path d="M138 48l-16 12" stroke={CREAM} strokeWidth="2" />
      <path d="M82 44c0 4-6 4-6 8" stroke={SAGE_DARK} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 5" fill="none" />
      <circle className="animate-float-slow" cx="64" cy="40" r="4" fill={SAGE} />
    </>
  ),
  // Digitale producten — pakket met downloadpijl en lagen
  package: (c) => (
    <>
      <path d="M110 48l44 22v40l-44 22-44-22V70z" fill={c} fillOpacity="0.16" stroke={c} strokeWidth="2" strokeLinejoin="round" />
      <path d="M66 70l44 22 44-22M110 92v40" stroke={c} strokeWidth="2" strokeLinejoin="round" fill="none" />
      <path d="M88 59l44 22" stroke={c} strokeWidth="2" strokeOpacity="0.6" />
      <path className="animate-float" d="M110 64v18M103 76l7 7 7-7" stroke={CREAM} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect className="animate-float-slow" x="136" y="40" width="26" height="18" rx="4" fill={SAGE} fillOpacity="0.5" />
      <circle cx="64" cy="50" r="5" fill={c} />
    </>
  ),
  // AI — chip met sparkles en knooppunten
  spark: (c) => (
    <>
      <rect x="80" y="58" width="60" height="60" rx="12" fill={FOREST} />
      <rect x="90" y="68" width="40" height="40" rx="7" fill={c} fillOpacity="0.3" stroke={c} strokeWidth="2" />
      <path d="M110 78a8 8 0 0 0 8 8 8 8 0 0 0-8 8 8 8 0 0 0-8-8 8 8 0 0 0 8-8z" fill={CREAM} />
      <path d="M80 76H66M80 100H66M140 76h14M140 100h14M96 58V46M124 58V46M96 118v12M124 118v12" stroke={SAGE_DARK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="66" cy="76" r="3.5" fill={SAGE} />
      <circle cx="154" cy="100" r="3.5" fill={c} />
      <path className="animate-float" d="M150 48l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill={c} />
      <path className="animate-float-slow" d="M64 120l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill={SAGE} />
    </>
  ),
  // Websites — browservenster met globe
  globe: (c) => (
    <>
      <rect x="54" y="50" width="112" height="76" rx="9" fill={CREAM} stroke={FOREST} strokeOpacity="0.12" />
      <path d="M54 64h112" stroke={FOREST} strokeOpacity="0.12" strokeWidth="2" />
      <circle cx="63" cy="57" r="2.5" fill={c} />
      <circle cx="72" cy="57" r="2.5" fill={SAGE} />
      <circle cx="81" cy="57" r="2.5" fill={FOREST} fillOpacity="0.3" />
      <circle cx="110" cy="94" r="22" fill={c} fillOpacity="0.16" stroke={c} strokeWidth="2" />
      <path d="M88 94h44M110 72c8 7 8 37 0 44M110 72c-8 7-8 37 0 44" stroke={c} strokeWidth="2" fill="none" />
      <circle className="animate-float" cx="150" cy="44" r="6" fill={c} />
      <circle className="animate-float-slow" cx="60" cy="40" r="4" fill={SAGE} />
    </>
  ),
  // SEO — vergrootglas boven groeiende staafjes
  search: (c) => (
    <>
      <rect x="64" y="96" width="14" height="26" rx="3" fill={SAGE} fillOpacity="0.5" />
      <rect x="84" y="82" width="14" height="40" rx="3" fill={SAGE_DARK} fillOpacity="0.6" />
      <rect x="104" y="66" width="14" height="56" rx="3" fill={c} fillOpacity="0.85" />
      <path d="M70 78l16-12 14 8 22-22" stroke={FOREST} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M118 46h12v12" stroke={FOREST} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="138" cy="92" r="20" fill={CREAM} stroke={c} strokeWidth="4" />
      <path d="M153 107l12 12" stroke={c} strokeWidth="5" strokeLinecap="round" />
      <circle className="animate-float" cx="60" cy="56" r="6" fill={c} />
      <circle className="animate-float-slow" cx="162" cy="58" r="4" fill={SAGE} />
    </>
  ),
};

export function FieldArt({
  icon,
  color,
  className,
}: {
  icon: FieldIcon;
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 160"
      fill="none"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
    >
      {/* Zachte backdrop-gloed */}
      <ellipse cx="110" cy="86" rx="96" ry="62" fill={color} fillOpacity="0.06" />
      <circle cx="110" cy="84" r="58" fill={color} fillOpacity="0.05" />
      {scenes[icon](color)}
    </svg>
  );
}
