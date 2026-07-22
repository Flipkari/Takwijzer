"use client";

import { useEffect, useId, useState } from "react";
import { COLORS } from "@/design/tokens";
import LogoTakwijzer from "@/components/LogoTakwijzer";

const MOBIEL_LINKS = [
  { href: "/#routes", label: "Routes" },
  { href: "/#hoe-het-werkt", label: "Hoe het werkt" },
  { href: "/#faq", label: "Veelgestelde vragen" },
  { href: "/#routekiezer", label: "Ontdek jouw route" },
];

/** Gedeelde navigatie, met een ruimere desktopvariant voor de homepage. */
export default function Navigatie({ desktopHome = false }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      className={`relative mx-auto flex items-center justify-between px-6 pt-[26px] md:px-10 lg:pt-4 ${
        desktopHome ? "tw-desktop-header" : "max-w-6xl"
      }`}
      style={{ isolation: "isolate" }}
    >
      <a
        href="/"
        aria-label="Takwijzer home"
        className={`flex h-6 items-center text-xl lg:h-10 ${desktopHome ? "tw-desktop-logo lg:text-[1.9rem]" : ""}`}
      >
        <LogoTakwijzer />
      </a>

      <nav
        aria-label="Hoofdnavigatie"
        className={`hidden items-center font-body md:flex ${desktopHome ? "tw-desktop-nav lg:ml-auto lg:gap-10 lg:text-sm" : "gap-8 text-sm"}`}
        style={{ color: COLORS.forest }}
      >
        <a href="/#routes" className="opacity-80 transition-opacity hover:opacity-100">Routes</a>
        <a href="/#hoe-het-werkt" className="opacity-80 transition-opacity hover:opacity-100">Hoe het werkt</a>
        <a href="/#faq" className="opacity-80 transition-opacity hover:opacity-100">Veelgestelde vragen</a>
      </nav>

      {desktopHome && (
        <a
          href="#routekiezer"
          className="tw-desktop-header-cta ml-8 hidden items-center gap-3.5 rounded-full px-6 py-3 font-body text-sm font-medium transition-transform hover:scale-[1.02] lg:inline-flex"
          style={{ backgroundColor: COLORS.forest, color: COLORS.cream }}
        >
          Ontdek jouw route
          <span aria-hidden="true" className="text-xl leading-none">→</span>
        </a>
      )}

      <button
        type="button"
        aria-label={open ? "Menu sluiten" : "Menu openen"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-10 w-10 shrink-0 items-center justify-center md:hidden"
      >
        <span aria-hidden="true" className="relative block h-4 w-5">
          <span
            className="absolute left-0 top-0 h-0.5 w-5"
            style={{ backgroundColor: COLORS.forest, transform: open ? "translateY(7px) rotate(45deg)" : "none" }}
          />
          <span
            className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2"
            style={{ backgroundColor: COLORS.forest, opacity: open ? 0 : 1 }}
          />
          <span
            className="absolute left-0 bottom-0 h-0.5 w-5"
            style={{ backgroundColor: COLORS.forest, transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }}
          />
        </span>
      </button>

      {open && (
        <nav
          id={menuId}
          aria-label="Mobiele navigatie"
          className="absolute left-0 right-0 top-full z-20 mx-6 mt-2 flex flex-col rounded-2xl border font-body text-base md:hidden"
          style={{ backgroundColor: COLORS.cream, borderColor: "rgba(26,46,26,0.12)", color: COLORS.forest }}
        >
          {MOBIEL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-6 py-4 border-b last:border-b-0"
              style={{ borderColor: "rgba(26,46,26,0.08)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
