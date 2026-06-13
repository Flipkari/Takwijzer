"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { MotionBlobs } from "@/components/motion/MotionBlobs";
import { HeroScene } from "@/components/illustrations/HeroScene";

const EASE = [0.22, 1, 0.36, 1] as const;

const headline = ["Ontdek", "welke", "online", "richting", "bij", "jóu", "past"];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      {/* Rustige sfeerlagen op de achtergrond */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream to-cream-dark/60" />
      <MotionBlobs
        blobs={[
          { className: "left-1/2 top-16 h-[460px] w-[460px] -translate-x-1/2", color: "rgba(122,158,126,0.22)", duration: 14 },
          { className: "right-[8%] top-24 h-72 w-72", color: "rgba(200,145,58,0.16)", duration: 18, delay: 2 },
          { className: "left-[6%] top-40 h-64 w-64", color: "rgba(94,128,98,0.16)", duration: 16, delay: 1 },
        ]}
      />

      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream/70 px-4 py-1.5 text-sm font-medium text-forest/70 backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
            </span>
            Eerlijk overzicht — geen gouden bergen
          </motion.span>

          {/* Gestaffelde word-reveal kop */}
          <h1 className="mt-6 text-balance text-4xl leading-[1.05] text-forest sm:text-5xl md:text-6xl lg:text-7xl">
            {reduce ? (
              <>
                Ontdek welke online richting bij{" "}
                <span className="display-serif italic text-sage-dark">jóu</span>{" "}
                past
              </>
            ) : (
              <motion.span
                className="inline"
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.08, delayChildren: 0.15 }}
                aria-label="Ontdek welke online richting bij jóu past"
              >
                {headline.map((word, i) => (
                  <span
                    key={i}
                    className="mr-[0.25em] inline-block overflow-hidden align-bottom last:mr-0"
                    aria-hidden
                  >
                    <motion.span
                      className={
                        word === "jóu"
                          ? "inline-block display-serif italic text-sage-dark"
                          : "inline-block"
                      }
                      variants={{
                        hidden: { y: "110%", opacity: 0 },
                        visible: { y: "0%", opacity: 1 },
                      }}
                      transition={{ duration: 0.7, ease: EASE }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </motion.span>
            )}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
            className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-forest/70"
          >
            Er zijn veel manieren om online geld te verdienen, en AI maakt ze
            toegankelijker dan ooit. Takwijzer geeft je overzicht — zodat je
            ontdekt welke weg het beste bij jou past.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Magnetic strength={0.35}>
              <ButtonLink href="#vakgebieden" size="lg">
                Ontdek jouw richting
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="#hoe-het-werkt" variant="ghost" size="lg">
              Hoe het werkt
            </ButtonLink>
          </motion.div>
        </div>

        {/* Bewegende hero-illustratie */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
          className="mt-14 md:mt-16"
        >
          <HeroScene />
        </motion.div>
      </div>
    </section>
  );
}
