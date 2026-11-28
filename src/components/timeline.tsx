"use client";

import { motion } from "framer-motion";

export type TimelineItem = {
  year: string;
  title: string;
  text: string;
};

/**
 * Timeline verticale réutilisable :
 * - mobile : ligne à gauche, items empilés
 * - desktop : ligne centrale, items alternés gauche/droite
 * Utilisée pour l'histoire de l'asso ET celle du bras de fer.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative mx-auto max-w-3xl">
      {/* Ligne verticale dorée */}
      <div
        aria-hidden
        className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold-500/60 to-transparent md:left-1/2"
      />

      {items.map((item, i) => (
        <motion.li
          key={`${item.year}-${item.title}`}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.05 * (i % 2) }}
          className={`relative mb-10 pl-14 md:w-1/2 md:pl-0 ${
            i % 2 === 0 ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"
          }`}
        >
          {/* Pastille dorée sur la ligne */}
          <span
            aria-hidden
            className="absolute left-5 top-1 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2"
          >
            <span className="h-3 w-3 rounded-full bg-gold-500 ring-4 ring-gold-500/25" />
          </span>

          <span className="chip bg-gold-500/15 text-gold-700 ring-1 ring-gold-500/40 dark:text-gold-300">
            {item.year}
          </span>
          <h3 className="mt-2 font-display text-xl">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed opacity-75">{item.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
