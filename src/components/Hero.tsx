"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, Suspense } from "react";
import dynamic from "next/dynamic";

const CoffeeScene = dynamic(() => import("./CoffeeScene"), { ssr: false });

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden bg-coffee-900"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-coffee-400/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gold/10 blur-[100px]" />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 vignette pointer-events-none -z-10" />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 pt-28 sm:pt-36 lg:pt-40 pb-16 min-h-screen flex flex-col"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-6 sm:mb-8"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            Casablanca · Préparé chaque jour
          </span>
        </motion.div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-12 items-center flex-1">
          {/* 3D Cup — above text on mobile, right column on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative w-full h-[240px] sm:h-[320px] lg:h-[600px] order-first lg:order-last"
          >
            <Suspense fallback={null}>
              <CoffeeScene />
            </Suspense>
            {/* Bottom fade to blend with section */}
            <div className="absolute inset-x-0 bottom-0 h-16 lg:h-24 bg-gradient-to-t from-coffee-900 to-transparent pointer-events-none" />
          </motion.div>

          {/* Left: Title */}
          <div className="order-last lg:order-first">
            <h1 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="block text-cream"
              >
                Infusé
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="block italic text-gold"
              >
                avec âme.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="block text-stroke font-light"
              >
                Servi lentement.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-6 sm:mt-8 max-w-md text-cream/70 text-base sm:text-lg leading-relaxed"
            >
              Un sanctuaire au cœur de Casablanca où chaque grain est torréfié
              avec intention, chaque versée est un rituel, et chaque invité
              repart un peu{" "}
              <span className="text-gold">plus riche</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#menu"
                className="group relative inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-gold text-coffee-900 font-medium tracking-wide overflow-hidden glow-gold text-sm sm:text-base"
              >
                <span className="relative z-10">Découvrir la carte</span>
                <svg
                  className="relative z-10 transition-transform group-hover:translate-x-1"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#visit"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors text-sm sm:text-base"
              >
                Nous trouver
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex items-center gap-3 mt-6 sm:mt-8"
        >
          <div className="relative h-12 w-px overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gold"
            />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cream/50">
            Défiler pour découvrir
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
