"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { EVENTS, type AssoEvent } from "@/lib/data";
import { CATEGORY_STYLES, formatFrDate } from "@/lib/utils";

// ============================================================
//  CALENDRIER INTERACTIF DES ÉVÉNEMENTS
//  - Grille mensuelle (semaine commençant le lundi)
//  - Les jours avec un événement sont surlignés en bordeaux
//  - Clic sur un jour → détail de l'événement
//  - Navigation mois précédent / suivant
// ============================================================

const WEEKDAYS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];

type Cursor = { year: number; month: number }; // month : 0-11

/** Construit les cases du mois (null = case vide d'alignement). */
function buildCells(year: number, month: number): Array<number | null> {
  // Décalage pour que la semaine commence le lundi
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = Array(startOffset).fill(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export function EventsCalendar() {
  // Initialisé côté client pour éviter tout décalage de fuseau horaire
  const [cursor, setCursor] = useState<Cursor | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    setCursor({ year: now.getFullYear(), month: now.getMonth() });
  }, []);

  // Map « jour → premier événement du jour »
  const eventsByDay = useMemo(() => {
    const map = new Map<string, AssoEvent>();
    for (const event of EVENTS) {
      const key = dayKey(new Date(event.date));
      if (!map.has(key)) map.set(key, event);
    }
    return map;
  }, []);

  // Squelette de chargement le temps du montage client
  if (!cursor) {
    return <div className="card h-80 animate-pulse" aria-hidden />;
  }

  const monthLabel = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(new Date(cursor.year, cursor.month, 1));

  const cells = buildCells(cursor.year, cursor.month);
  const todayKey = dayKey(new Date());

  function shift(delta: number) {
    setSelected(null);
    setCursor((current) => {
      if (!current) return current;
      const next = new Date(current.year, current.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  }

  const selectedEvents = selected
    ? EVENTS.filter((event) => dayKey(new Date(event.date)) === selected)
    : [];

  return (
    <div className="card !p-6">
      {/* En-tête : navigation entre les mois */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => shift(-1)}
          aria-label="Mois précédent"
          className="rounded-full p-2 transition hover:bg-gold-500/10"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <h3
          className="font-display text-xl capitalize text-gold-600 dark:text-gold-300"
          aria-live="polite"
        >
          {monthLabel}
        </h3>
        <button
          onClick={() => shift(1)}
          aria-label="Mois suivant"
          className="rounded-full p-2 transition hover:bg-gold-500/10"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* Jours de la semaine */}
      <div
        aria-hidden
        className="mt-4 grid grid-cols-7 gap-1 text-center text-xs uppercase tracking-wider opacity-60"
      >
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1">
            {day}
          </span>
        ))}
      </div>

      {/* Grille des jours */}
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, index) => {
          if (day === null) return <span key={`empty-${index}`} />;

          const key = `${cursor.year}-${cursor.month}-${day}`;
          const event = eventsByDay.get(key);
          const isToday = key === todayKey;
          const isSelected = key === selected;

          return (
            <button
              key={key}
              onClick={() => setSelected(isSelected ? null : key)}
              aria-pressed={isSelected}
              aria-label={`${day} ${monthLabel}${event ? ` — ${event.title}` : ""}`}
              className={`relative aspect-square rounded-lg text-sm transition ${
                isSelected
                  ? "bg-gold-500 font-bold text-nuit-950"
                  : event
                    ? "bg-bordeaux-700/15 text-bordeaux-700 hover:bg-bordeaux-700/30 dark:bg-bordeaux-700/30 dark:text-bordeaux-200"
                    : "hover:bg-gold-500/10"
              } ${isToday ? "ring-2 ring-gold-500" : ""}`}
            >
              {day}
              {event && (
                <span
                  aria-hidden
                  className={`absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${
                    isSelected ? "bg-nuit-950" : "bg-gold-500"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Détail du jour sélectionné */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-gold-500/20 pt-4">
              {selectedEvents.length === 0 ? (
                <p className="text-sm opacity-70">
                  Aucun événement ce jour-là. Mais à l&apos;Ordre, chaque jour
                  est une fête !
                </p>
              ) : (
                selectedEvents.map((event) => (
                  <div key={event.id} className="flex flex-wrap items-center gap-3">
                    <span className={`chip ${CATEGORY_STYLES[event.category]}`}>
                      {event.category}
                    </span>
                    <p className="font-semibold">{event.title}</p>
                    <span className="inline-flex items-center gap-1 text-sm opacity-70">
                      <Clock className="h-3.5 w-3.5" aria-hidden />{" "}
                      {formatFrDate(event.date, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm opacity-70">
                      <MapPin className="h-3.5 w-3.5" aria-hidden /> {event.location}
                    </span>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
