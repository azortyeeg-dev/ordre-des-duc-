"use client";

import { useEffect, useState } from "react";

// ============================================================
//  COMPTE À REBOURS — jusqu'à l'événement indiqué (date ISO)
//  Rendu client uniquement pour éviter tout décalage d'horloge
//  entre le serveur et le navigateur.
// ============================================================

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function computeDiff(target: number): TimeLeft | null {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

export function Countdown({
  date,
  label = "Prochain duel dans",
}: {
  date: string;
  label?: string;
}) {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const target = new Date(date).getTime();
    const update = () => setTime(computeDiff(target));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [date]);

  // Événement passé ou en cours
  if (!time) {
    return (
      <p className="font-display text-lg text-gold-300">
        ⚔️ L&apos;événement est en cours — ou déjà terminé. Rendez-vous au
        prochain !
      </p>
    );
  }

  const units: Array<[string, number]> = [
    ["Jours", time.days],
    ["Heures", time.hours],
    ["Minutes", time.minutes],
    ["Secondes", time.seconds],
  ];

  return (
    <div role="timer" aria-label={label}>
      <p className="mb-3 text-sm uppercase tracking-widest text-gold-400">
        {label}
      </p>
      <div className="grid max-w-md grid-cols-4 gap-2 sm:gap-3">
        {units.map(([unit, value]) => (
          <div
            key={unit}
            className="rounded-xl border border-gold-500/30 bg-nuit-900/70 py-3 text-center backdrop-blur"
          >
            <span className="block font-display text-2xl tabular-nums text-gold-300 sm:text-3xl">
              {String(value).padStart(2, "0")}
            </span>
            <span className="text-[11px] uppercase tracking-wider text-parchemin/60">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
