/**
 * ROUTE-ICONEN — eigen getekende lijn-iconen, één familie.
 * Regels: lijndikte 1.6, ronde uiteinden, geen vulling,
 * geen externe iconensets. Kleur volgt de tekstkleur (currentColor).
 */

const basis = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Ecommerce(props) {
  return (
    <svg viewBox="0 0 48 48" {...basis} {...props}>
      <path d="M15 19h18l-1.8 17.2a3.2 3.2 0 0 1-3.2 2.8H20a3.2 3.2 0 0 1-3.2-2.8L15 19Z" />
      <path d="M19 19v-3.5a5 5 0 0 1 10 0V19" />
    </svg>
  );
}

function Affiliate(props) {
  return (
    <svg viewBox="0 0 48 48" {...basis} {...props}>
      <path d="M28 13 15 20h-3a3.5 3.5 0 0 0-3.5 3.5v1A3.5 3.5 0 0 0 12 28h3l13 7V13Z" />
      <path d="M33 20.5c2.2 1.6 2.2 5.4 0 7" />
      <path d="M16 28v5.5a2.5 2.5 0 0 0 2.5 2.5H20" />
    </svg>
  );
}

function BloggenSeo(props) {
  return (
    <svg viewBox="0 0 48 48" {...basis} {...props}>
      <rect x="13" y="14" width="22" height="16" rx="2" />
      <path d="M9 35h30" />
      <path d="M18 20h12M18 24h7" />
    </svg>
  );
}

function Freelancen(props) {
  return (
    <svg viewBox="0 0 48 48" {...basis} {...props}>
      <circle cx="24" cy="17" r="5.5" />
      <path d="M13 37c1.5-7 6-10.5 11-10.5S33.5 30 35 37" />
    </svg>
  );
}

function Digitaal(props) {
  return (
    <svg viewBox="0 0 48 48" {...basis} {...props}>
      <rect x="11" y="15" width="26" height="20" rx="3" />
      <path d="M11 18.5 24 28l13-9.5" />
    </svg>
  );
}

function AppsAi(props) {
  return (
    <svg viewBox="0 0 48 48" {...basis} {...props}>
      <path d="M24 11c-4.5 0-7.5 2.6-7.7 5.6-2.8 1-3.9 5.2-1.4 7.4-1.2 3.6 1.6 6.9 5.3 6.7.8 2.1 3 3.3 3.8 3.3s3-1.2 3.8-3.3c3.7.2 6.5-3.1 5.3-6.7 2.5-2.2 1.4-6.4-1.4-7.4-.2-3-3.2-5.6-7.7-5.6Z" />
      <path d="M24 13v20" />
      <path d="M19 21c1.6.4 3 .2 5-1M29 27c-1.6-.4-3-.2-5 1" />
    </svg>
  );
}

const ICONEN = {
  ecommerce: Ecommerce,
  affiliate: Affiliate,
  blogseo: BloggenSeo,
  freelance: Freelancen,
  digitaal: Digitaal,
  apps: AppsAi,
};

export function RouteIcoon({ sleutel, className, style, dikte }) {
  const Icoon = ICONEN[sleutel];
  if (!Icoon) return null;
  // dikte: optionele lijndikte-verfijning (bijv. 1.45 voor grote weergave)
  return <Icoon className={className} style={style} strokeWidth={dikte} aria-hidden="true" />;
}
