"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Dunne voortgangsbalk bovenaan die meeloopt met het scrollen. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-1 origin-left bg-gradient-to-r from-sage via-amber to-amber-dark"
    />
  );
}
