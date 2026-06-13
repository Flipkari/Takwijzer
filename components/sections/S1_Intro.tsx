"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useAnimate,
  useScroll,
  useTransform,
  useReducedMotion,
  stagger,
} from "framer-motion";
import {
  TRUNK_PATH,
  TREE_BRANCHES,
  LEAF_OFFSETS,
} from "@/components/ui/TreeSVG";

const TITLE = "TAKWIJZER".split("");

export default function S1_Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const [gateOpen, setGateOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  // Scroll-gestuurde transformaties: boom schaalt en stijgt, tekst vervaagt.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const treeScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const treeY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);
  const leafBg = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const leafFg = useTransform(scrollYProgress, [0, 1], [0, -320]);

  useEffect(() => {
    const sequence = async () => {
      if (reduce) {
        // Toon alles direct, geen orkestratie.
        await animate("#seed", { opacity: 0.25, scale: 1, y: 0 }, { duration: 0 });
        await animate("path.s1-trunk", { pathLength: 1, opacity: 1 }, { duration: 0 });
        await animate("path.s1-branch", { pathLength: 1, opacity: 1 }, { duration: 0 });
        await animate(".s1-leaf", { scale: 1, opacity: 0.95 }, { duration: 0 });
        await animate(".s1-dot", { scale: 1, opacity: 1 }, { duration: 0 });
        await animate(".s1-letter", { y: 0, opacity: 1 }, { duration: 0 });
        await animate("#s1-tagline", { y: 0, opacity: 1 }, { duration: 0 });
        await animate("#s1-scroll", { opacity: 1 }, { duration: 0 });
        setGateOpen(true);
        return;
      }

      setGateOpen(true);

      // 0.3s — zaadje valt met veerfysica naar de bodem van de stam.
      await animate(
        "#seed",
        { y: [-560, 0], opacity: [0, 1] },
        { type: "spring", stiffness: 110, damping: 12, delay: 0.3 }
      );

      // 0.8s — zaadje pulseert.
      await animate("#seed", { scale: [1, 1.4, 1] }, { duration: 0.4, ease: "easeInOut" });

      // 1.0s — stam en takken tekenen zichzelf.
      animate("#seed", { opacity: 0.3 }, { duration: 1.2 });
      animate("path.s1-trunk", { pathLength: 1, opacity: 1 }, { duration: 1.1, ease: "easeInOut" });
      await animate(
        "path.s1-branch",
        { pathLength: 1, opacity: 1 },
        { duration: 1.2, delay: stagger(0.08, { startDelay: 0.4 }), ease: "easeInOut" }
      );

      // 2.4s — bladclusters verschijnen.
      animate(
        ".s1-leaf",
        { scale: [0, 1], opacity: [0, 0.95] },
        { duration: 0.5, delay: stagger(0.025) }
      );
      animate(".s1-dot", { scale: [0, 1], opacity: [0, 1] }, { duration: 0.4, delay: stagger(0.03) });

      // 2.8s — "TAKWIJZER" letter voor letter.
      await animate(
        ".s1-letter",
        { y: [40, 0], opacity: [0, 1] },
        { duration: 0.5, delay: stagger(0.04), ease: [0.22, 1, 0.36, 1] }
      );

      // 3.2s — tagline schuift omhoog.
      await animate(
        "#s1-tagline",
        { y: [20, 0], opacity: [0, 1] },
        { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
      );

      // 3.6s — scroll-indicator pulseert.
      animate("#s1-scroll", { opacity: [0, 1] }, { duration: 0.6 });
    };

    sequence();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-forest"
    >
      {/* Laad-gate: zwart scherm dat de scène onthult. */}
      <AnimatePresence>
        {!gateOpen && (
          <motion.div
            className="absolute inset-0 z-30 bg-black"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>

      <div ref={scope} className="absolute inset-0">
        {/* Parallax-bladlagen */}
        <motion.div style={{ y: leafBg }} className="absolute inset-0">
          {[18, 70, 84].map((l, i) => (
            <span
              key={`bg-${i}`}
              className="absolute h-3 w-3 rounded-full bg-sage/20"
              style={{ left: `${l}%`, top: `${20 + i * 18}%` }}
            />
          ))}
        </motion.div>

        {/* Boom */}
        <motion.div
          style={{ scale: treeScale, y: treeY }}
          className="absolute inset-0 flex items-end justify-center"
        >
          <svg
            viewBox="0 0 400 540"
            className="h-[88%] w-auto"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              {/* Stam: donker en stevig bij de basis, lichter naar boven. */}
              <linearGradient id="s1-trunkGrad" x1="0.5" y1="1" x2="0.5" y2="0">
                <stop offset="0%" stopColor="#2F4A33" />
                <stop offset="60%" stopColor="#5E8062" />
                <stop offset="100%" stopColor="#7A9E7E" />
              </linearGradient>
              {/* Takken: zacht verloop voor volume. */}
              <linearGradient id="s1-branchGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#5E8062" />
                <stop offset="100%" stopColor="#9DBBA0" />
              </linearGradient>
              {/* Blad: lichtinval linksboven, schaduw rechtsonder. */}
              <radialGradient id="s1-leafGrad" cx="38%" cy="32%" r="78%">
                <stop offset="0%" stopColor="#AFCAB1" />
                <stop offset="55%" stopColor="#7A9E7E" />
                <stop offset="100%" stopColor="#4E6D52" />
              </radialGradient>
              {/* Gouden vrucht: warme, dimensionale glans. */}
              <radialGradient id="s1-fruitGrad" cx="36%" cy="30%" r="78%">
                <stop offset="0%" stopColor="#F1D690" />
                <stop offset="45%" stopColor="#C8913A" />
                <stop offset="100%" stopColor="#996A26" />
              </radialGradient>
              {/* Zachte slagschaduw voor diepte (Stripe/Apple-stijl). */}
              <filter
                id="s1-treeShadow"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feDropShadow
                  dx="0"
                  dy="3"
                  stdDeviation="4"
                  floodColor="#0A130A"
                  floodOpacity="0.45"
                />
              </filter>
            </defs>

            {/* Grond-schaduw die de boom verankert. */}
            <ellipse
              cx={200}
              cy={526}
              rx={58}
              ry={7}
              fill="#0A130A"
              opacity={0.4}
              style={{ filter: "blur(5px)" }}
            />

            {/* Boom-silhouet met zachte diepte. */}
            <g filter="url(#s1-treeShadow)">
              {/* Zaadje (valt en wordt de basis van de stam) */}
              <motion.circle
                id="seed"
                cx={200}
                cy={520}
                r={9}
                fill="url(#s1-fruitGrad)"
                initial={{ opacity: 0 }}
                style={{
                  transformOrigin: "200px 520px",
                  filter: "drop-shadow(0 0 7px rgba(200,145,58,0.85))",
                }}
              />

              {/* Stam */}
              <motion.path
                className="s1-trunk"
                d={TRUNK_PATH}
                stroke="url(#s1-trunkGrad)"
                strokeWidth={10}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
              />

              {/* Takken + bladeren + vruchten */}
              {TREE_BRANCHES.map((b) => {
                const active = hovered === b.index;
                const origin = `${b.tip[0]}px ${b.tip[1]}px`;
                return (
                  <g
                    key={b.index}
                    onMouseEnter={() => setHovered(b.index)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ cursor: "pointer" }}
                  >
                    <motion.path
                      className="s1-branch tree-branch"
                      d={b.d}
                      stroke={active ? "#C8913A" : "url(#s1-branchGrad)"}
                      strokeWidth={active ? 5 : 3.5}
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      style={{
                        filter: active
                          ? "drop-shadow(0 0 6px rgba(200,145,58,0.6))"
                          : "none",
                      }}
                    />

                    {/* Bladcluster — wiegt zachtjes heen en weer. */}
                    <motion.g
                      style={{ transformOrigin: origin }}
                      animate={
                        reduce ? undefined : { rotate: [-2.4, 2.4, -2.4] }
                      }
                      transition={{
                        duration: 4.5 + (b.index % 4) * 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: b.index * 0.25,
                      }}
                    >
                      {LEAF_OFFSETS.map(([dx, dy, r], li) => (
                        <motion.circle
                          key={li}
                          className="s1-leaf"
                          cx={b.tip[0] + dx}
                          cy={b.tip[1] + dy}
                          r={r + 1.5}
                          fill={active ? "#C8913A" : "url(#s1-leafGrad)"}
                          initial={{ scale: 0, opacity: 0 }}
                          style={{
                            transformOrigin: `${b.tip[0] + dx}px ${
                              b.tip[1] + dy
                            }px`,
                          }}
                        />
                      ))}
                    </motion.g>

                    {/* Gouden vrucht — ademt zachtjes, met glanspunt. */}
                    <motion.g
                      style={{ transformOrigin: origin }}
                      animate={
                        reduce ? undefined : { scale: [1, 1.09, 1] }
                      }
                      transition={{
                        duration: 3.4 + (b.index % 3) * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.4 + b.index * 0.2,
                      }}
                    >
                      <motion.circle
                        className="s1-dot"
                        cx={b.tip[0]}
                        cy={b.tip[1]}
                        r={5}
                        fill="url(#s1-fruitGrad)"
                        initial={{ scale: 0, opacity: 0 }}
                        style={{
                          transformOrigin: origin,
                          filter: "drop-shadow(0 1px 3px rgba(120,80,20,0.5))",
                        }}
                      />
                      <motion.circle
                        className="s1-dot"
                        cx={b.tip[0] - 1.6}
                        cy={b.tip[1] - 1.8}
                        r={1.6}
                        fill="#FFFFFF"
                        fillOpacity={0.6}
                        initial={{ scale: 0, opacity: 0 }}
                        style={{
                          transformOrigin: `${b.tip[0] - 1.6}px ${
                            b.tip[1] - 1.8
                          }px`,
                        }}
                      />
                    </motion.g>
                  </g>
                );
              })}
            </g>

            {/* Labels (zonder schaduw, scherp leesbaar) */}
            {TREE_BRANCHES.map((b) => {
              const active = hovered === b.index;
              return (
                <text
                  key={`label-${b.index}`}
                  x={b.tip[0] + (b.tip[0] < 200 ? -10 : 10)}
                  y={b.tip[1] - 14}
                  textAnchor={b.tip[0] < 200 ? "end" : "start"}
                  fontSize={13}
                  fontWeight={600}
                  fill="#F5F2EB"
                  style={{
                    opacity: active ? 1 : 0,
                    transition: "opacity 0.3s ease",
                    pointerEvents: "none",
                  }}
                >
                  {b.label}
                </text>
              );
            })}
          </svg>
        </motion.div>

        {/* Voorgrond-bladeren (snellere parallax) */}
        <motion.div style={{ y: leafFg }} className="absolute inset-0">
          {[10, 30, 88, 60].map((l, i) => (
            <span
              key={`fg-${i}`}
              className="absolute h-4 w-4 rounded-full bg-gold/20"
              style={{ left: `${l}%`, top: `${30 + i * 15}%` }}
            />
          ))}
        </motion.div>

        {/* Titel + tagline */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="pointer-events-none absolute inset-x-0 top-[16%] z-20 flex flex-col items-center text-center"
        >
          <h1 className="flex font-playfair text-[15vw] font-bold leading-none tracking-tight text-cream md:text-[9rem]">
            {TITLE.map((ch, i) => (
              <motion.span
                key={i}
                className="s1-letter inline-block"
                initial={{ opacity: 0, y: 40 }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>
          <motion.p
            id="s1-tagline"
            className="mt-4 max-w-md px-6 font-inter text-base text-cream/70 md:text-lg"
            initial={{ opacity: 0, y: 20 }}
          >
            Van wortels naar vruchten — vind jouw tak naar online inkomen.
          </motion.p>
        </motion.div>

        {/* Scroll-indicator */}
        <motion.div
          id="s1-scroll"
          initial={{ opacity: 0 }}
          className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2"
        >
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-cream/50">
            Scroll
          </span>
          <motion.span
            className="flex h-10 w-6 items-start justify-center rounded-full border border-cream/30 p-1"
            animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              className="h-2 w-1 rounded-full bg-gold"
              animate={reduce ? undefined : { y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
