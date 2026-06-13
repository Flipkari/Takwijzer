import type { Variants } from "framer-motion";

/** Zachte, organische easing — gebruikt door bijna alle reveals. */
export const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_ORGANIC },
  },
};

export const fadeInVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_ORGANIC },
  },
};

/** Eén woord/letter die vanuit een overflow-hidden masker omhoog rolt. */
export const wordRevealVariant: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 0.65, ease: EASE_ORGANIC },
  },
};

/** Container die zijn kinderen na elkaar onthult. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** SVG-pad dat zichzelf tekent (pathLength 0 → 1). */
export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.8, ease: "easeInOut" },
  },
};

/** Van links inschuiven — gebruikt in de rustige eerlijkheidssectie. */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE_ORGANIC },
  },
};

/** Standaard viewport-instelling voor whileInView. */
export const viewportOnce = { once: true, margin: "-12% 0px -12% 0px" } as const;
