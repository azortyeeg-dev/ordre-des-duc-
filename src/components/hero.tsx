"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarHeart, ChevronDown, Swords } from "lucide-react";
import { ASSO } from "@/lib/data";
import { ShieldLogo } from "./shield-logo";

// ============================================================
//  HÉROS — plein écran, parallaxe au scroll, logo animé
// ============================================================

export function Hero() {
  const { scrollY } = useScroll();
  const yDecor = useTransform(scrollY, [0, 800], [0, 200]);
  const fade = useTransform(scrollY, [0, 450], [1, 0]);

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-hero-gradient text-parchemin">
      {/* Décor en parallaxe : halos bordeaux/or + motif de tapisserie */}
      <motion.div style={{ y: yDecor }} aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-bordeaux-800/50 blur-3xl" />
        <div className="absolute right-[10%] top-[15%] h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute bottom-[10%] left-[8%] h-64 w-64 rounded-full bg-bordeaux-700/40 blur-3xl" />
        <div className="absolute inset-0 pattern-royal opacity-60" />
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="container-site relative z-10 flex flex-col items-center pb-20 pt-28 text-center"
      >
        {/* Écusson animé */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <ShieldLogo className="h-28 w-28 animate-float drop-shadow-[0_0_45px_rgba(212,164,38,0.45)] sm:h-36 sm:w-36" />
        </motion.div>

        {/* Badge ville / année */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300"
        >
          <Swords className="h-3.5 w-3.5" aria-hidden /> {ASSO.city} · Depuis{" "}
          {ASSO.founded}
        </motion.p>

        {/* Titre + slogan */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-5 font-display text-5xl leading-[1.05] sm:text-7xl"
        >
          L&apos;ORDRE <span className="text-gradient-gold">DES DUCS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-4 max-w-xl text-lg text-parchemin/80 sm:text-xl"
        >
          {ASSO.tagline}. Tournois de bras de fer, soirées légendaires et
          patrimoine bourguignon : bienvenue dans l&apos;association étudiante
          la plus panachée de Dijon.
        </motion.p>

        {/* Appels à l'action */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/rejoindre" className="btn-gold">
            Nous rejoindre <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/evenements"
            className="btn-outline !border-gold-500/50 !text-parchemin hover:!bg-gold-500/15"
          >
            <CalendarHeart className="h-4 w-4" aria-hidden /> Découvrir nos
            événements
          </Link>
        </motion.div>
      </motion.div>

      {/* Indicateur de scroll */}
      <motion.div
        style={{ opacity: fade }}
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gold-400"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ChevronDown className="h-7 w-7" />
        </motion.div>
      </motion.div>
    </section>
  );
}
