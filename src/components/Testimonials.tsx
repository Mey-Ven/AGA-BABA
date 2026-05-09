"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Yasmine K.",
    role: "Casablancaise",
    text: "J'ai trouvé mon rituel du matin. Le Latte au Miel est incomparable — et le personnel se souvient de votre prénom dès la deuxième visite.",
    rating: 5,
  },
  {
    name: "Tariq B.",
    role: "Architecte",
    text: "Entrer chez AGA BABA, c'est pénétrer dans un monde tranquille. Chaque détail est intentionnel. Mon nouveau bureau.",
    rating: 5,
  },
  {
    name: "Sofia M.",
    role: "En visite de Paris",
    text: "Vraiment la meilleure expérience café que j'ai vécue au Maroc. Le pour-over rivalise avec n'importe quoi à Paris. Ça vaut le voyage à lui seul.",
    rating: 5,
  },
  {
    name: "Karim O.",
    role: "Écrivain",
    text: "J'ai écrit la moitié d'un roman ici. Le Wi-Fi est rapide, le café est de la poésie, et personne ne vous presse. Un vrai sanctuaire.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-48 bg-gradient-to-b from-coffee-900 to-coffee-800 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            05 — Nos habitués
          </span>
          <span className="h-px w-16 bg-gold/40" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.05] text-cream mb-14 md:mb-16 max-w-3xl"
        >
          Ce que disent nos{" "}
          <span className="italic text-gold">habitués</span>.
        </motion.h2>

        {/* Ligne swipeable — scroll horizontal sur mobile, grille sur desktop */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide">
          <div className="flex gap-5 lg:grid lg:grid-cols-2 lg:gap-8 lg:w-full">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative p-7 md:p-10 rounded-3xl bg-coffee-700/30 border border-gold/10 backdrop-blur-sm flex-shrink-0 w-[78vw] sm:w-[60vw] lg:w-auto"
              >
                {/* Quote mark */}
                <div className="absolute -top-2 -left-2 font-display text-7xl text-gold/30 leading-none select-none">
                  &ldquo;
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} size={16} className="fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-cream/80 text-base md:text-lg leading-relaxed mb-8 font-display italic">
                  {r.text}
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-medium">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-cream text-sm font-medium">{r.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50">
                      {r.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-14 md:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-5 sm:px-6 py-3 rounded-full bg-coffee-700/40 border border-gold/10">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </div>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-cream/70">
              Note 4.9 · Des centaines d'habitués satisfaits
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
