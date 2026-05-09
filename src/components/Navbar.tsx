"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";

const links = [
  { label: "À propos", href: "#about" },
  { label: "Carte", href: "#menu" },
  { label: "Expérience", href: "#experience" },
  { label: "Visiter", href: "#visit" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(13,8,5,0)", "rgba(13,8,5,0.85)"]
  );
  const blur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);
  const border = useTransform(
    scrollY,
    [0, 100],
    ["rgba(201,163,90,0)", "rgba(201,163,90,0.15)"]
  );
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      style={{
        backgroundColor: bg,
        backdropFilter: blur,
        borderBottom: "1px solid",
        borderColor: border,
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <span className="font-display text-2xl tracking-tight text-cream">
            AGA <span className="italic text-gold">BABA</span>
          </span>
        </motion.a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="text-sm uppercase tracking-[0.2em] text-cream/80 hover:text-gold transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#visit"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-coffee-900 text-sm font-medium tracking-wide hover:bg-goldLight transition-colors"
        >
          Réserver une table
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cream"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden bg-coffee-900 border-t border-gold/15"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base uppercase tracking-[0.2em] text-cream/80 hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#visit"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center py-3 rounded-full bg-gold text-coffee-900 font-medium"
            >
              Réserver une table
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
