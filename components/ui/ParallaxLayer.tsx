"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Verplaatsingsfactor: positief = beweegt sneller naar boven bij scrollen. */
  speed?: number;
  className?: string;
}

/**
 * Verschuift zijn inhoud verticaal naarmate de sectie door beeld scrollt.
 * Verschillende speeds achter elkaar geven diepte (parallax).
 */
export default function ParallaxLayer({
  children,
  speed = 0.3,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 120, speed * -120]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}
