"use client";

import { motion, useReducedMotion } from "framer-motion";

export interface LeafParticleProps {
  /** Horizontale startpositie in % van de breedte (0–100). */
  left: number;
  /** Grootte in px. */
  size: number;
  /** Eindopaciteit (0.15–0.35). */
  opacity: number;
  /** Loopduur in seconden (6–14). */
  duration: number;
  /** Startvertraging in seconden. */
  delay: number;
  /** Horizontale drift in px tijdens het opstijgen. */
  drift: number;
  /** Kleur van het blad. */
  color?: string;
}

/**
 * Eén zwevend SVG-blad dat van onder het scherm omhoog drijft met een
 * willekeurige horizontale drift en eindeloos lust. Gebruikt will-change voor
 * vloeiende GPU-versnelling. Verdwijnt bij prefers-reduced-motion.
 */
export default function LeafParticle({
  left,
  size,
  opacity,
  duration,
  delay,
  drift,
  color = "#7A9E7E",
}: LeafParticleProps) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <motion.div
      className="pointer-events-none absolute bottom-[-10%]"
      style={{ left: `${left}%`, width: size, height: size, willChange: "transform, opacity" }}
      initial={{ y: 0, x: 0, opacity: 0, rotate: 0 }}
      animate={{
        y: ["0vh", "-120vh"],
        x: [0, drift, drift * 0.4, drift],
        opacity: [0, opacity, opacity, 0],
        rotate: [0, 90, 180, 280],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" width={size} height={size}>
        <path
          d="M12 2C6 6 4 12 4 18c0 0 6-1 10-6s2-10-2-10z"
          fill={color}
        />
        <path
          d="M12 2c0 8-3 12-8 16"
          stroke={color}
          strokeOpacity="0.6"
          strokeWidth="0.8"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}
