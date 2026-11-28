"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Play } from "lucide-react";
import { GALLERY, GALLERY_VIDEOS } from "@/lib/data";

// ============================================================
//  GALERIE — mise en page type Instagram
//  Filtres par catégorie + grille animée + section vidéos
// ============================================================

const FILTERS = ["Tous", "Soirées", "Tournois", "Vie d'asso"] as const;

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tous");

  const items = useMemo(
    () =>
      filter === "Tous"
        ? GALLERY
        : GALLERY.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <div>
      {/* Filtres */}
      <div
        role="group"
        aria-label="Filtrer la galerie"
        className="mx-auto flex w-fit flex-wrap justify-center gap-2"
      >
        {FILTERS.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={`chip ring-1 transition ${
              filter === option
                ? "bg-gold-500 text-nuit-950 ring-gold-500"
                : "ring-gold-500/40 hover:bg-gold-500/10"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Grille photos (les images larges prennent 2 colonnes) */}
      <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.figure
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={`group relative overflow-hidden rounded-xl ring-1 ring-gold-500/20 ${
                item.span ? "col-span-2 aspect-[2/1]" : "aspect-square"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-nuit-950/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-xs font-medium text-parchemin">
                  {item.alt}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Vidéos */}
      <div className="mt-16">
        <h3 className="font-display text-2xl">Les vidéos</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {GALLERY_VIDEOS.map((video) => (
            <motion.a
              key={video.title}
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl ring-1 ring-gold-500/25"
            >
              <div className="relative aspect-video">
                <Image
                  src={video.thumb}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-nuit-950/40 transition-colors group-hover:bg-nuit-950/20" />
                <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-nuit-950 shadow-gold transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-6 w-6" fill="currentColor" aria-hidden />
                </span>
                <span className="absolute bottom-2 right-2 rounded bg-nuit-950/80 px-2 py-0.5 text-xs text-parchemin">
                  {video.duration}
                </span>
              </div>
              <div className="bg-white/60 p-4 dark:bg-white/[0.04]">
                <p className="text-sm font-semibold leading-snug">{video.title}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs opacity-60">
                  <Camera className="h-3 w-3" aria-hidden /> Voir sur Instagram
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
