import { COLORS, TINTS } from "@/design/tokens";
import { ROUTES } from "@/lib/routes";

/** Gedeelde footer — leest de routes uit de centrale lijst. */
export default function Footer() {
  return (
    <footer className="w-full" style={{ backgroundColor: COLORS.cream }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <span className="font-display text-lg" style={{ color: COLORS.forest }}>Takwijzer</span>
          <p className="font-body text-sm mt-3 leading-relaxed" style={{ color: COLORS.forest, opacity: 0.7 }}>
            Nederlandstalige gidsen over online geld verdienen.
            Eerst richting, dan actie.
          </p>
        </div>
        <div>
          <h3 className="font-body text-sm font-medium mb-4" style={{ color: COLORS.forest }}>Routes</h3>
          <ul className="font-body text-sm space-y-2" style={{ color: COLORS.forest, opacity: 0.72 }}>
            {ROUTES.map((r) => (
              <li key={r.sleutel}>
                <a href={r.href} className="hover:opacity-100">{r.titel}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-body text-sm font-medium mb-4" style={{ color: COLORS.forest }}>Beginnen</h3>
          <ul className="font-body text-sm space-y-2" style={{ color: COLORS.forest, opacity: 0.72 }}>
            <li><a href="/#routekiezer" className="hover:opacity-100">Routekiezer</a></li>
            <li><a href="/#hoe-het-werkt" className="hover:opacity-100">Hoe het werkt</a></li>
            <li><a href="/#faq" className="hover:opacity-100">Veelgestelde vragen</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-body text-sm font-medium mb-4" style={{ color: COLORS.forest }}>Over</h3>
          <ul className="font-body text-sm space-y-2" style={{ color: COLORS.forest, opacity: 0.72 }}>
            <li><a href="/over-ons" className="hover:opacity-100">Over Takwijzer</a></li>
            <li><a href="/contact" className="hover:opacity-100">Contact</a></li>
            <li><a href="/privacy" className="hover:opacity-100">Privacybeleid</a></li>
            <li><a href="/disclaimer" className="hover:opacity-100">Disclaimer</a></li>
          </ul>
        </div>
      </div>
      <div
        className="max-w-6xl mx-auto px-6 md:px-10 py-6 border-t font-body text-xs"
        style={{ borderColor: TINTS.forest10, color: COLORS.forest, opacity: 0.68 }}
      >
        © {new Date().getFullYear()} Takwijzer.nl
      </div>
    </footer>
  );
}
