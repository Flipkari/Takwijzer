"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * Vloeiend scrollen met Lenis. Lenis stuurt de native scrollpositie aan,
 * waardoor Framer Motion's useScroll (S1, S4, parallax) gewoon blijft werken.
 * Bij prefers-reduced-motion blijft scrollen direct en toegankelijk.
 */
export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
