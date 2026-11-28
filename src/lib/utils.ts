// =====================================================================
//  Helpers partagés (dates FR, styles de catégories…)
// =====================================================================

/** Formate une date ISO en français (ex. « jeudi 19 novembre 2026 »). */
export function formatFrDate(
  iso: string,
  options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }
): string {
  return new Intl.DateTimeFormat("fr-FR", options).format(new Date(iso));
}

/** Extrait { jour, mois } pour les badges d'événements (ex. « 19 · NOV »). */
export function splitDateBadge(iso: string): { day: number; month: string } {
  const d = new Date(iso);
  return {
    day: d.getDate(),
    month: new Intl.DateTimeFormat("fr-FR", { month: "short" })
      .format(d)
      .replace(".", "")
      .toUpperCase(),
  };
}

/** Classes Tailwind des pastilles de catégorie d'événement. */
export const CATEGORY_STYLES: Record<string, string> = {
  "Soirée":
    "bg-bordeaux-600/15 text-bordeaux-700 ring-1 ring-bordeaux-600/40 dark:text-bordeaux-200",
  "Tournoi":
    "bg-gold-500/15 text-gold-700 ring-1 ring-gold-500/40 dark:text-gold-300",
  "Culture":
    "bg-violet-500/15 text-violet-700 ring-1 ring-violet-500/40 dark:text-violet-300",
  "Solidarité":
    "bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/40 dark:text-emerald-300",
};
