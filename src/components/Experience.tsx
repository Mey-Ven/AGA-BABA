"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Coffee, Croissant, Music, Wifi } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Bar à Café Lent",
    text: "Regardez votre café se préparer devant vous — pour-over, syphon et rituels marocains traditionnels.",
  },
  {
    icon: Croissant,
    title: "Pâtisseries du Jour",
    text: "Croissants feuilletés à la main, msemen et douceurs saisonnières cuits chaque matin.",
  },
  {
    icon: Music,
    title: "Ambiance Soignée",
    text: "Lumière chaleureuse, sélections vinyle et une bande-son qui transforme les minutes en souvenirs.",
  },
  {
    icon: Wifi,
    title: "Un Lieu pour Rester",
    text: "Wi-Fi rapide, fauteuils profonds et prises à chaque table — travaillez, lisez ou flânez simplement.",
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-24 md:py-48 bg-coffee-800 overflow-hidden"
    >
      {/* Decorative parallax words */}
      <motion.div
        style={{ x: xLeft }}
        className="pointer-events-none select-none absolute -top-10 -left-10 font-display italic text-[10rem] md:text-[18rem] text-stroke-cream opacity-10 leading-none"
      >
        savourer
      </motion.div>
      <motion.div
        style={{ x: xRight }}
        className="pointer-events-none select-none absolute -bottom-10 -right-10 font-display italic text-[10rem] md:text-[18rem] text-stroke opacity-10 leading-none"
      >
        s'attarder
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            03 — L'expérience
          </span>
          <span className="h-px w-16 bg-gold/40" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.05] text-cream"
          >
            Plus qu'un café.
            <br />
            <span className="italic text-gold">Tout un monde.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-cream/70 text-lg leading-relaxed lg:pt-8"
          >
            Nous avons créé AGA BABA comme un troisième lieu — entre la maison
            et le travail, où le temps s'adoucit, les conversations s'approfondissent
            et une seule tasse devient le meilleur moment de la journée.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative p-6 md:p-8 rounded-2xl bg-coffee-700/40 border border-gold/10 hover:border-gold/40 transition-colors backdrop-blur-sm"
            >
              <div className="mb-5 inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-coffee-900 transition-colors">
                <f.icon size={22} />
              </div>
              <h3 className="font-display text-xl md:text-2xl text-cream mb-3">
                {f.title}
              </h3>
              <p className="text-cream/60 text-sm leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
