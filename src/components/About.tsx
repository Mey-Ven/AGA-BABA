"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-48 bg-coffee-900 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            01 — Notre histoire
          </span>
          <span className="h-px w-16 bg-gold/40" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Big quote */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.2rem,6vw,5.5rem)] leading-[1.05] tracking-tight">
              {[
                "Un café n'est pas",
                "juste un lieu — c'est",
                <span key="i" className="italic text-gold">
                  un sentiment.
                </span>,
              ].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  className="block text-cream"
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>

          {/* Right copy */}
          <div className="lg:col-span-5 lg:pt-12">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-cream/70 text-lg leading-relaxed mb-8"
            >
              Chez AGA BABA, nous honorons la tradition marocaine séculaire de
              se retrouver autour d'une tasse parfaitement versée. Chaque détail
              — des grains sélectionnés à la main au rituel lent de la
              préparation — est guidé par une conviction :{" "}
              <span className="text-gold">un bon café transforme la journée</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-6 mt-12"
            >
              {[
                { num: "12+", label: "Origines sélectionnées" },
                { num: "100%", label: "Torréfié sur place" },
                { num: "Daily", label: "Pâtisseries fraîches" },
                { num: "1", label: "Adresse à Casablanca" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="border-l border-gold/30 pl-4 py-2"
                >
                  <div className="font-display text-3xl text-gold">
                    {s.num}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-cream/50 mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Floating decorative elements */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-40 right-0 w-px h-40 bg-gradient-to-b from-transparent via-gold/30 to-transparent"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-1/4 w-2 h-2 rounded-full bg-gold/40"
        />
      </div>
    </section>
  );
}
