import { COLORS, TINTS } from "@/design/tokens";

/**
 * GERELATEERDE GIDSEN — toont artikelen met dezelfde hoofdroute.
 * Zolang er nog maar één artikel gemigreerd is, valt dit terug op een
 * link naar de hoofdroute-pagina zelf, zodat het blok nooit leeg oogt.
 */
export default function GerelateerdeGidsen({ gerelateerd, hoofdroute }) {
  const heeftGerelateerd = gerelateerd && gerelateerd.length > 0;

  const kaartStijl = {
    borderColor: "rgba(200, 145, 58, 0.24)",
    background: "linear-gradient(155deg, #fbf8f1 0%, #f5f2eb 72%, #f1eadc 100%)",
    boxShadow: "0 6px 20px -10px rgba(26,46,26,0.12)",
    color: COLORS.forest,
  };

  return (
    <section className="mt-20 pt-12 border-t" style={{ borderColor: TINTS.forest10 }}>
      <h2
        className="font-display mb-6"
        style={{ color: COLORS.forest, fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)" }}
      >
        Gerelateerde gidsen
      </h2>

      {heeftGerelateerd ? (
        <ul className="grid sm:grid-cols-2 gap-4">
          {gerelateerd.map(({ article }) => (
            <li key={article.slug}>
              <a
                href={`/${article.slug}`}
                className="flex h-full flex-col justify-between rounded-2xl border px-6 py-5 transition-all duration-300 hover:-translate-y-0.5"
                style={kaartStijl}
              >
                <span className="font-body text-sm font-medium leading-snug">
                  {article.title}
                </span>
                <span
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: COLORS.forest }}
                >
                  Lees de gids
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" style={{ color: COLORS.gold }} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        hoofdroute && (
          <a
            href={hoofdroute.href}
            className="inline-flex flex-col rounded-2xl border px-6 py-5 transition-all duration-300 hover:-translate-y-0.5"
            style={kaartStijl}
          >
            <span className="font-body text-sm font-medium">Meer lezen over {hoofdroute.titel}</span>
            <span
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold"
              style={{ color: COLORS.forest }}
            >
              Bekijk de route
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" style={{ color: COLORS.gold }} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        )
      )}
    </section>
  );
}
