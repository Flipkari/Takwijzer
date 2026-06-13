"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import TreeSVG from "@/components/ui/TreeSVG";
import TiltCard from "@/components/ui/TiltCard";
import CountUp from "@/components/ui/CountUp";
import { branches } from "@/lib/branches";
import type { Branch } from "@/types";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";

const difficultyStyle: Record<Branch["difficulty"], string> = {
  Beginner: "bg-sage/15 text-sage-dark",
  Gemiddeld: "bg-gold/15 text-gold-dark",
  Gevorderd: "bg-forest/10 text-forest",
};

function euro(n: number) {
  return n.toLocaleString("nl-NL");
}

function BranchCard({
  branch,
  featured,
  onHover,
  active,
}: {
  branch: Branch;
  featured?: boolean;
  onHover: (i: number | null) => void;
  active: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div variants={fadeUpVariant} className="h-full">
      <Link
        href={`/tak/${branch.slug}`}
        className="group block h-full focus-ring rounded-3xl"
        onMouseEnter={() => {
          setHovered(true);
          onHover(branch.index);
        }}
        onMouseLeave={() => {
          setHovered(false);
          onHover(null);
        }}
      >
        <TiltCard className="rounded-3xl">
          <div
            className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-500 group-hover:scale-[1.04] group-hover:border-gold group-hover:shadow-gold ${
              active ? "border-gold shadow-gold" : "border-sage/20 shadow-soft"
            } ${featured ? "md:p-8" : ""}`}
          >
            {/* Index + verbindingsstip naar de boom */}
            <div className="mb-5 flex items-start justify-between">
              <span className="font-playfair text-sm text-sage-dark/60">
                0{branch.index}
              </span>
              <span
                className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                  difficultyStyle[branch.difficulty]
                }`}
              >
                {branch.difficulty}
              </span>
            </div>

            <div>
              <h3
                className={`font-playfair font-bold text-forest ${
                  featured ? "text-3xl md:text-4xl" : "text-[22px]"
                }`}
              >
                {branch.name}
              </h3>
              <p className="mt-2 max-w-md font-inter text-sm text-forest/60">
                {branch.tagline}
              </p>
            </div>

            {/* Inkomstenbereik — telt op bij hover */}
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-inter text-xs uppercase tracking-wider text-forest/40">
                  Inkomsten / mnd
                </p>
                <p className="mt-1 font-playfair text-lg font-bold text-forest">
                  {hovered ? (
                    <>
                      €<CountUp end={branch.income.min} duration={0.8} /> – €
                      <CountUp end={branch.income.max} duration={1.1} />
                    </>
                  ) : (
                    <>
                      €{euro(branch.income.min)} – €{euro(branch.income.max)}
                    </>
                  )}
                </p>
                <p className="mt-1 font-inter text-xs text-forest/40">
                  Eerste inkomsten: {branch.timeToIncome}
                </p>
              </div>
            </div>

            {/* Lees meer met geanimeerde onderstreping */}
            <span className="mt-6 inline-flex w-fit items-center gap-1 font-inter text-sm font-medium text-gold-dark">
              <span className="relative">
                Lees meer
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold-dark transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </TiltCard>
      </Link>
    </motion.div>
  );
}

export default function S3_Takken() {
  const [active, setActive] = useState<number | null>(null);
  useReducedMotion();

  const featured = branches[0];
  const middle = branches.slice(1, 7);
  const last = branches[7];

  return (
    <section className="relative w-full bg-cream py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        {/* Sectiekop */}
        <div className="mb-16 max-w-2xl">
          <p className="font-inter text-sm uppercase tracking-[0.3em] text-sage-dark">
            De acht takken
          </p>
          <h2 className="mt-4 font-playfair text-4xl font-bold leading-tight text-forest md:text-6xl">
            Elke tak een eigen route
          </h2>
          <p className="mt-5 font-inter text-lg text-forest/60">
            Beweeg over een tak en zie hem oplichten in de boom. Kies de route
            die past bij jouw tempo, vaardigheden en geduld.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[40%_60%]">
          {/* Boom (zijaanzicht) */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <TreeSVG
                className="h-[560px] w-full"
                activeIndex={active}
                showLabels
                onHoverBranch={setActive}
              />
            </div>
          </div>

          {/* Asymmetrisch kaartenraster */}
          <motion.div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px" }}
          >
            <div className="sm:col-span-2">
              <BranchCard
                branch={featured}
                featured
                onHover={setActive}
                active={active === featured.index}
              />
            </div>

            {middle.map((b) => (
              <BranchCard
                key={b.slug}
                branch={b}
                onHover={setActive}
                active={active === b.index}
              />
            ))}

            <div className="sm:col-span-2">
              <BranchCard
                branch={last}
                featured
                onHover={setActive}
                active={active === last.index}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
