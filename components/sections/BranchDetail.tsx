"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import TreeSVG from "@/components/ui/TreeSVG";
import AnimatedText from "@/components/ui/AnimatedText";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";
import type { Branch } from "@/types";

function euro(n: number) {
  return n.toLocaleString("nl-NL");
}

export default function BranchDetail({
  branch,
  prev,
  next,
}: {
  branch: Branch;
  prev: Branch;
  next: Branch;
}) {
  return (
    <article className="w-full bg-forest text-cream">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(60% 80% at 80% 0%, ${branch.accent}33, transparent 70%)`,
          }}
        />
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 pb-16 pt-28 md:px-10 lg:grid-cols-[1fr_360px] lg:pt-36">
          <div>
            <Link
              href="/"
              className="focus-ring inline-flex items-center gap-2 font-inter text-sm text-cream/60 transition-colors hover:text-gold"
            >
              ← Terug naar de boom
            </Link>

            <p className="mt-8 font-playfair text-lg text-gold">
              0{branch.index}
            </p>
            <AnimatedText
              as="h1"
              text={branch.name}
              className="mt-2 font-playfair text-5xl font-bold leading-[1.05] md:text-7xl"
            />
            <motion.p
              className="mt-6 max-w-xl font-inter text-xl text-cream/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {branch.tagline}
            </motion.p>

            <motion.dl
              className="mt-10 flex flex-wrap gap-x-12 gap-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              <div>
                <dt className="font-inter text-xs uppercase tracking-wider text-cream/40">
                  Niveau
                </dt>
                <dd className="mt-1 font-playfair text-2xl">{branch.difficulty}</dd>
              </div>
              <div>
                <dt className="font-inter text-xs uppercase tracking-wider text-cream/40">
                  Inkomsten / mnd
                </dt>
                <dd className="mt-1 font-playfair text-2xl">
                  €{euro(branch.income.min)} – €{euro(branch.income.max)}
                </dd>
              </div>
              <div>
                <dt className="font-inter text-xs uppercase tracking-wider text-cream/40">
                  Eerste inkomsten
                </dt>
                <dd className="mt-1 font-playfair text-2xl">{branch.timeToIncome}</dd>
              </div>
            </motion.dl>
          </div>

          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <TreeSVG className="h-[420px] w-full" activeIndex={branch.index} />
          </motion.div>
        </div>
      </header>

      {/* Inhoud */}
      <div className="mx-auto w-full max-w-3xl px-6 py-20 md:px-10">
        <motion.p
          className="font-inter text-xl leading-relaxed text-cream/80"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {branch.intro}
        </motion.p>

        {/* Stappen */}
        <motion.div
          className="mt-16"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          <motion.h2
            variants={fadeUpVariant}
            className="font-playfair text-3xl font-bold text-cream"
          >
            Zo begin je
          </motion.h2>
          <ol className="mt-8 flex flex-col gap-5">
            {branch.steps.map((step, i) => (
              <motion.li
                key={i}
                variants={fadeUpVariant}
                className="flex items-start gap-4"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 font-playfair text-sm font-bold text-gold">
                  {i + 1}
                </span>
                <span className="font-inter text-lg text-cream/80">{step}</span>
              </motion.li>
            ))}
          </ol>
        </motion.div>

        {/* Voor- en nadelen */}
        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          <motion.div
            variants={fadeUpVariant}
            className="rounded-3xl border border-sage/20 bg-white/[0.03] p-7"
          >
            <h3 className="font-playfair text-xl font-bold text-sage-light">
              Voordelen
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {branch.pros.map((p) => (
                <li key={p} className="flex gap-3 font-inter text-cream/75">
                  <span className="text-sage-light">+</span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            variants={fadeUpVariant}
            className="rounded-3xl border border-sage/20 bg-white/[0.03] p-7"
          >
            <h3 className="font-playfair text-xl font-bold text-gold">
              Aandachtspunten
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {branch.cons.map((c) => (
                <li key={c} className="flex gap-3 font-inter text-cream/75">
                  <span className="text-gold">–</span>
                  {c}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Voor wie */}
        <motion.div
          className="mt-10 rounded-3xl border-l-2 border-gold bg-white/[0.03] px-7 py-6"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          <p className="font-inter text-sm uppercase tracking-wider text-cream/40">
            Past het beste bij
          </p>
          <p className="mt-2 font-playfair text-2xl italic text-cream">
            {branch.bestFor}
          </p>
        </motion.div>
      </div>

      {/* Vorige / volgende */}
      <nav className="mx-auto w-full max-w-7xl border-t border-cream/10 px-6 py-12 md:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <Link
            href={`/tak/${prev.slug}`}
            className="focus-ring group rounded-2xl"
          >
            <span className="font-inter text-xs uppercase tracking-wider text-cream/40">
              Vorige tak
            </span>
            <span className="mt-1 block font-playfair text-2xl font-bold text-cream transition-colors group-hover:text-gold">
              ← {prev.name}
            </span>
          </Link>
          <Link
            href={`/tak/${next.slug}`}
            className="focus-ring group rounded-2xl text-right"
          >
            <span className="font-inter text-xs uppercase tracking-wider text-cream/40">
              Volgende tak
            </span>
            <span className="mt-1 block font-playfair text-2xl font-bold text-cream transition-colors group-hover:text-gold">
              {next.name} →
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
