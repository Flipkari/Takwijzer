"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS, TINTS, FADE_IN } from "@/design/tokens";
import { FAQS } from "@/lib/faq";

function FaqItem({ item, open, onClick }) {
  return (
    <div className="border-b" style={{ borderColor: TINTS.forest10 }}>
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left font-body"
        style={{ color: COLORS.forest }}
        aria-expanded={open}
      >
        <span className="font-medium pr-6">{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-xl flex-shrink-0"
          style={{ color: COLORS.gold }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm leading-relaxed pb-6 pr-8" style={{ color: COLORS.forest, opacity: 0.7 }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className="w-full" style={{ backgroundColor: COLORS.beige }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <motion.div {...FADE_IN}>
          <span className="font-body text-xs tracking-widest uppercase mb-4 block" style={{ color: COLORS.gold }}>
            Veelgestelde vragen
          </span>
          <h2
            className="font-display leading-tight mb-10"
            style={{ color: COLORS.forest, fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Eerlijke antwoorden op de vragen die iedereen heeft
          </h2>
        </motion.div>
        <div>
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              open={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
