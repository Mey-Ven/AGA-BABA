"use client";

const items = [
  "Café de Spécialité",
  "Pâtisseries Artisanales",
  "Infusion Lente",
  "Origine Unique",
  "Âme Marocaine",
  "Préparé Chaque Jour",
];

export default function Marquee() {
  return (
    <section className="relative py-10 sm:py-12 border-y border-gold/10 overflow-hidden bg-coffee-900">
      <div className="marquee-track gap-16 whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-display text-4xl sm:text-5xl md:text-7xl italic text-cream/30 flex items-center gap-16"
          >
            {item}
            <span className="text-gold not-italic text-2xl sm:text-3xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
