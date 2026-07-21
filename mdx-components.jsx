import { COLORS } from "@/design/tokens";

/**
 * MDX-COMPONENTS — officiële Next.js-conventie (mdx-components.jsx in de
 * projectroot). Koppelt platte MDX-elementen (h2, p, ul, a, ...) aan de
 * bestaande Takwijzer-typografie, zodat elk artikel er hetzelfde uitziet
 * als de rest van de site zonder dat elk .mdx-bestand zelf styling nodig heeft.
 */
export function useMDXComponents(components) {
  return {
    h2: (props) => (
      <h2
        className="font-display mt-14 mb-4"
        style={{ color: COLORS.forest, fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)" }}
        {...props}
      />
    ),
    h3: (props) => (
      <h3
        className="font-display mt-10 mb-3"
        style={{ color: COLORS.forest, fontSize: "clamp(1.15rem, 1.8vw, 1.4rem)" }}
        {...props}
      />
    ),
    p: (props) => (
      <p
        className="font-body text-base leading-relaxed mb-7"
        style={{ color: COLORS.forest, opacity: 0.85 }}
        {...props}
      />
    ),
    ul: (props) => (
      <ul className="font-body space-y-2.5 mb-7 ml-5 list-disc" style={{ color: COLORS.forest, opacity: 0.85 }} {...props} />
    ),
    li: (props) => <li className="leading-relaxed" {...props} />,
    a: (props) => (
      <a className="underline underline-offset-2 hover:opacity-100" style={{ color: COLORS.forest }} {...props} />
    ),
    strong: (props) => <strong className="font-semibold" style={{ color: COLORS.forest }} {...props} />,
    blockquote: (props) => (
      <blockquote
        className="font-body text-base leading-relaxed mb-7 pl-5 py-1 border-l-4 rounded-r-md"
        style={{ color: COLORS.forest, opacity: 0.85, borderColor: COLORS.gold, backgroundColor: `${COLORS.gold}0D` }}
        {...props}
      />
    ),
    ...components,
  };
}
