"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Instagram } from "lucide-react";
import { ASSO } from "@/lib/data";

/** Bandeau d'appel à l'action final, réutilisé en bas de chaque page. */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient py-20 text-parchemin">
      <div aria-hidden className="absolute inset-0 pattern-royal opacity-40" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="container-site relative flex flex-col items-center text-center"
      >
        <h2 className="max-w-2xl font-display text-3xl sm:text-4xl">
          Prêt à porter les{" "}
          <span className="text-gradient-gold">couleurs de l&apos;Ordre</span> ?
        </h2>
        <p className="mt-4 max-w-xl text-parchemin/80">
          Rejoins des centaines d&apos;étudiants dijonnais : soirées, tournois
          de bras de fer, patrimoine et amitiés pour la vie.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/rejoindre" className="btn-gold">
            Devenir membre <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={ASSO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !border-gold-500/50 !text-parchemin hover:!bg-gold-500/15"
          >
            <Instagram className="h-4 w-4" aria-hidden /> Rejoindre sur Instagram
          </a>
        </div>
      </motion.div>
    </section>
  );
}
