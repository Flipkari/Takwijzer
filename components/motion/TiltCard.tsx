"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Wikkelt content in een kaart die subtiel in 3D meekantelt met de cursor,
 * met een zachte spotlight die de muis volgt. Valt terug op statisch bij
 * reduced motion of touch.
 */
export function TiltCard({
  children,
  className,
  glow = "rgba(200, 145, 58, 0.18)",
  max = 8,
}: {
  children: React.ReactNode;
  className?: string;
  /** Kleur van de spotlight-gloed */
  glow?: string;
  /** Maximale kanteling in graden */
  max?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const px = useMotionValue(50);
  const py = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${px}% ${py}%, ${glow}, transparent 65%)`;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rotateY.set((x - 0.5) * max * 2);
    rotateX.set((0.5 - y) * max * 2);
    px.set(x * 100);
    py.set(y * 100);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
    px.set(50);
    py.set(50);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        reduce
          ? undefined
          : { rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 900 }
      }
      className={cn("relative", className)}
    >
      {!reduce && (
        <motion.span
          aria-hidden
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      {children}
    </motion.div>
  );
}
