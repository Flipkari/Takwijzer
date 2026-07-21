import { COLORS } from "@/design/tokens";

/**
 * BROODKRUIMEL — gedeelde kruimelpad-component voor artikelen.
 * `trail` is een lijst van { label, href } — het laatste item (de huidige
 * pagina) krijgt geen href.
 */
export default function Broodkruimel({ trail }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="font-body text-sm mb-4"
      style={{ color: COLORS.forest, opacity: 0.7 }}
    >
      {trail.map((item, i) => (
        <span key={item.label}>
          {item.href ? (
            <a href={item.href} className="hover:underline">
              {item.label}
            </a>
          ) : (
            <span>{item.label}</span>
          )}
          {i < trail.length - 1 && (
            <span className="mx-2" aria-hidden="true">
              /
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
