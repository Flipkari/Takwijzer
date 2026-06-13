"use client";

import { motion, useReducedMotion } from "framer-motion";
import { wordRevealVariant, staggerContainer, EASE_ORGANIC } from "@/lib/animations";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** Klasse per woord (bv. italic of kleur). */
  wordClassName?: string;
  /** Tag van de container. */
  as?: Tag;
  /** Vertraging voordat de stagger begint. */
  delay?: number;
  /** Tijd tussen woorden. */
  stagger?: number;
  /** Animeer pas wanneer in beeld (true) of direct (false). */
  inView?: boolean;
  once?: boolean;
}

/**
 * Onthult tekst woord voor woord: elk woord rolt vanuit een overflow-hidden
 * masker omhoog (y 110% -> 0%) met een gestaggerde container.
 */
export default function AnimatedText({
  text,
  className,
  wordClassName,
  as = "div",
  delay = 0,
  stagger = 0.06,
  inView = true,
  once = true,
}: AnimatedTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      aria-label={text}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      {...(inView
        ? { whileInView: "visible", viewport: { once, margin: "-12% 0px" } }
        : { animate: "visible" })}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
          style={{
            paddingBottom: "0.12em",
            marginBottom: "-0.12em",
            marginRight: i < words.length - 1 ? "0.25em" : 0,
          }}
        >
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            variants={wordRevealVariant}
            transition={{ duration: 0.65, ease: EASE_ORGANIC }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
