"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Instagram, MessageCircle, Users } from "lucide-react";
import { ASSO, INSTA_POSTS } from "@/lib/data";
import { CountUp } from "./count-up";
import { QRCard } from "./qr-card";
import { SectionHeading } from "./section-heading";

// ============================================================
//  SECTION INSTAGRAM — « Suivez-nous sur Instagram »
//  - Compteur d'abonnés animé (simulé, voir data.ts)
//  - Aperçu de 6 posts avec overlay au survol
//  - Bouton animé aux couleurs Instagram
//  - Carte QR code pour scanner
// ============================================================

export function InstagramSection() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-site">
        <SectionHeading
          kicker="Réseaux sociaux"
          title="Suivez-nous sur Instagram"
          subtitle="Duel en direct, invitations aux soirées, souvenirs en story : tout se passe d'abord sur Instagram."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {/* Compteur d'abonnés */}
            <div className="card mb-8 flex items-center gap-4">
              {/* Anneau dégradé façon logo Instagram */}
              <div className="rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px]">
                <div className="rounded-full bg-nuit-950 p-3">
                  <Instagram className="h-6 w-6 text-pink-400" aria-hidden />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gold-600 dark:text-gold-300">
                  <CountUp to={ASSO.followers} />
                </p>
                <p className="flex items-center gap-1 text-sm opacity-70">
                  <Users className="h-3.5 w-3.5" aria-hidden /> abonnés à{" "}
                  {ASSO.instagramHandle}
                </p>
              </div>
            </div>

            {/* Grille d'aperçus de posts */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {INSTA_POSTS.map((post, i) => (
                <motion.a
                  key={post.id}
                  href={ASSO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Voir le post Instagram : ${post.caption}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.06 }}
                  className="group relative aspect-square overflow-hidden rounded-xl ring-1 ring-gold-500/20"
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    sizes="(max-width: 640px) 50vw, 220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay au survol, style Instagram */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-nuit-950/70 p-3 text-center text-parchemin opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Instagram className="h-5 w-5" aria-hidden />
                    <p className="text-[11px] leading-snug">{post.caption}</p>
                    <div className="flex gap-3 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <Heart className="h-3.5 w-3.5" aria-hidden /> {post.likes}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden />{" "}
                        {post.comments}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Bouton Instagram animé */}
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={ASSO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-7 py-3.5 font-semibold text-white shadow-lg"
            >
              <Instagram className="h-5 w-5" aria-hidden /> Suivre{" "}
              {ASSO.instagramHandle}
            </motion.a>
          </div>

          {/* Carte QR code (scan → Instagram) */}
          <QRCard />
        </div>
      </div>
    </section>
  );
}
