import { COLORS } from "@/design/tokens";

/** Gedeelde navigatie — op elke pagina identiek. */
export default function Navigatie() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pt-8 lg:pt-5 flex items-center justify-between">
      <a href="/" className="font-display text-xl tracking-tight" style={{ color: COLORS.forest }}>
        Takwijzer
      </a>
      <nav className="hidden md:flex items-center gap-8 font-body text-sm" style={{ color: COLORS.forest }}>
        <a href="/#routes" className="opacity-80 hover:opacity-100 transition-opacity">Routes</a>
        <a href="/#hoe-het-werkt" className="opacity-80 hover:opacity-100 transition-opacity">Hoe het werkt</a>
        <a href="/#faq" className="opacity-80 hover:opacity-100 transition-opacity">Veelgestelde vragen</a>
      </nav>
    </div>
  );
}
