"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COLORS } from "@/design/tokens";
import { ROUTES } from "@/lib/routes";
import { ROUTES_INTRO } from "@/lib/homeContent";
import { RouteIcoon } from "@/components/RouteIconen";

/* Desktop-golf: organische overgang crème -> forest. */
function GolfDesktop() {
  return (
    <div
      aria-hidden="true"
      className="tw-routes-wave relative z-20"
      style={{ position: "relative", zIndex: 20, marginBottom: "-1px" }}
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

/** Een subtiele route door de zes kaarten; volledig decoratief. */
function RouteTakDesktop() {
  return (
    <div aria-hidden="true" className="tw-route-ornament pointer-events-none absolute inset-0">
      <svg className="tw-route-branch tw-route-branch--wide" viewBox="0 0 1200 220" preserveAspectRatio="none">
        <path d="M18 118 C110 62 178 166 256 112 S408 72 488 118 S644 164 724 110 S880 68 962 116 S1098 162 1182 104" />
        <g className="tw-route-leaves">
          <path d="M202 106c-14-15-28-13-34 2 15 7 27 5 34-2Z" />
          <path d="M407 118c11-16 25-17 34-4-13 10-26 11-34 4Z" />
          <path d="M792 104c-12-15-26-14-34 0 14 9 26 8 34 0Z" />
          <path d="M1001 121c12-15 26-15 34-1-14 9-26 8-34 1Z" />
        </g>
      </svg>
      <svg className="tw-route-branch tw-route-branch--compact" viewBox="0 0 900 430" preserveAspectRatio="none">
        <path d="M22 112 C128 52 200 170 298 112 S500 54 598 112 S780 166 874 102 C910 160 842 218 742 220 S538 278 448 220 S250 164 158 224 S42 318 26 356 C154 404 252 312 350 356 S548 404 646 354 S798 316 876 360" />
        <g className="tw-route-leaves">
          <path d="M198 101c-15-15-30-12-36 4 16 7 29 4 36-4Z" />
          <path d="M688 211c13-17 29-18 38-3-15 10-29 11-38 3Z" />
          <path d="M248 349c-14-16-29-14-36 2 16 8 29 6 36-2Z" />
          <path d="M676 356c13-17 28-17 37-2-15 10-28 10-37 2Z" />
        </g>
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
            className="tw-routes-intro mx-auto text-center"
          >
            <span className="tw-routes-label font-body block uppercase" style={{ color: COLORS.gold }}>
              {ROUTES_INTRO.label}
            </span>
            <h2 className="tw-routes-title font-display leading-tight" style={{ color: COLORS.cream }}>
              {ROUTES_INTRO.titel}
            </h2>
            <p className="tw-routes-copy font-body mx-auto" style={{ color: COLORS.cream, opacity: 0.72 }}>
              {ROUTES_INTRO.p1}
            </p>
            <p className="tw-routes-copy font-body mx-auto" style={{ color: COLORS.cream, opacity: 0.72 }}>
              {ROUTES_INTRO.p2}
            </p>
          </motion.div>

          <div className="tw-route-grid-wrap relative">
            <RouteTakDesktop />
            <div className="tw-route-grid relative z-10 grid">
              {ROUTES.map((route, i) => (
                <motion.a
                  key={route.sleutel}
                  href={route.href}
                  initial={rustig ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={rustig ? undefined : { y: -3, transition: { duration: 0.18, delay: 0 } }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: rustig ? 0 : 0.08 + i * 0.045 }}
                  className="tw-route-card group relative flex flex-col items-center text-center"
                >
                  <span className="tw-route-icon-seal flex shrink-0 items-center justify-center" aria-hidden="true">
                    <RouteIcoon sleutel={route.sleutel} className="h-6 w-6" style={{ color: COLORS.forest }} dikte={1.45} />
                  </span>
                  <h3 className="tw-route-card-title font-display" style={{ color: COLORS.forest }}>
                    {route.titel}
                  </h3>
                  <p className="tw-route-card-copy font-body flex-1" style={{ color: COLORS.forest, opacity: 0.7 }}>
                    {route.resultaat}
                  </p>
                  <span className="tw-route-card-cta font-body inline-flex items-center gap-1.5 font-semibold" style={{ color: COLORS.forest }}>
                    Bekijk route
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
