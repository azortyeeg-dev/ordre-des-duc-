"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { SectionHeading } from "./section-heading";

// ============================================================
//  NEWSLETTER — « Les édits du Duché »
//  ⚠️ TODO backend : brancher ce formulaire sur ton service
//  d'e-mailing (Brevo, Mailchimp, Formspree, API Route…).
// ============================================================

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@")) return;
    setDone(true); // Simulation de succès
  }

  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="card relative overflow-hidden !p-10 text-center">
          {/* Liseré doré en haut de carte */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
          />

          <SectionHeading
            kicker="Newsletter"
            title="Les édits du Duché"
            subtitle="Un e-mail par mois : les événements à ne pas manquer, les résultats des tournois et les coulisses de l'Ordre."
          />

          {done ? (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 inline-flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400"
              role="status"
            >
              <CheckCircle2 className="h-5 w-5" aria-hidden /> Bienvenue au camp
              ! Vérifie ta boîte mail.
            </motion.p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              aria-label="Inscription à la newsletter"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Adresse e-mail
              </label>
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50"
                  aria-hidden
                />
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="prenom@etu.exemple.fr"
                  className="w-full rounded-full border border-gold-500/30 bg-transparent py-3 pl-11 pr-4 placeholder:text-current placeholder:opacity-40 focus:border-gold-500"
                />
              </div>
              <button type="submit" className="btn-gold justify-center">
                <Send className="h-4 w-4" aria-hidden /> S&apos;inscrire
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
