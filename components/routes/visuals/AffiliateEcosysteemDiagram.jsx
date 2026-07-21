import { COLORS, TINTS } from "@/design/tokens";

const STAPPEN = [
  {
    titel: "Bezoeker",
    tekst: "Vindt nuttige content.",
    icoon: "bezoeker",
  },
  {
    titel: "Content",
    tekst: "Bevat een relevante aanbeveling.",
    icoon: "content",
  },
  {
    titel: "Affiliate link",
    tekst: "De bezoeker klikt door via een unieke link.",
    icoon: "link",
  },
  {
    titel: "Tracking of cookie",
    tekst: "De verwijzing wordt technisch geregistreerd.",
    icoon: "tracking",
  },
  {
    titel: "Verkoper",
    tekst: "De bezoeker bekijkt of koopt het product bij de aanbieder.",
    icoon: "verkoper",
  },
  {
    titel: "Commissie",
    tekst: "Alleen bij een geldige verkoop en volgens de voorwaarden kan commissie ontstaan.",
    icoon: "commissie",
  },
];

const ICOON_PADEN = {
  bezoeker: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5.5 19c.8-4.2 3.2-6.2 6.5-6.2s5.7 2 6.5 6.2" />
    </>
  ),
  content: (
    <>
      <path d="M6 3.5h9l3 3V20.5H6z" />
      <path d="M15 3.5v3h3M9 11h6M9 15h5" />
    </>
  ),
  link: (
    <>
      <path d="m9.5 14.5-1.2 1.2a3.2 3.2 0 0 1-4.5-4.5l3.4-3.4a3.2 3.2 0 0 1 4.5 0" />
      <path d="m14.5 9.5 1.2-1.2a3.2 3.2 0 0 1 4.5 4.5l-3.4 3.4a3.2 3.2 0 0 1-4.5 0M8.5 15.5l7-7" />
    </>
  ),
  tracking: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3" />
    </>
  ),
  verkoper: (
    <>
      <path d="M4 9h16l-1.2-4H5.2zM5.5 9v10h13V9" />
      <path d="M9 19v-5h6v5M4 9c.3 2 3.7 2 4 0 .3 2 3.7 2 4 0 .3 2 3.7 2 4 0 .3 2 3.7 2 4 0" />
    </>
  ),
  commissie: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.2 12.1 2.4 2.4 5.2-5.2" />
    </>
  ),
};

function StapIcoon({ type }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICOON_PADEN[type]}
    </svg>
  );
}

const DESKTOP_POSITIE = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-1 lg:row-start-2",
];

export default function AffiliateEcosysteemDiagram() {
  return (
    <figure
      aria-labelledby="affiliate-ecosysteem-titel"
      aria-describedby="affiliate-ecosysteem-bijschrift"
      className="relative mt-10 overflow-hidden rounded-[1.75rem] border px-5 py-7 sm:px-7 sm:py-8 md:px-8"
      style={{
        borderColor: TINTS.gold20,
        background: `linear-gradient(145deg, ${COLORS.beige} 0%, ${COLORS.cream} 62%, ${TINTS.sage12} 100%)`,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.72)",
      }}
    >
      <div className="relative z-10 max-w-xl">
        <p
          className="font-body text-[0.68rem] font-semibold uppercase tracking-[0.22em]"
          style={{ color: COLORS.forest, opacity: 0.66 }}
        >
          De volledige route
        </p>
        <h3
          id="affiliate-ecosysteem-titel"
          className="font-display mt-2 text-[1.35rem] leading-tight sm:text-2xl"
          style={{ color: COLORS.forest }}
        >
          Van nuttige content naar mogelijke commissie
        </h3>
      </div>

      <div className="relative mt-7">
        <span
          aria-hidden="true"
          className="absolute bottom-9 left-[1.38rem] top-9 w-px lg:hidden"
          style={{ backgroundColor: TINTS.gold20 }}
        />

        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-2 hidden h-[calc(100%-1rem)] w-full lg:block"
        >
          <path
            d="M16.5 25 C29 19 38 30 50 25 S71 20 83.5 25 C94 29 95 42 91 51 C87 60 92 72 83.5 76 C71 82 62 70 50 76 S29 82 16.5 76"
            fill="none"
            stroke="rgba(200,145,58,0.38)"
            strokeWidth="0.7"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="relative z-10 grid gap-4 lg:grid-cols-3 lg:grid-rows-2 lg:gap-x-4 lg:gap-y-6">
          {STAPPEN.map((stap, index) => (
            <li
              key={stap.titel}
              className={`relative flex min-w-0 gap-4 rounded-2xl border p-4 lg:block lg:min-h-[10.25rem] ${DESKTOP_POSITIE[index]}`}
              style={{
                borderColor: TINTS.forest10,
                backgroundColor: "rgba(250,247,239,0.94)",
                boxShadow: "0 7px 20px rgba(26,46,26,0.055)",
              }}
            >
              <div className="flex shrink-0 items-start gap-2 lg:items-center">
                <span
                  aria-hidden="true"
                  className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm"
                  style={{
                    color: COLORS.forest,
                    backgroundColor: TINTS.gold15,
                    border: `1px solid ${TINTS.gold20}`,
                  }}
                >
                  {index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-9 w-9 items-center justify-center rounded-full lg:flex"
                  style={{ color: COLORS.sage, backgroundColor: TINTS.sage12 }}
                >
                  <StapIcoon type={stap.icoon} />
                </span>
              </div>

              <div className="min-w-0 pt-0.5 lg:mt-3 lg:pt-0">
                <div className="flex items-center gap-2 lg:block">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full lg:hidden"
                    style={{ color: COLORS.sage, backgroundColor: TINTS.sage12 }}
                  >
                    <StapIcoon type={stap.icoon} />
                  </span>
                  <h4 className="font-display text-[1.05rem] leading-tight" style={{ color: COLORS.forest }}>
                    {stap.titel}
                  </h4>
                </div>
                <p className="font-body mt-2 text-sm leading-relaxed" style={{ color: COLORS.forest, opacity: 0.78 }}>
                  {stap.tekst}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <figcaption
        id="affiliate-ecosysteem-bijschrift"
        className="font-body relative z-10 mt-6 border-t pt-5 text-sm leading-relaxed"
        style={{ color: COLORS.forest, borderColor: TINTS.forest10, opacity: 0.78 }}
      >
        Een affiliate link verbindt jouw content met de aanbieder. Alleen wanneer de
        verwijzing correct wordt geregistreerd en aan de voorwaarden voldoet, kan er
        commissie ontstaan.
      </figcaption>

      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 70 48"
        className="pointer-events-none absolute -bottom-2 -right-2 h-20 w-28 opacity-[0.16]"
        fill="none"
        stroke={COLORS.gold}
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <path d="M7 43C20 36 31 24 42 7" />
        <path d="M23 32c-8-1-12-5-13-11 7-1 12 3 13 11ZM35 19c-1-7 2-12 8-15 3 7 0 12-8 15ZM30 25c7-1 12 2 15 8-7 3-12 0-15-8Z" />
      </svg>
    </figure>
  );
}
