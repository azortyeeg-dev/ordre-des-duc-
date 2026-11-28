"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { EVENTS } from "@/lib/data";
import { CATEGORY_STYLES, formatFrDate, splitDateBadge } from "@/lib/utils";

type Tab = "avenir" | "passes";

/** Liste des événements avec onglets À venir / Passés. */
export function EventsList() {
  const [tab, setTab] = useState<Tab>("avenir");

  // Séparation automatique des événements passés / futurs
  const { upcoming, past } = useMemo(() => {
    const now = Date.now();
    const sorted = [...EVENTS].sort(
      (a, b) => +new Date(a.date) - +new Date(b.date)
    );
    return {
      upcoming: sorted.filter((event) => +new Date(event.date) > now),
      past: sorted
        .filter((event) => +new Date(event.date) <= now)
        .reverse(),
    };
  }, []);

  const list = tab === "avenir" ? upcoming : past;

  return (
    <div>
      {/* Onglets */}
      <div
        role="tablist"
        aria-label="Filtrer les événements"
        className="mx-auto flex w-fit gap-1 rounded-full border border-gold-500/30 p-1"
      >
        {(
          [
            ["avenir", `À venir (${upcoming.length})`],
            ["passes", `Passés (${past.length})`],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === value
                ? "bg-gold-500 text-nuit-950"
                : "hover:bg-gold-500/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Cartes d'événements */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {list.map((event) => {
            const badge = splitDateBadge(event.date);
            return (
              <article key={event.id} className="card flex gap-5 !p-5">
                {/* Vignette */}
                <div className="relative hidden w-32 shrink-0 overflow-hidden rounded-xl sm:block">
                  <Image
                    src={event.image}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    {/* Badge jour / mois */}
                    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-bordeaux-700/15 ring-1 ring-gold-500/40 dark:bg-bordeaux-800/40">
                      <span className="font-display text-xl leading-none">
                        {badge.day}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-300">
                        {badge.month}
                      </span>
                    </div>
                    <span className={`chip ${CATEGORY_STYLES[event.category]}`}>
                      {event.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg leading-snug">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-sm opacity-75">{event.description}</p>

                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs opacity-60">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden />{" "}
                      <span className="capitalize">{formatFrDate(event.date)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden />{" "}
                      {formatFrDate(event.date, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden /> {event.location}
                    </span>
                  </p>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {list.length === 0 && (
        <p className="mt-10 text-center opacity-70">
          Aucun événement dans cette catégorie pour l&apos;instant.
        </p>
      )}
    </div>
  );
}
