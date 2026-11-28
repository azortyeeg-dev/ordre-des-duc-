"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BUREAU } from "@/lib/data";

/**
 * Grille des membres du bureau — « La Cour des Ducs ».
 * Photos factices (picsum) : remplace les URLs dans data.ts.
 */
export function BureauGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {BUREAU.map((member, i) => (
        <motion.article
          key={member.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.06 }}
          whileHover={{ y: -6 }}
          className="card overflow-hidden !p-0"
        >
          {/* Portrait */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={member.image}
              alt={`Portrait de ${member.name}, ${member.role}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-nuit-950/80 to-transparent"
            />
          </div>

          <div className="p-5">
            <h3 className="font-display text-lg leading-snug">{member.name}</h3>
            <p className="mt-1 text-sm font-semibold text-gold-600 dark:text-gold-300">
              {member.role}
            </p>
            <p className="mt-2 text-sm italic opacity-70">{member.quote}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
