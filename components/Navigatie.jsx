import { COLORS } from "@/design/tokens";

/** Gedeelde navigatie, met een ruimere desktopvariant voor de homepage. */
export default function Navigatie({ desktopHome = false }) {
  return (
    <div
      className={`relative mx-auto flex items-center justify-between px-6 pt-8 md:px-10 lg:pt-4 ${
        desktopHome ? "tw-desktop-header" : "max-w-6xl"
      }`}
      style={{ isolation: "isolate" }}
    >
      <a
        href="/"
        aria-label="Takwijzer home"
        className={`font-display flex items-center tracking-tight ${desktopHome ? "tw-desktop-logo lg:text-[1.9rem]" : "text-xl"}`}
        style={{ color: COLORS.forest }}
      >
        {desktopHome && (
          <svg aria-hidden="true" viewBox="0 0 48 58" className="mr-2.5 hidden h-10 w-9 shrink-0 lg:block" fill="none">
            <path d="M39 5C37 22 30 35 12 40 13 24 21 11 39 5Z" stroke={COLORS.forest} strokeWidth="4" strokeLinejoin="round" />
            <path d="M8 53C15 37 24 26 39 5" stroke={COLORS.gold} strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        <span>Takwijzer</span>
      </a>

      <nav
        aria-label="Hoofdnavigatie"
        className={`hidden items-center font-body md:flex ${desktopHome ? "tw-desktop-nav lg:ml-auto lg:gap-10 lg:text-sm" : "gap-8 text-sm"}`}
        style={{ color: COLORS.forest }}
      >
        <a href="/#routes" className="opacity-80 transition-opacity hover:opacity-100">Routes</a>
        <a href="/#hoe-het-werkt" className="opacity-80 transition-opacity hover:opacity-100">Hoe het werkt</a>
        <a href="/#faq" className="opacity-80 transition-opacity hover:opacity-100">Veelgestelde vragen</a>
      </nav>

      {desktopHome && (
        <a
          href="#routekiezer"
          className="tw-desktop-header-cta ml-8 hidden items-center gap-3.5 rounded-full px-6 py-3 font-body text-sm font-medium transition-transform hover:scale-[1.02] lg:inline-flex"
          style={{ backgroundColor: COLORS.forest, color: COLORS.cream }}
        >
          Ontdek jouw route
          <span aria-hidden="true" className="text-xl leading-none">→</span>
        </a>
      )}
    </div>
  );
}
