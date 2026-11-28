"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PARTNERS } from "@/lib/data";
import { SectionHeading } from "./section-heading";

/** Espace partenaires : monogramme doré + nom + type. */
export function Partners() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          kicker="Partenaires"
          title="Le Duché s'entoure des meilleurs"
          subtitle="Commerces, institutions et acteurs locaux qui soutiennent la vie étudiante dijonnaise."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERS.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06 }}
              className="card flex items-center gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 font-display text-xl text-gold-600 ring-1 ring-gold-500/40 dark:text-gold-300">
                {partner.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold">{partner.name}</p>
                <p className="text-sm opacity-60">{partner.type}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm opacity-70">
          Envie de soutenir la vie étudiante dijonnaise ?{" "}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-semibold text-gold-600 hover:underline dark:text-gold-300"
          >
            Devenir partenaire <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
