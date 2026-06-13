"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "link" | "text";

/**
 * Eigen cursor: een kleine forest-groene punt met een vertraagde ring.
 * - boven klikbare elementen ([data-cursor="link"], a, button) → ring groeit, vult goud
 * - boven tekst ([data-cursor="text"]) → ring wordt een pil-vorm
 * Verschijnt alleen op apparaten met een fijne aanwijzer (geen touch).
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  // Kleine punt volgt direct; ring volgt met veerlag.
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);
  const ringX = useSpring(dotX, { stiffness: 350, damping: 28, mass: 0.4 });
  const ringY = useSpring(dotY, { stiffness: 350, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="link"]'
      );
      const text = target?.closest('[data-cursor="text"]');
      if (interactive) setMode("link");
      else if (text) setMode("text");
      else setMode("default");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor-active");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s" }}
    >
      {/* Volgende ring */}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="rounded-full border"
          animate={{
            width: mode === "link" ? 48 : mode === "text" ? 46 : 32,
            height: mode === "link" ? 48 : mode === "text" ? 14 : 32,
            backgroundColor:
              mode === "link" ? "rgba(200,145,58,0.22)" : "rgba(200,145,58,0)",
            borderColor:
              mode === "link" ? "rgba(200,145,58,0.9)" : "rgba(122,158,126,0.8)",
            borderRadius: mode === "text" ? 8 : 999,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{ transform: "translate(-50%, -50%)" }}
        />
      </motion.div>

      {/* Directe punt */}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: dotX, y: dotY }}
      >
        <motion.div
          className="rounded-full bg-sage"
          animate={{ scale: mode === "link" ? 0 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            width: 10,
            height: 10,
            transform: "translate(-50%, -50%)",
          }}
        />
      </motion.div>
    </div>
  );
}
