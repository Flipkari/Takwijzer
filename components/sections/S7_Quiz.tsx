"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import TreeSVG from "@/components/ui/TreeSVG";
import AnimatedText from "@/components/ui/AnimatedText";

export default function S7_Quiz() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-24"
      style={{ backgroundColor: "#0e1208" }}
    >
      {/* Mini-boom */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-48 md:w-64"
      >
        <TreeSVG className="h-auto w-full" draw />
      </motion.div>

      <AnimatedText
        as="h2"
        text="Ben jij klaar om jouw tak te vinden?"
        className="mt-10 max-w-2xl text-center font-playfair text-4xl font-bold leading-tight text-cream md:text-6xl"
      />

      {/* Magnetische, ademende CTA */}
      <div className="mt-12">
        <MagneticButton strength={0.45} radius={120}>
          <motion.div
            animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Link
              href="/tak/affiliate-marketing"
              className="group focus-ring relative inline-flex items-center overflow-hidden rounded-full bg-gold px-10 py-5 font-inter text-lg font-medium text-forest transition-transform duration-300 hover:scale-[1.08]"
            >
              <span
                aria-hidden
                className="absolute left-5 -translate-x-6 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              >
                →
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-4">
                Vind jouw tak
              </span>
            </Link>
          </motion.div>
        </MagneticButton>
      </div>

      {/* Geruststelling */}
      <p className="mt-8 font-inter text-[13px] text-cream" style={{ opacity: 0.4 }}>
        Gratis · Geen e-mail · 3 minuten
      </p>
    </section>
  );
}
