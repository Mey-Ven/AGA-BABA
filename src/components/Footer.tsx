"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-coffee-900 pt-24 md:pt-32 pb-12 overflow-hidden border-t border-gold/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Massive brand mark */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="font-display text-[clamp(4rem,18vw,16rem)] leading-[0.85] tracking-tight">
            <span className="block text-cream">AGA</span>
            <span className="block italic text-gold">BABA</span>
          </h2>
        </motion.div>

        {/* Links row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-gold/10">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
              Visiter
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Casablanca, Maroc
              <br />
              Tous les jours · 7h30 — 23h00
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
              Explorer
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-cream/70 hover:text-gold transition-colors">
                  À propos
                </a>
              </li>
              <li>
                <a href="#menu" className="text-cream/70 hover:text-gold transition-colors">
                  Carte
                </a>
              </li>
              <li>
                <a href="#experience" className="text-cream/70 hover:text-gold transition-colors">
                  Expérience
                </a>
              </li>
              <li>
                <a href="#visit" className="text-cream/70 hover:text-gold transition-colors">
                  Visiter
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
              Suivre
            </div>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-coffee-900 hover:border-gold transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-coffee-900 hover:border-gold transition-all"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
              Newsletter
            </div>
            <p className="text-cream/60 text-xs leading-relaxed mb-3">
              Actualités saisonnières, sans spam.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="vous@email.com"
                className="flex-1 min-w-0 px-3 py-2 bg-coffee-800 border border-gold/20 rounded-l-full text-cream placeholder-cream/30 text-xs focus:outline-none focus:border-gold"
              />
              <button className="px-4 py-2 rounded-r-full bg-gold text-coffee-900 text-xs font-medium hover:bg-goldLight transition-colors whitespace-nowrap">
                Rejoindre
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cream/40">
            © {new Date().getFullYear()} AGA BABA · Tous droits réservés
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cream/40">
            Créé avec ✦ à Casablanca
          </p>
        </div>
      </div>
    </footer>
  );
}
