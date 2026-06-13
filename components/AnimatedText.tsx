"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** HTML-element dat gerenderd wordt */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Vertraging voor de hele regel */
  delay?: number;
  /** Anim per woord (true) of als geheel (false) */
  perWord?: boolean;
}

/**
 * Tekst die woord-voor-woord omhoog onthult bij in-view komen.
 * Valt terug op statische tekst bij reduced motion.
 */
export function AnimatedText({
  text,
  className,
  as = "p",
  delay = 0,
  perWord = true,
}: AnimatedTextProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce || !perWord) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  return (
    <MotionTag
      className={cn("inline-block", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: "0%", opacity: 1 },
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
