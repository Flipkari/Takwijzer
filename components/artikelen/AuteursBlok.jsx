import { COLORS } from "@/design/tokens";

function formatDatum(iso) {
  return new Date(iso).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Toont auteur, publicatiedatum en (indien afwijkend) laatst bijgewerkt. */
export default function AuteursBlok({ author, publishedAt, updatedAt }) {
  const bijgewerkt = updatedAt && updatedAt !== publishedAt;

  return (
    <div
      className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-sm"
      style={{ color: COLORS.forest, opacity: 0.78 }}
    >
      <span>{author}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={publishedAt}>{formatDatum(publishedAt)}</time>
      {bijgewerkt && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            Laatst bijgewerkt: <time dateTime={updatedAt}>{formatDatum(updatedAt)}</time>
          </span>
        </>
      )}
    </div>
  );
}
