"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Field } from "@/data/fields";
import { FieldIconSvg } from "@/components/icons";
import { FieldArt } from "@/components/illustrations/FieldArt";
import { TiltCard } from "@/components/motion/TiltCard";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FieldCard({ field, index = 0 }: { field: Field; index?: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease: EASE }}
    >
      <TiltCard
        className="group h-full [perspective:1000px]"
        glow={`${field.color}22`}
        max={6}
      >
        <Link
          href={`/vakgebieden/${field.slug}`}
          aria-label={`${field.name} — ${field.tagline}`}
          className="focus-ring relative flex h-full flex-col overflow-hidden rounded-3xl border border-forest/10 bg-cream shadow-soft transition-[box-shadow,transform,border-color] duration-500 ease-organic group-hover:-translate-y-1 group-hover:border-forest/20 group-hover:shadow-soft-lg"
        >
          {/* Illustratie-venster bovenaan */}
          <div className="relative overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(160deg, ${field.color}14, transparent 70%)`,
              }}
            />
            <div className="relative px-5 pt-5 transition-transform duration-500 ease-organic group-hover:scale-[1.04]">
              <FieldArt icon={field.icon} color={field.color} className="h-32 w-full" />
            </div>
          </div>

          {/* Tekst */}
          <div className="relative flex flex-1 flex-col p-6 pt-3">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-500 ease-organic group-hover:-rotate-6"
                style={{ backgroundColor: `${field.color}1A`, color: field.color }}
              >
                <FieldIconSvg name={field.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold leading-tight text-forest">
                {field.name}
              </h3>
            </div>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-forest/70">
              {field.blurb}
            </p>

            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest/70 transition-colors group-hover:text-forest">
              Ontdek dit vakgebied
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
}
