"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Landmark, Swords, Trophy } from "lucide-react";

// 3 dates marquantes pour donner envie d'en savoir plus (page /histoire)
const FACTS = [
  {
    icon: Landmark,
    title: "≈ 2000 av. J.-C.",
    text: "Des fresques égyptiennes de Beni Hassan représentent déjà des duels de bras.",
  },
  {
    icon: Swords,
    title: "1952",
    text: "À Petaluma (Californie), le bras de fer devient un sport organisé… avant de conquérir l'Europe.",
  },
  {
    icon: Trophy,
    title: "Aujourd'hui",
    text: "En France, la discipline est structurée autour des championnats nationaux de la FFForce.",
  },
];

/** Bandeau « Histoire du bras de fer » sur l'accueil (fond ducal sombre). */
export function HistoryTeaser() {
  return (
    <section className="section-pad relative overflow-hidden bg-hero-gradient text-parchemin">
      <div aria-hidden className="absolute inset-0 pattern-royal opacity-40" />

      <div className="container-site relative">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Patrimoine du duel
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl">
            L&apos;épopée du <span className="text-gradient-gold">bras de fer</span>{" "}
            en France
          </h2>
          <p className="mt-5 leading-relaxed text-parchemin/80">
            Du comptoir de bistrot aux championnats nationaux, le bras de fer
            est un sport populaire ancré dans la culture française.
            L&apos;Ordre des Ducs perpétue cette tradition à sa façon : avec
            passion, fair-play et une pointe de bravade.
          </p>
          <Link href="/histoire" className="btn-gold mt-8">
            Plonger dans l&apos;histoire <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FACTS.map((fact, i) => (
            <motion.div
              key={fact.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-gold-500/25 bg-nuit-900/60 p-6 backdrop-blur"
            >
              <fact.icon className="h-7 w-7 text-gold-400" aria-hidden />
              <p className="mt-3 font-display text-xl text-gold-300">
                {fact.title}
              </p>
              <p className="mt-2 text-sm text-parchemin/70">{fact.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
