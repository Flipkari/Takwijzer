"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximale kantelhoek in graden. */
  max?: number;
  /** Diepte van de binnen-parallax in px. */
  parallax?: number;
}

/**
 * 3D-kantelkaart: kantelt subtiel mee met de cursor (max ~8°). De inhoud krijgt
 * een lichte tegengestelde verschuiving (binnen-parallax) en er beweegt een
 * zachte glans over het oppervlak.
 */
export default function TiltCard({
  children,
  className,
  max = 8,
  parallax = 14,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Genormaliseerde cursorpositie (-0.5 … 0.5).
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), {
    stiffness: 200,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), {
    stiffness: 200,
    damping: 18,
  });

  // Tegengestelde verschuiving voor de binneninhoud.
  const innerX = useSpring(useTransform(px, [-0.5, 0.5], [parallax, -parallax]), {
    stiffness: 200,
    damping: 18,
  });
  const innerY = useSpring(useTransform(py, [-0.5, 0.5], [parallax, -parallax]), {
    stiffness: 200,
    damping: 18,
  });

  // Glanspositie volgt de cursor.
  const glareX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.div
        className={`relative h-full [transform-style:preserve-3d] ${className ?? ""}`}
        style={{ rotateX, rotateY }}
      >
        {/* Binnen-parallax laag */}
        <motion.div
          className="relative h-full [transform-style:preserve-3d]"
          style={{ x: innerX, y: innerY }}
        >
          {children}
        </motion.div>

        {/* Zachte glans */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [.group:hover_&]:opacity-100"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx} ${gy}, rgba(200,145,58,0.16), transparent 55%)`
            ),
          }}
        />
      </motion.div>
    </motion.div>
  );
}
