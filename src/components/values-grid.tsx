"use client";

import { motion } from "framer-motion";
import {
  Crown,
  HeartHandshake,
  TrendingUp,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { VALUES } from "@/lib/data";
import { SectionHeading } from "./section-heading";

// Correspondance entre le nom d'icône (data.ts) et le composant Lucide
const ICONS: Record<string, LucideIcon> = {
  Crown,
  Wine,
  TrendingUp,
  HeartHandshake,
};

/** Grille des 4 valeurs de l'association. */
export function ValuesGrid({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section className="section-pad pattern-royal">
      <div className="container-site">
        {withHeading && (
          <SectionHeading
            kicker="Nos valeurs"
            title="Ce que défend l'Ordre"
            subtitle="Quatre piliers hérités des Ducs de Bourgogne et adaptés à la vie étudiante d'aujourd'hui."
          />
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => {
            const Icon = ICONS[value.icon] ?? Crown;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="card text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-bordeaux-700 to-bordeaux-900 ring-1 ring-gold-500/40">
                  <Icon className="h-6 w-6 text-gold-400" aria-hidden />
                </div>
                <h3 className="font-display text-lg text-gold-600 dark:text-gold-300">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed opacity-75">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
