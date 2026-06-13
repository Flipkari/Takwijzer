"use client";

import { motion } from "framer-motion";
import { slideInLeft, staggerContainer } from "@/lib/animations";

const STATEMENTS = [
  "De meeste methoden kosten 3–12 maanden",
  "Niet elke methode past bij iedereen",
  "Er bestaat geen snelle route",
  "Maar met geduld groeit elke boom",
];

/**
 * Bewuste patroonbreuk: zuiver wit, nauwelijks animatie. De rust ís de
 * boodschap. Alleen de regels schuiven subtiel van links in.
 */
export default function S5_Eerlijkheid() {
  return (
    <section className="w-full bg-white py-28 md:py-40">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10">
        <motion.h2
          className="max-w-4xl font-playfair text-3xl font-medium italic leading-snug text-charcoal md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Geen guru&apos;s. Geen beloftes. Gewoon eerlijke informatie.
        </motion.h2>

        <motion.ul
          className="mt-16 flex flex-col gap-7 border-t border-charcoal/10 pt-12"
          variants={staggerContainer(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {STATEMENTS.map((s) => (
            <motion.li
              key={s}
              variants={slideInLeft}
              className="font-playfair text-2xl font-medium text-charcoal/80 md:text-4xl"
            >
              <span className="mr-4 text-gold">—</span>
              {s}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
