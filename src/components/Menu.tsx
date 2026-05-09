"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { MouseEvent, useRef } from "react";

const menuItems = [
  {
    name: "Espresso Royale",
    desc: "Origine unique éthiopienne, extraction lente, servi avec chocolat noir.",
    price: "28 MAD",
    accent: "Corsé · Agrumes · Cacao noir",
    img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=900&q=80",
  },
  {
    name: "Café Maghrebi",
    desc: "Infusion traditionnelle épicée à la cardamome, cannelle et fleur d'oranger.",
    price: "32 MAD",
    accent: "Chaleureux · Floral · Aromatique",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
  },
  {
    name: "Cortado d'Or",
    desc: "Espresso maison, lait doucement chauffé, finition à la crème légère.",
    price: "35 MAD",
    accent: "Doux · Velouté · Équilibré",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900&q=80",
  },
  {
    name: "Pour-Over Atlas",
    desc: "V60 versé à la main avec notre sélection saisonnière de Yirgacheffe.",
    price: "40 MAD",
    accent: "Vif · Délicat · Miel",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
  },
  {
    name: "Latte au Miel",
    desc: "Espresso, lait d'avoine, miel marocain brut, mousse au sel de mer.",
    price: "38 MAD",
    accent: "Crémeux · Sucré · Délicat",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=80",
  },
  {
    name: "Cold Brew Casa",
    desc: "Infusion lente 16h, servi sur glace cristalline avec zeste d'agrumes.",
    price: "36 MAD",
    accent: "Frais · Désaltérant · Profond",
    img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&q=80",
  },
];

function TiltCard({
  item,
  index,
}: {
  item: (typeof menuItems)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className="group relative"
    >
      <div className="relative bg-coffee-800/60 border border-gold/10 rounded-3xl overflow-hidden backdrop-blur-sm">
        {/* Image */}
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{
              backgroundImage: `url(${item.img})`,
              transform: "translateZ(40px)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-coffee-900/40 to-transparent" />

          {/* Price badge */}
          <div
            style={{ transform: "translateZ(80px)" }}
            className="absolute top-4 right-4 px-4 py-2 rounded-full bg-gold text-coffee-900 text-sm font-medium"
          >
            {item.price}
          </div>
        </div>

        {/* Content */}
        <div
          className="p-5 md:p-7"
          style={{ transform: "translateZ(30px)" }}
        >
          <h3 className="font-display text-2xl md:text-3xl text-cream mb-2">
            {item.name}
          </h3>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold mb-3">
            {item.accent}
          </p>
          <p className="text-cream/60 text-sm leading-relaxed">{item.desc}</p>
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl ring-1 ring-gold/40" />
      </div>
    </motion.div>
  );
}

export default function Menu() {
  return (
    <section
      id="menu"
      className="relative py-24 md:py-48 bg-gradient-to-b from-coffee-900 to-coffee-800 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 md:mb-20 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
                02 — La carte
              </span>
              <span className="h-px w-16 bg-gold/40" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-[clamp(2.2rem,6vw,5rem)] leading-[1.05] text-cream"
            >
              Préparé avec <span className="italic text-gold">soin</span>,
              <br /> servi avec <span className="italic">âme</span>.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-sm text-cream/60 text-base leading-relaxed"
          >
            Chaque tasse de notre carte est construite autour d'un moment. Survolez pour les ressentir.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 perspective">
          {menuItems.map((item, i) => (
            <TiltCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
