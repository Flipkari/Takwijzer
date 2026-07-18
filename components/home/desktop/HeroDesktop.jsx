import Image from "next/image";
import { COLORS } from "@/design/tokens";
import { HERO, HERO_DESKTOP } from "@/lib/homeContent";
import { USP_ICONEN } from "@/components/home/MiniIconen";

export default function HeroDesktop() {
  return (
    <section
      className="tw-desktop-hero-section relative w-full"
      style={{ backgroundColor: COLORS.cream }}
    >
      <div className="tw-desktop-hero relative w-full">
        <div
          className="tw-hero-image-stage absolute inset-x-0 overflow-hidden"
        >
          <Image
            src="/images/takwijzer-hero-ultrawide.png"
            alt="Houten wegwijzer met de richtingen Vrijheid, Inkomen, Groei en Impact langs een weg bij zonsopkomst"
            fill
            priority
            quality={95}
            sizes="(min-width: 1366px) 160vw, (min-width: 1024px) 170vw, 100vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "right center",
              opacity: 1,
              filter: "none",
              transform: "none",
              backdropFilter: "none",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background: `linear-gradient(
                90deg,
                rgba(255, 253, 248, 0.99) 0%,
                rgba(255, 252, 246, 0.96) 22%,
                rgba(255, 250, 242, 0.74) 36%,
                rgba(255, 248, 238, 0.36) 48%,
                rgba(255, 248, 238, 0.08) 58%,
                rgba(255, 248, 238, 0) 66%
              )`,
            }}
          />
        </div>

        <div
          className="tw-desktop-shell relative z-10 flex h-full items-center"
          style={{ height: "100%" }}
        >
          <div className="tw-hero-copy pb-3 pt-2 text-left">
            <h1
              className="tw-hero-title font-display tracking-[-0.025em]"
              style={{
                color: COLORS.forest,
                lineHeight: 0.98,
              }}
            >
              <span className="block">{HERO.h1Voor}</span>
              <span
                className="my-1.5 inline-block rounded-[16px] px-3.5 pb-1.5 pt-0.5 italic"
                style={{
                  background: "linear-gradient(90deg, #F7DDA7 0%, #F4D394 100%)",
                  whiteSpace: "nowrap",
                }}
              >
                {HERO.h1Accent}
              </span>
              <span className="block">{HERO.h1Na}</span>
            </h1>

            <p
              className="mt-3 max-w-[590px] font-body"
              style={{ color: COLORS.forest, fontSize: "clamp(14px, 1.65vh, 16px)", lineHeight: 1.35 }}
            >
              Er zijn veel wegen, maar jij hebt er maar één nodig.<br />
              Ontdek welke richting bij jou past en begin stap voor stap.
            </p>

            <div className="mt-3.5">
              <a
                href={HERO.ctaHref}
                className="inline-flex items-center gap-4 rounded-full px-7 py-3 font-body text-base font-medium transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: COLORS.forest, color: COLORS.cream }}
              >
                {HERO.ctaLabel}
                <span aria-hidden="true" className="text-xl leading-none">→</span>
              </a>
            </div>

            <div className="tw-hero-usps mt-3 flex items-center gap-2.5" style={{ flexWrap: "nowrap" }}>
              {HERO_DESKTOP.usps.map((tekst, i) => {
                const Icoon = USP_ICONEN[i];
                return (
                  <span
                    key={tekst}
                    className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-body text-sm"
                    style={{
                      color: COLORS.forest,
                      borderColor: "rgba(200,145,58,0.38)",
                      backgroundColor: "rgba(245,242,235,0.82)",
                      fontSize: "clamp(11px, 1.45vh, 14px)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Icoon /> {tekst}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
