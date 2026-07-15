"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";
import { ROUTES } from "@/lib/routes";
import { ROUTES_INTRO } from "@/lib/homeContent";
import { RouteIcoon } from "@/components/RouteIconen";

/* Desktop-golf: organische overgang crème -> forest. */
function GolfDesktop() {
  return (
    <div aria-hidden="true" style={{ backgroundColor: COLORS.cream }}>
      <svg viewBox="0 0 1440 80" className="w-full h-12 block" preserveAspectRatio="none">
        <path d="M0 80 L0 44 C240 76 480 8 720 24 C960 40 1200 16 1440 46 L1440 80 Z" fill={COLORS.forest} />
      </svg>
    </div>
  );
}

export default function RoutesDesktop() {
  const rustig = useReducedMotion();

  return (
    <section id="routes" className="w-full">
      <GolfDesktop />
      <div style={{ backgroundColor: COLORS.forest }}>
        <div className="max-w-6xl mx-auto px-10 pt-4 pb-10">
          <motion.div
            initial={rustig ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="font-body text-xs tracking-[0.25em] uppercase mb-2 block" style={{ color: COLORS.gold }}>
              {ROUTES_INTRO.label}
            </span>
            <h2 className="font-display leading-tight" style={{ color: COLORS.cream, fontSize: "1.9rem" }}>
              {ROUTES_INTRO.titel}
            </h2>
            <p className="font-body text-[13px] leading-relaxed mt-2 mx-auto" style={{ color: COLORS.cream, opacity: 0.7, maxWidth: "620px" }}>
              {ROUTES_INTRO.p1}
            </p>
            <p className="font-body text-[13px] leading-relaxed mt-2 mx-auto" style={{ color: COLORS.cream, opacity: 0.7, maxWidth: "620px" }}>
              {ROUTES_INTRO.p2}
            </p>
          </motion.div>

          <div className="grid grid-cols-6 gap-4 mt-8">
            {ROUTES.map((route, i) => (
              <motion.a
                key={route.sleutel}
                href={route.href}
                initial={rustig ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: rustig ? 0 : 0.15 + i * 0.06 }}
                className="group flex flex-col items-center text-center rounded-2xl p-4 transition-transform hover:-translate-y-1"
                style={{ backgroundColor: COLORS.cream, boxShadow: "0 10px 30px rgba(0,0,0,0.16)" }}
              >
                <RouteIcoon sleutel={route.sleutel} className="w-8 h-8 mb-2" style={{ color: COLORS.forest }} />
                <h3 className="font-display text-base leading-snug mb-1.5" style={{ color: COLORS.forest }}>
                  {route.titel}
                </h3>
                <p className="font-body text-[11px] leading-snug mb-3 flex-1" style={{ color: COLORS.forest, opacity: 0.65 }}>
                  {route.resultaat}
                </p>
                <span
                  className="font-body text-xs font-medium inline-flex items-center gap-1.5 border-b pb-0.5"
                  style={{ color: COLORS.forest, borderColor: TINTS.forest15 }}
                >
                  Bekijk route
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
