"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Klein label boven de titel (eyebrow) */
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  /** Gebruik serif voor de titel (editorial) */
  serif?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  serif = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-sage-dark"
        >
          <span className="h-px w-8 bg-amber" aria-hidden />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "text-balance text-3xl leading-[1.1] text-forest sm:text-4xl md:text-5xl",
          serif && "display-serif"
        )}
      >
        {title}
      </motion.h2>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "max-w-2xl text-pretty text-lg leading-relaxed text-forest/70",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
