"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { drawPath } from "@/lib/animations";

const slideBase =
  "relative flex h-full w-screen shrink-0 flex-col items-center justify-center px-8 md:px-24";

function Slide1() {
  return (
    <div className={slideBase}>
      <span className="pointer-events-none absolute font-playfair text-[40vw] font-bold leading-none text-cream/[0.04] md:text-[24rem]">
        01
      </span>
      <motion.blockquote
        className="relative max-w-3xl text-center font-playfair text-4xl font-medium italic leading-tight text-cream md:text-7xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        “Iedereen begint ergens.”
      </motion.blockquote>
    </div>
  );
}

function Slide2() {
  return (
    <div className={`${slideBase} md:flex-row md:gap-16`}>
      <div className="max-w-md text-center md:text-left">
        <span className="font-inter text-sm uppercase tracking-[0.3em] text-gold">
          02
        </span>
        <h3 className="mt-4 font-playfair text-3xl font-bold leading-tight text-cream md:text-5xl">
          De meeste mensen geven te snel op.
        </h3>
        <p className="mt-5 font-inter text-cream/60">
          De groei van bijna elke online inkomstenbron verloopt hetzelfde: lang
          vlak, en dan ineens steil. Wie te vroeg stopt, mist de bocht.
        </p>
      </div>

      {/* Zelftekenende groeicurve */}
      <svg viewBox="0 0 320 220" className="w-full max-w-md" fill="none" aria-hidden>
        <line x1="20" y1="200" x2="300" y2="200" stroke="#F5F2EB" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="20" y1="200" x2="20" y2="20" stroke="#F5F2EB" strokeOpacity="0.2" strokeWidth="1" />
        <motion.path
          d="M20,195 C120,192 170,180 215,140 C250,108 270,60 300,25"
          stroke="#C8913A"
          strokeWidth="3"
          strokeLinecap="round"
          variants={drawPath}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <motion.circle
          cx={300}
          cy={25}
          r={6}
          fill="#C8913A"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6, duration: 0.4 }}
          style={{ transformOrigin: "300px 25px", filter: "drop-shadow(0 0 6px rgba(200,145,58,0.8))" }}
        />
      </svg>
    </div>
  );
}

function Slide3() {
  const words = ["Geduld", "Tempo", "Groei", "Vertrouwen"];
  return (
    <div className={slideBase}>
      <span className="absolute font-inter text-sm uppercase tracking-[0.3em] text-gold" style={{ top: "18%" }}>
        03
      </span>
      <div className="relative flex items-center justify-center">
        {/* Groeiende tak */}
        <svg viewBox="0 0 200 200" className="h-64 w-64" fill="none" aria-hidden>
          <motion.path
            d="M100,180 C98,150 102,120 100,92 C99,74 100,60 100,46"
            stroke="#7A9E7E"
            strokeWidth="5"
            strokeLinecap="round"
            variants={drawPath}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          />
          <motion.path
            d="M100,120 C80,112 64,104 50,86"
            stroke="#7A9E7E"
            strokeWidth="3.5"
            strokeLinecap="round"
            variants={drawPath}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          />
          <motion.path
            d="M100,100 C120,92 138,82 154,64"
            stroke="#7A9E7E"
            strokeWidth="3.5"
            strokeLinecap="round"
            variants={drawPath}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          />
          {[[50, 86], [154, 64], [100, 46]].map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={6}
              fill="#C8913A"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4 + i * 0.15, duration: 0.4 }}
              style={{ transformOrigin: `${cx}px ${cy}px`, filter: "drop-shadow(0 0 5px rgba(200,145,58,0.8))" }}
            />
          ))}
        </svg>

        {/* Tekst die om de tak cirkelt */}
        {words.map((w, i) => {
          const angle = (i / words.length) * Math.PI * 2 - Math.PI / 2;
          const radius = 170;
          return (
            <motion.span
              key={w}
              className="absolute font-playfair text-xl italic text-cream/80"
              style={{
                left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.2, duration: 0.6 }}
            >
              {w}
            </motion.span>
          );
        })}
      </div>
      <h3 className="mt-12 max-w-lg text-center font-playfair text-3xl font-bold text-cream md:text-4xl">
        Jouw tak groeit in jouw tempo.
      </h3>
    </div>
  );
}

function Slide4() {
  const reduce = useReducedMotion();
  return (
    <div className={slideBase}>
      <span className="font-inter text-sm uppercase tracking-[0.3em] text-gold">04</span>
      <motion.h3
        className="mt-6 max-w-3xl text-center font-playfair text-4xl font-bold leading-tight text-cream md:text-6xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Begin vandaag. Met één stap.
      </motion.h3>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <motion.div
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="mt-10"
        >
          <Link
            href="/tak/affiliate-marketing"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-gold px-9 py-4 font-inter text-base font-medium text-forest transition-colors hover:bg-gold-light"
          >
            Ontdek de takken
            <span aria-hidden>→</span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function S4_Verhaal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  // Toegankelijk alternatief: gestapelde, verticale slides zonder pin.
  if (reduce) {
    return (
      <section className="w-full bg-forest">
        <Slide1 />
        <Slide2 />
        <Slide3 />
        <Slide4 />
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[400vh] w-full bg-forest">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Voortgangslijn */}
        <motion.div
          className="absolute left-0 top-0 z-20 h-1 origin-left bg-gold"
          style={{ scaleX: scrollYProgress, width: "100%" }}
        />
        <motion.div style={{ x }} className="flex h-full w-[400%]">
          <Slide1 />
          <Slide2 />
          <Slide3 />
          <Slide4 />
        </motion.div>
      </div>
    </section>
  );
}
