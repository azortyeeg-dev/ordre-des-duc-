"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Crown, Send } from "lucide-react";

// ============================================================
//  FORMULAIRE D'ADHÉSION
//  ⚠️ TODO backend : envoyer les données vers une API Route,
//  Google Forms, Formspree ou Notion. Pour l'instant, on
//  simule le succès côté client (voir onSubmit).
// ============================================================

const inputClass =
  "w-full rounded-xl border border-gold-500/30 bg-transparent px-4 py-3 placeholder:text-current placeholder:opacity-40 focus:border-gold-500";

export function JoinForm() {
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO : fetch("/api/adhesion", { method: "POST", body: new FormData(event.currentTarget) })
    setDone(true);
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        className="card flex flex-col items-center gap-4 py-14 text-center"
      >
        <Crown className="h-12 w-12 text-gold-500" aria-hidden />
        <h3 className="font-display text-2xl">Bienvenue dans l&apos;Ordre !</h3>
        <p className="max-w-md text-sm opacity-75">
          Ta candidature a bien été enregistrée. Le grand chambellan (notre
          secrétaire) te contactera sous 48 h pour finaliser ton adhésion. En
          attendant, suis-nous sur Instagram !
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="card grid gap-5 sm:grid-cols-2"
      aria-label="Formulaire d'inscription à l'Ordre des Ducs"
    >
      <div>
        <label htmlFor="join-prenom" className="mb-1.5 block text-sm font-semibold">
          Prénom *
        </label>
        <input
          id="join-prenom"
          name="prenom"
          required
          placeholder="Aliénor"
          autoComplete="given-name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="join-nom" className="mb-1.5 block text-sm font-semibold">
          Nom *
        </label>
        <input
          id="join-nom"
          name="nom"
          required
          placeholder="de Bourgogne"
          autoComplete="family-name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="join-email" className="mb-1.5 block text-sm font-semibold">
          E-mail *
        </label>
        <input
          id="join-email"
          name="email"
          type="email"
          required
          placeholder="alienor@etu.univ-dijon.fr"
          autoComplete="email"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="join-tel" className="mb-1.5 block text-sm font-semibold">
          Téléphone
        </label>
        <input
          id="join-tel"
          name="telephone"
          type="tel"
          placeholder="06 12 34 56 78"
          autoComplete="tel"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="join-etablissement" className="mb-1.5 block text-sm font-semibold">
          Établissement / formation *
        </label>
        <input
          id="join-etablissement"
          name="etablissement"
          required
          placeholder="Ex. uB Dijon — L3 Histoire"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="join-annee" className="mb-1.5 block text-sm font-semibold">
          Année d'études
        </label>
        <select id="join-annee" name="annee" className={inputClass} defaultValue="">
          <option value="" disabled>
            Choisir…
          </option>
          <option value="L1">Licence 1</option>
          <option value="L2">Licence 2</option>
          <option value="L3">Licence 3</option>
          <option value="M1">Master 1</option>
          <option value="M2">Master 2</option>
          <option value="autre">Doctorat / autre</option>
        </select>
      </div>

      <label
        htmlFor="join-tournoi"
        className="flex items-start gap-3 rounded-xl border border-gold-500/30 p-4 text-sm sm:col-span-2"
      >
        <input
          id="join-tournoi"
          name="tournoi"
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-[#d4a426]"
        />
        <span>
          Je veux participer au <strong>Tournoi de Bras de Fer des Ducs</strong>
          , l'arme au repos mais le poing ferme 💪
        </span>
      </label>

      <div className="sm:col-span-2">
        <label htmlFor="join-message" className="mb-1.5 block text-sm font-semibold">
          Un mot pour l'Ordre (facultatif)
        </label>
        <textarea
          id="join-message"
          name="message"
          rows={3}
          placeholder="Pourquoi veux-tu rejoindre le Duché ?"
          className={inputClass}
        />
      </div>

      <p className="text-xs opacity-60 sm:col-span-2">
        En envoyant ce formulaire, tu acceptes que l&apos;Ordre des Ducs
        conserve tes informations uniquement pour gérer ton adhésion. Aucune
        donnée n&apos;est partagée avec des tiers.
      </p>

      <button type="submit" className="btn-gold justify-center sm:col-span-2">
        <Send className="h-4 w-4" aria-hidden /> Envoyer ma candidature
      </button>
    </form>
  );
}
