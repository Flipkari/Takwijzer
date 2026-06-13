import { fields } from "@/data/fields";
import { FieldIconSvg } from "@/components/icons";

/** Doorlopende, traag schuivende band met alle vakgebieden. */
export function Marquee() {
  const items = [...fields, ...fields]; // verdubbeld voor naadloze loop

  return (
    <section className="relative overflow-hidden border-y border-forest/10 bg-forest py-5 text-cream">
      {/* Vervagende randen */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-forest to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-forest to-transparent" aria-hidden />

      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((field, i) => (
          <span
            key={`${field.slug}-${i}`}
            className="flex shrink-0 items-center gap-3 text-lg font-semibold tracking-tight"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${field.color}26`, color: field.color }}
            >
              <FieldIconSvg name={field.icon} className="h-4 w-4" />
            </span>
            <span className="text-cream/90">{field.name}</span>
            <span className="text-amber" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
