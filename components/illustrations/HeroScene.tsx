"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { FieldIcon } from "@/data/fields";
import { fieldIconPaths } from "@/components/icons";

const EASE = [0.22, 1, 0.36, 1] as const;

type Node = {
  x: number;
  y: number;
  icon: FieldIcon;
  color: string;
  r: number;
  float: number;
};

// Knooppunten rond het midden — elk een online richting
const nodes: Node[] = [
  { x: 70, y: 70, icon: "cart", color: "#C8913A", r: 30, float: 6 },
  { x: 250, y: 44, icon: "spark", color: "#5E8062", r: 26, float: 7.5 },
  { x: 430, y: 78, icon: "globe", color: "#C8913A", r: 30, float: 6.5 },
  { x: 60, y: 250, icon: "laptop", color: "#7A9E7E", r: 27, float: 8 },
  { x: 250, y: 300, icon: "video", color: "#A6742A", r: 26, float: 6.8 },
  { x: 440, y: 250, icon: "search", color: "#1A2E1A", r: 28, float: 7.2 },
];

const CENTER = { x: 250, y: 175 };

export function HeroScene() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <svg viewBox="0 0 500 360" className="h-auto w-full overflow-visible" aria-hidden>
        {/* Verbindende paden van het midden naar elke richting */}
        {nodes.map((n, i) => {
          const d = `M${CENTER.x} ${CENTER.y} Q ${(CENTER.x + n.x) / 2 + (i % 2 ? 30 : -30)} ${(CENTER.y + n.y) / 2} ${n.x} ${n.y}`;
          return (
            <motion.path
              key={`p${i}`}
              d={d}
              fill="none"
              stroke={n.color}
              strokeWidth="2"
              strokeDasharray="2 7"
              strokeLinecap="round"
              strokeOpacity="0.5"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease: EASE }}
            />
          );
        })}

        {/* Midden: kompas/kies-je-richting */}
        <motion.g
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <circle cx={CENTER.x} cy={CENTER.y} r="46" fill="#1A2E1A" />
          <motion.circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="54"
            fill="none"
            stroke="#C8913A"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            animate={reduce ? undefined : { rotate: 360 }}
            style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          />
          <path
            d={`M${CENTER.x} ${CENTER.y - 22} L${CENTER.x + 10} ${CENTER.y + 4} L${CENTER.x} ${CENTER.y - 2} L${CENTER.x - 10} ${CENTER.y + 4} Z`}
            fill="#C8913A"
          />
          <path
            d={`M${CENTER.x} ${CENTER.y + 22} L${CENTER.x + 10} ${CENTER.y - 4} L${CENTER.x} ${CENTER.y + 2} L${CENTER.x - 10} ${CENTER.y - 4} Z`}
            fill="#7A9E7E"
          />
          <circle cx={CENTER.x} cy={CENTER.y} r="3.5" fill="#F5F2EB" />
        </motion.g>

        {/* Richting-knooppunten */}
        {nodes.map((n, i) => (
          <motion.g
            key={`n${i}`}
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <motion.g
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: n.float, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
            >
              <circle cx={n.x} cy={n.y} r={n.r + 6} fill={n.color} fillOpacity="0.12" />
              <circle cx={n.x} cy={n.y} r={n.r} fill="#F5F2EB" stroke={n.color} strokeWidth="2" />
              <svg
                x={n.x - n.r * 0.55}
                y={n.y - n.r * 0.55}
                width={n.r * 1.1}
                height={n.r * 1.1}
                viewBox="0 0 24 24"
                fill="none"
                stroke={n.color}
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {fieldIconPaths[n.icon]}
              </svg>
            </motion.g>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
