"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { COLORS, SHAPE, FADE_IN } from "@/design/tokens";

/**
 * INHOUDSOPGAVE — het "in deze gids"-blok, mét les-gevoel:
 * terwijl je scrolt, licht het hoofdstuk op waar je nu bent.
 *
 * Gebruik:
 *   <Inhoudsopgave items={[{ id: "hoofdstuk-1", titel: "..." }, ...]} />
 * De id's moeten overeenkomen met de id's van de secties op de pagina.
 */
export default function Inhoudsopgave({ items = [] }) {
  const [actiefId, setActiefId] = useState(null);

  useEffect(() => {
    // IntersectionObserver = een ingebouwde browserfunctie die seint
    // wanneer een element in beeld komt. Zo weten we in welk hoofdstuk
    // de lezer zit, zonder de pagina te vertragen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiefId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <motion.div
      {...FADE_IN}
      className={`mt-12 p-7 ${SHAPE.radius}`}
      style={{ backgroundColor: COLORS.beige }}
    >
      <p
        className="font-body text-xs tracking-widest uppercase mb-4"
        style={{ color: COLORS.gold }}
      >
        In deze gids
      </p>
      <ol className="font-body space-y-3">
        {items.map((item, i) => {
          const actief = actiefId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="hover:underline inline-flex items-baseline gap-3 transition-colors"
                style={{
                  color: actief ? COLORS.gold : COLORS.forest,
                  fontWeight: actief ? 600 : 400,
                }}
              >
                <span className="font-display" style={{ color: COLORS.sage }}>
                  {i + 1}
                </span>
                {item.titel}
              </a>
            </li>
          );
        })}
      </ol>
    </motion.div>
  );
}
