"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";

// ============================================================
//  FORMULAIRE DE CONTACT
//  ⚠️ TODO backend : même logique que le formulaire d'adhésion
//  (API Route, Formspree, e-mail transactionnel…).
// ============================================================

const inputClass =
  "w-full rounded-xl border border-gold-500/30 bg-transparent px-4 py-3 placeholder:text-current placeholder:opacity-40 focus:border-gold-500";

export function ContactForm() {
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(true); // Simulation de succès
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        className="card flex flex-col items-center gap-4 py-14 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden />
        <h3 className="font-display text-2xl">Message envoyé !</h3>
        <p className="max-w-md text-sm opacity-75">
          Merci pour ton message. Le chambellan royal (notre secrétaire
          général) te répondra au plus vite — généralement sous 48 h.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="card space-y-5"
      aria-label="Formulaire de contact"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nom" className="mb-1.5 block text-sm font-semibold">
            Nom *
          </label>
          <input
            id="contact-nom"
            name="nom"
            required
            placeholder="Ton nom"
            autoComplete="name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold">
            E-mail *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="ton@email.fr"
            autoComplete="email"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-sujet" className="mb-1.5 block text-sm font-semibold">
          Sujet *
        </label>
        <select id="contact-sujet" name="sujet" required className={inputClass} defaultValue="">
          <option value="" disabled>
            Choisir…
          </option>
          <option value="adhesion">Adhésion / rejoindre l'Ordre</option>
          <option value="partenariat">Partenariat</option>
          <option value="tournoi">Tournoi de bras de fer</option>
          <option value="presse">Presse / média</option>
          <option value="autre">Autre</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Écris-nous ton plus beau courrier ducal…"
          className={inputClass}
        />
      </div>

      <button type="submit" className="btn-gold w-full justify-center">
        <Send className="h-4 w-4" aria-hidden /> Envoyer le message
      </button>
    </form>
  );
}
