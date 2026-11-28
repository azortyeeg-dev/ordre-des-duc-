"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Crown, MapPin } from "lucide-react";
import { ASSO } from "@/lib/data";

/** Section « Qui sommes-nous » de l'accueil : texte + photo encadrée d'or. */
export function AboutPreview() {
  return (
    <section className="section-pad">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
            Qui sommes-nous ?
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
            Une association étudiante à la{" "}
            <span className="text-gradient-gold">couleur du Duché</span>
          </h2>
          <p className="mt-5 leading-relaxed opacity-80">
            Fondée à Dijon en {ASSO.founded}, {ASSO.name} fait revivre
            l&apos;esprit des Ducs de Bourgogne : panache, hospitalité et goût
            du dépassement de soi. Entre tournois de bras de fer, soirées
            d&apos;intronisation et découvertes du patrimoine dijonnais,
            l&apos;Ordre rassemble des étudiants de tous horizons autour
            d&apos;une même conviction : personne ne dîne seul au Duché.
          </p>

          <blockquote className="mt-6 border-l-4 border-gold-500 pl-4 font-display text-lg italic text-gold-700 dark:text-gold-300">
            « La table est dressée — et personne ne dîne seul. »
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/a-propos" className="btn-gold">
              Notre histoire <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 px-4 py-3 text-sm opacity-80">
              <MapPin className="h-4 w-4 text-gold-500" aria-hidden /> {ASSO.city},
              Bourgogne
            </span>
          </div>
        </motion.div>

        {/* Photo encadrée */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Cadres dorés décoratifs */}
          <div
            aria-hidden
            className="absolute -inset-3 rotate-2 rounded-3xl border-2 border-gold-500/40"
          />
          <div
            aria-hidden
            className="absolute -inset-3 -rotate-2 rounded-3xl border border-gold-500/20"
          />
          <Image
            src="https://picsum.photos/seed/odd-team/720/540"
            alt="Les membres de l'Ordre des Ducs réunis lors d'un événement"
            width={720}
            height={540}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="relative rounded-3xl object-cover shadow-card-glow"
          />
          {/* Badge flottant */}
          <div className="card absolute -bottom-6 left-6 !flex items-center gap-3 !p-4">
            <Crown className="h-6 w-6 text-gold-500" aria-hidden />
            <div>
              <p className="font-bold">150+ membres</p>
              <p className="text-xs opacity-70">
                et des recrues chaque semaine
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
