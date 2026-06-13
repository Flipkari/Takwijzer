"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Blob = {
  className: string;
  color: string;
  duration: number;
  delay?: number;
};

/**
 * Zachte, traag drijvende organische gloed-vlekken op de achtergrond.
 * Geeft de pagina een levend, ademend gevoel zonder af te leiden.
 */
export function MotionBlobs({
  blobs,
  className,
}: {
  blobs: Blob[];
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {blobs.map((b, i) => (
        <motion.span
          key={i}
          className={cn("absolute rounded-full blur-3xl", b.className)}
          style={{ backgroundColor: b.color }}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 24, -16, 0],
                  y: [0, -20, 14, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{
            duration: b.duration,
            delay: b.delay ?? 0,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
