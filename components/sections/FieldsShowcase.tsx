import { SectionHeading } from "@/components/SectionHeading";
import { FieldGrid } from "@/components/FieldGrid";

export function FieldsShowcase() {
  return (
    <section
      id="vakgebieden"
      className="relative scroll-mt-24 bg-cream-dark/40 py-24 md:py-32"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Tien vakgebieden"
          title="Tien online richtingen, één die bij jóu past"
          intro="Geen ranglijst, geen hype — gewoon een helder overzicht. Beweeg over een kaart, voel hem reageren, en ontdek welke weg bij jou past."
          align="center"
          className="mx-auto"
          serif
        />

        <div className="mt-14 md:mt-16">
          <FieldGrid />
        </div>
      </div>
    </section>
  );
}
