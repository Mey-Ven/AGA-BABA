"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80",
    label: "Le bar",
    span: "lg:col-span-2 lg:row-span-2",
    h: "h-[320px] sm:h-[420px] lg:h-[640px]",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
    label: "Rituel espresso",
    span: "",
    h: "h-[240px] sm:h-[300px]",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=80",
    label: "Art latte",
    span: "",
    h: "h-[240px] sm:h-[300px]",
  },
  {
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&q=80",
    label: "La salle",
    span: "lg:col-span-2",
    h: "h-[240px] sm:h-[300px]",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80",
    label: "Grains fraîchement torréfiés",
    span: "",
    h: "h-[240px] sm:h-[300px]",
  },
  {
    src: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=900&q=80",
    label: "Pâtisseries",
    span: "",
    h: "h-[240px] sm:h-[300px]",
  },
];

function ParallaxImage({
  photo,
  i,
}: {
  photo: (typeof photos)[number];
  i: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: i * 0.05 }}
      className={`group relative overflow-hidden rounded-2xl bg-coffee-800 ${photo.span} ${photo.h}`}
    >
      <motion.div
        style={{ y }}
        className="absolute inset-0 -inset-y-[10%] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${photo.src})` }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
      <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between">
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-cream/80">
          {String(i + 1).padStart(2, "0")} · {photo.label}
        </span>
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gold/0 group-hover:bg-gold transition-colors flex items-center justify-center text-coffee-900">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </span>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section className="relative py-24 md:py-48 bg-coffee-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            04 — En images
          </span>
          <span className="h-px w-16 bg-gold/40" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.05] text-cream mb-12 md:mb-16 max-w-3xl"
        >
          Un aperçu <span className="italic text-gold">de l'intérieur</span>.
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {photos.map((p, i) => (
            <ParallaxImage key={i} photo={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
