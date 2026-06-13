"use client";

/**
 * Vaste korrel/ruis-overlay over de hele viewport voor een premium,
 * filmische textuur. Pointer-events uit zodat interactie ongehinderd blijft.
 */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.04] mix-blend-multiply"
    >
      <div className="bg-grain absolute inset-[-50%] h-[200%] w-[200%] animate-grain motion-reduce:animate-none" />
    </div>
  );
}
