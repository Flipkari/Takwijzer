import { COLORS } from "@/design/tokens";
import { HERO } from "@/lib/homeContent";

/** Dak-ornament (definitief goedgekeurd concept 4): abstracte gouden split-lijn. */
function DakLijn() {
  return (
    <div style={{ paddingBottom: "10px" }}>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 24"
        preserveAspectRatio="xMidYMid meet"
        className="mx-auto block w-full max-w-[200px]"
        style={{ height: "15px" }}
      >
        <defs>
          <linearGradient id="dakGoudFade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D4A33A" stopOpacity="0" />
            <stop offset="50%" stopColor="#D4A33A" stopOpacity="1" />
            <stop offset="100%" stopColor="#D4A33A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M1 22 L160 5 L319 22"
          fill="none"
          stroke="url(#dakGoudFade)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1 18 L160 1 L319 18"
          fill="none"
          stroke="url(#dakGoudFade)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function HeroMobiel() {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
      <div
        className="relative z-10 max-w-3xl mx-auto px-6 pt-8 text-center"
        style={{ "--mobile-text-group-gap": "clamp(48px, 6.5vh, 68px)" }}
      >
        <DakLijn />

        <h1
          className="font-display leading-[1.15] mt-[32px]"
          style={{ color: COLORS.forest, fontSize: "clamp(1.85rem, 8vw, 2.4rem)" }}
        >
          <span className="block">{HERO.h1Regel1}</span>{" "}
          <span className="block">{HERO.h1Regel2}</span>{" "}
          <span className="block" style={{ marginTop: "var(--mobile-text-group-gap)" }}>{HERO.h1Regel3}</span>{" "}
          <span className="block">{HERO.h1Regel4}</span>
        </h1>

        <p
          className="font-body text-base leading-relaxed max-w-xl mx-auto"
          style={{ color: COLORS.forest, opacity: 0.75, marginTop: "var(--mobile-text-group-gap)" }}
        >
          {HERO.sub.split("stap voor stap")[0]}
          <span
            style={{
              textDecorationLine: "underline",
              textDecorationColor: COLORS.gold,
              textDecorationThickness: "1px",
              textUnderlineOffset: "3px",
            }}
          >
            stap voor stap
          </span>
          {HERO.sub.split("stap voor stap")[1]}
        </p>
      </div>

      {/* Landschap-achtergrond: getrokken hoger de hero in zodat lucht/zon al achter de intro
          zichtbaar worden. Hoogte compenseert de negatieve marge zodat de groene overgang
          onderin exact op zijn plek blijft. */}
      <div
        aria-hidden="true"
        className="relative w-full"
        style={{
          "--hero-img-pull": "clamp(65px, 22vw, 95px)",
          marginTop: "calc(-1 * var(--hero-img-pull))",
          height: "calc(254px + var(--hero-img-pull))",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/images/takwijzer-hero-mobile.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center 42%",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: "clamp(90px, 30vw, 140px)",
            background: `linear-gradient(to bottom, ${COLORS.cream} 0%, rgba(245,242,235,0) 100%)`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: "56px",
            background: `linear-gradient(to bottom, rgba(26,46,26,0) 0%, ${COLORS.forest} 100%)`,
          }}
        />
      </div>
    </section>
  );
}
