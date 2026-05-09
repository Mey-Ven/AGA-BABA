"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

export default function Visit() {
  return (
    <section
      id="visit"
      className="relative py-24 md:py-48 bg-coffee-800 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            06 — Nous trouver
          </span>
          <span className="h-px w-16 bg-gold/40" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: copy + info */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.05] text-cream mb-8"
            >
              Venez nous <span className="italic text-gold">trouver</span>.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-cream/70 text-lg leading-relaxed mb-12"
            >
              Niché au cœur de Casablanca. Entrez pour une tasse tranquille, ou
              réservez votre place pour un après-midi au calme.
            </motion.p>

            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  label: "Adresse",
                  text: "Casablanca, Maroc",
                  link: "https://maps.app.goo.gl/YboSfSiQJfS2Vpu48",
                },
                {
                  icon: Clock,
                  label: "Horaires",
                  text: "Tous les jours · 7h30 — 23h00",
                },
                {
                  icon: Phone,
                  label: "Réserver",
                  text: "+212 (0) 5XX XXX XXX",
                  link: "tel:+212",
                },
                {
                  icon: Instagram,
                  label: "Suivre",
                  text: "@agababa.casa",
                  link: "https://instagram.com",
                },
              ].map((item, i) => {
                const Wrapper = item.link ? "a" : "div";
                const props: any = item.link
                  ? { href: item.link, target: "_blank", rel: "noreferrer" }
                  : {};
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <Wrapper
                      {...props}
                      className="flex items-start gap-4 group cursor-pointer"
                    >
                      <div className="mt-1 inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-coffee-900 transition-colors flex-shrink-0">
                        <item.icon size={16} />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cream/50 mb-1">
                          {item.label}
                        </div>
                        <div className="text-cream group-hover:text-gold transition-colors">
                          {item.text}
                        </div>
                      </div>
                    </Wrapper>
                  </motion.div>
                );
              })}
            </div>

            {/* Big CTA */}
            <motion.a
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              href="https://maps.app.goo.gl/YboSfSiQJfS2Vpu48"
              target="_blank"
              rel="noreferrer"
              className="mt-12 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold text-coffee-900 font-medium tracking-wide glow-gold hover:bg-goldLight transition-colors"
            >
              Ouvrir dans Google Maps
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </motion.a>
          </div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 relative h-[320px] sm:h-[420px] lg:h-[600px] rounded-3xl overflow-hidden border border-gold/20"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.9!2d-7.6594965!3d33.4651011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda62f0059f48fef%3A0x2cb62ac1ab077be4!2sAGA%20BABA!5e0!3m2!1sfr!2sma!4v1700000000000"
              className="w-full h-full grayscale contrast-125 brightness-90 sepia-[0.3]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 ring-1 ring-gold/30 rounded-3xl pointer-events-none" />
            <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-coffee-900/80 backdrop-blur-sm border border-gold/20 font-mono text-xs uppercase tracking-[0.2em] text-gold">
              ✦ AGA BABA · Casa
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
