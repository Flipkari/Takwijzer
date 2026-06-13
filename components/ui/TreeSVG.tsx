"use client";

import { motion, useReducedMotion } from "framer-motion";
import { drawPath, staggerContainer } from "@/lib/animations";

/** Hoofdstam — organisch licht gebogen, van onder naar boven. */
export const TRUNK_PATH =
  "M200,520 C198,460 202,402 200,344 C199,312 201,288 200,258";

export interface TreeBranchGeo {
  index: number; // 1-based, komt overeen met lib/branches volgorde
  d: string;
  tip: [number, number];
  label: string;
}

/** Acht takken — afwisselend links/rechts, van laag naar hoog. */
export const TREE_BRANCHES: TreeBranchGeo[] = [
  { index: 1, d: "M200,332 C168,324 132,318 96,300", tip: [96, 300], label: "Affiliate" },
  { index: 2, d: "M200,320 C234,312 272,306 306,292", tip: [306, 292], label: "SEO & Bloggen" },
  { index: 3, d: "M200,302 C162,290 122,276 84,252", tip: [84, 252], label: "Freelancen" },
  { index: 4, d: "M200,290 C240,278 282,264 318,240", tip: [318, 240], label: "Digitale Producten" },
  { index: 5, d: "M200,274 C172,252 138,226 108,196", tip: [108, 196], label: "AI & Automatisering" },
  { index: 6, d: "M200,264 C232,244 266,216 294,188", tip: [294, 188], label: "YouTube" },
  { index: 7, d: "M200,252 C188,216 176,180 160,140", tip: [160, 140], label: "E-mailmarketing" },
  { index: 8, d: "M200,248 C214,212 228,176 242,138", tip: [242, 138], label: "Dropshipping" },
];

/** Drie blad-offsets per tak → 24 bladclusters totaal. */
export const LEAF_OFFSETS: Array<[number, number, number]> = [
  [-9, -7, 7],
  [9, -4, 6],
  [1, 9, 5.5],
];

interface TreeSVGProps {
  className?: string;
  /** 1-based index van de actieve tak (kleurt sage → gold). */
  activeIndex?: number | null;
  /** Teken de takken wanneer ze in beeld komen. */
  draw?: boolean;
  /** Toon zwevend label bij de actieve tak. */
  showLabels?: boolean;
  onHoverBranch?: (index: number | null) => void;
}

/**
 * Herbruikbare, met de hand gemaakte SVG-boom. Wordt gebruikt als zijaanzicht
 * in S3 (takken lichten op bij hover) en als mini-boom in S7.
 */
export default function TreeSVG({
  className,
  activeIndex = null,
  draw = true,
  showLabels = false,
  onHoverBranch,
}: TreeSVGProps) {
  const reduce = useReducedMotion();
  const animate = draw && !reduce;

  return (
    <svg
      viewBox="0 0 400 540"
      className={className}
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <motion.g
        variants={staggerContainer(0.1)}
        initial={animate ? "hidden" : false}
        whileInView={animate ? "visible" : undefined}
        animate={animate ? undefined : "visible"}
        viewport={{ once: true, margin: "-15% 0px" }}
      >
        {/* Stam */}
        <motion.path
          d={TRUNK_PATH}
          stroke="#5E8062"
          strokeWidth={9}
          strokeLinecap="round"
          variants={drawPath}
        />

        {/* Takken */}
        {TREE_BRANCHES.map((b) => {
          const isActive = activeIndex === b.index;
          return (
            <g
              key={b.index}
              onMouseEnter={() => onHoverBranch?.(b.index)}
              onMouseLeave={() => onHoverBranch?.(null)}
              style={{ cursor: onHoverBranch ? "pointer" : undefined }}
            >
              <motion.path
                className="tree-branch"
                d={b.d}
                stroke={isActive ? "#C8913A" : "#7A9E7E"}
                strokeWidth={isActive ? 5 : 3.5}
                strokeLinecap="round"
                variants={drawPath}
                style={{
                  filter: isActive
                    ? "drop-shadow(0 0 6px rgba(200,145,58,0.6))"
                    : "none",
                }}
              />

              {/* Bladclusters bij de tak-tip */}
              {LEAF_OFFSETS.map(([dx, dy, r], li) => (
                <motion.circle
                  key={li}
                  className="tree-leaf"
                  cx={b.tip[0] + dx}
                  cy={b.tip[1] + dy}
                  r={r}
                  fill={isActive ? "#C8913A" : "#7A9E7E"}
                  variants={{
                    hidden: { scale: 0, opacity: 0 },
                    visible: {
                      scale: 1,
                      opacity: isActive ? 0.95 : 0.7,
                      transition: { duration: 0.5, delay: 0.6 + li * 0.05 },
                    },
                  }}
                  style={{ transformOrigin: `${b.tip[0]}px ${b.tip[1]}px` }}
                />
              ))}

              {/* Gouden gloeiende punt */}
              <motion.circle
                cx={b.tip[0]}
                cy={b.tip[1]}
                r={isActive ? 5 : 3}
                fill="#C8913A"
                variants={{
                  hidden: { scale: 0, opacity: 0 },
                  visible: {
                    scale: 1,
                    opacity: 1,
                    transition: { duration: 0.4, delay: 0.9 },
                  },
                }}
                style={{
                  transformOrigin: `${b.tip[0]}px ${b.tip[1]}px`,
                  filter: "drop-shadow(0 0 5px rgba(200,145,58,0.9))",
                }}
              />

              {/* Zwevend label bij actieve tak */}
              {showLabels && (
                <text
                  x={b.tip[0] + (b.tip[0] < 200 ? -10 : 10)}
                  y={b.tip[1] - 12}
                  textAnchor={b.tip[0] < 200 ? "end" : "start"}
                  className="tree-label"
                  fontSize={13}
                  fontWeight={600}
                  fill="#1A2E1A"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  {b.label}
                </text>
              )}
            </g>
          );
        })}
      </motion.g>
    </svg>
  );
}
