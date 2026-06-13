import { fields } from "@/data/fields";
import { FieldCard } from "@/components/FieldCard";

export function FieldGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {fields.map((field, i) => (
        <FieldCard key={field.slug} field={field} index={i} />
      ))}
    </div>
  );
}
