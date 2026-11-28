"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { EVENTS } from "@/lib/data";
import { CATEGORY_STYLES, formatFrDate } from "@/lib/utils";
import { Countdown } from "./countdown";
import { SectionHeading } from "./section-heading";

/**
 * Prochain événement : trouve automatiquement le premier événement
 * futur de la liste EVENTS (data.ts) et affiche le compte à rebours.
 */
function getNextEvent() {
  const now = Date.now();
  return [...EVENTS]
    .filter((event) => new Date(event.date).getTime() > now)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date))[0];
}

export function NextEvent() {
  const event = getNextEvent();
  if (!event) return null; // Aucun événement à venir dans data.ts

  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          kicker="Agenda"
          title="Le prochain rendez-vous du Duché"
          subtitle="Marque ta semaine : à l'Ordre, on ne rate jamais une occasion de se réunir."
        />

        <motion.article
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="card mt-12 grid overflow-hidden !p-0 lg:grid-cols-[420px_1fr]"
        >
          {/* Visuel */}
          <div className="relative min-h-[220px]">
            <Image
              src={event.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-nuit-950/60 to-transparent" />
            <span
              className={`chip absolute left-4 top-4 ${CATEGORY_STYLES[event.category]} !bg-nuit-950/70 backdrop-blur`}
            >
              {event.category}
            </span>
          </div>

          {/* Détails */}
          <div className="flex flex-col gap-5 p-7 sm:p-9">
            <h3 className="font-display text-2xl leading-snug sm:text-3xl">
              {event.title}
            </h3>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm opacity-80">
              <li className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-gold-500" aria-hidden />
                <span className="capitalize">
                  {formatFrDate(event.date)}
                </span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-500" aria-hidden />
                {formatFrDate(event.date, {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-500" aria-hidden />
                {event.location}
              </li>
            </ul>

            <p className="leading-relaxed opacity-75">{event.description}</p>

            <Countdown date={event.date} />

            <div className="mt-1 flex flex-wrap gap-3">
              <Link href="/rejoindre" className="btn-gold">
                Réserver ma place <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/evenements"
                className="btn-outline"
              >
                Tous les événements
              </Link>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
