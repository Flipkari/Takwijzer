"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COLORS, TINTS } from "@/design/tokens";
import { ROUTES } from "@/lib/routes";
import { ROUTES_INTRO } from "@/lib/homeContent";
import { RouteIcoon } from "@/components/RouteIconen";

/* Desktop-golf: organische overgang crème -> forest. */
function GolfDesktop() {
  return (
    <div
      aria-hidden="true"
      className="tw-routes-wave relative z-20"
      style={{
        position: "relative",
        zIndex: 20,
        marginBottom: "-1px",
      }}
    >
      <svg
        viewBox="0 0 1440 96"
        className="block h-full w-full"
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <path
          d="M0 42 C190 72 360 78 560 58 C760 38 905 12 1100 24 C1240 32 1345 50 1440 46 L1440 96 L0 96 Z"
          fill={COLORS.forest}
        />
        <path
          d="M0 42 C190 72 360 78 560 58 C760 38 905 12 1100 24 C1240 32 1345 50 1440 46"
          fill="none"
          stroke={COLORS.gold}
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export default function RoutesDesktop() {
  const rustig = useReducedMotion();

  return (
    <section id="routes" className="tw-desktop-routes w-full">
      <GolfDesktop />
      <div className="tw-routes-surface w-full" style={{ backgroundColor: COLORS.forest, position: "relative", zIndex: 10 }}>
        <div className="tw-routes-shell mx-auto" style={{ paddingTop: "0px", paddingBottom: "6px" }}>
          <motion.div
            initial={rustig ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="tw-routes-intro text-center max-w-[760px] mx-auto"
          >
            <span
              className="font-body tracking-[0.25em] uppercase mb-0.5 block"
              style={{ color: COLORS.gold, fontSize: "clamp(10px, 1.2vh, 12px)" }}
            >
              {ROUTES_INTRO.label}
            </span>
            <h2
              className="font-display leading-tight"
              style={{ color: COLORS.cream, fontSize: "clamp(26px, 3.4vh, 34px)" }}
            >
              {ROUTES_INTRO.titel}
            </h2>
            <p
              className="font-body mt-0.5 mx-auto"
              style={{ color: COLORS.cream, opacity: 0.72, fontSize: "clamp(11px, 1.35vh, 13px)", lineHeight: 1.25, maxWidth: "760px" }}
            >
              {ROUTES_INTRO.p1}
            </p>
            <p
              className="font-body mt-0.5 mx-auto"
              style={{ color: COLORS.cream, opacity: 0.72, fontSize: "clamp(11px, 1.35vh, 13px)", lineHeight: 1.25, maxWidth: "760px" }}
            >
              {ROUTES_INTRO.p2}
            </p>
          </motion.div>

          <div className="tw-route-grid grid grid-cols-3" style={{ marginTop: "6px" }}>
            {ROUTES.map((route, i) => (
              <motion.a
                key={route.sleutel}
                href={route.href}
                initial={rustig ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: rustig ? 0 : 0.1 + i * 0.05 }}
                className="tw-route-card group flex flex-col items-center text-center rounded-xl transition-transform hover:-translate-y-1"
                style={{
                  padding: "6px 14px",
                  backgroundColor: COLORS.cream,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.14)",
                }}
              >
                <RouteIcoon sleutel={route.sleutel} className="w-5 h-5 mb-0.5" style={{ color: COLORS.forest }} />
                <h3 className="font-display leading-none mb-0.5" style={{ color: COLORS.forest, fontSize: "20px" }}>
                  {route.titel}
                </h3>
                <p
                  className="font-body mb-0.5 flex-1"
                  style={{ color: COLORS.forest, opacity: 0.68, fontSize: "clamp(10px, 1.25vh, 12px)", lineHeight: 1.22 }}
                >
                  {route.resultaat}
                </p>
                <span
                  className="font-body font-medium inline-flex items-center gap-1 border-b"
                  style={{ color: COLORS.forest, borderColor: TINTS.forest15, fontSize: "clamp(9px, 1.15vh, 11px)" }}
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
