"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fields } from "@/data/fields";

const navLinks = [
  { href: "/#vakgebieden", label: "Vakgebieden" },
  { href: "/#hoe-het-werkt", label: "Hoe het werkt" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        initial={false}
        animate={{
          paddingTop: scrolled ? 10 : 18,
          paddingBottom: scrolled ? 10 : 18,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "container-page flex items-center justify-between transition-colors duration-500",
          scrolled
            ? "mt-3 rounded-full border border-forest/10 bg-cream/80 shadow-soft backdrop-blur-md"
            : "mt-0 border border-transparent bg-transparent"
        )}
        style={{ maxWidth: scrolled ? "72rem" : "80rem" }}
      >
        <Link
          href="/"
          className="focus-ring flex items-center gap-2.5 rounded-full"
          aria-label="Takwijzer home"
        >
          <Logo className="h-8 w-8" />
          <span className="text-lg font-bold tracking-tight text-forest">
            Takwijzer
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="focus-ring group relative rounded text-sm font-medium text-forest/80 transition-colors hover:text-forest"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-amber transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            href="/#vakgebieden"
            className="focus-ring inline-flex items-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-forest/90 hover:-translate-y-0.5"
          >
            Ontdek jouw richting
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="focus-ring -mr-1 flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
          aria-expanded={menuOpen}
        >
          <div className="relative h-4 w-5">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 bg-forest transition-all duration-300",
                menuOpen ? "top-1.5 rotate-45" : "top-0"
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1.5 h-0.5 w-5 bg-forest transition-all duration-300",
                menuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 bg-forest transition-all duration-300",
                menuOpen ? "top-1.5 -rotate-45" : "top-3"
              )}
            />
          </div>
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="container-page md:hidden"
          >
            <div className="mt-3 rounded-3xl border border-forest/10 bg-cream/95 p-6 shadow-soft-lg backdrop-blur-md">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-2xl px-4 py-3 text-base font-medium text-forest/80 transition-colors hover:bg-forest/5 hover:text-forest"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="my-4 h-px w-full bg-forest/10" />
              <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-widest text-sage-dark">
                Vakgebieden
              </p>
              <ul className="grid grid-cols-2 gap-1">
                {fields.map((f) => (
                  <li key={f.slug}>
                    <Link
                      href={`/vakgebieden/${f.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-xl px-4 py-2 text-sm text-forest/70 transition-colors hover:bg-forest/5 hover:text-forest"
                    >
                      {f.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/#vakgebieden"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream"
              >
                Ontdek jouw richting
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 29V14"
        stroke="#1A2E1A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 18c-2.4-2-5-2.2-7-1.4M16 15c2.2-2.2 4.8-2.6 6.8-1.8"
        stroke="#7A9E7E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="9" r="6.5" fill="#7A9E7E" />
      <circle cx="11.5" cy="12" r="4" fill="#1A2E1A" opacity="0.85" />
      <circle cx="21" cy="11.5" r="3.6" fill="#C8913A" />
    </svg>
  );
}
