import { STATS } from "@/lib/data";

/**
 * Bandeau « esprit de l'Ordre » : aucun chiffre inventé.
 * Quand tu connaîtras tes vrais chiffres (membres, tournois…),
 * ajoute-les dans STATS (src/lib/data.ts).
 */
export function StatsBand() {
  return (
    <section
      aria-label="L'esprit de l'Ordre en quatre points"
      className="border-y border-gold-500/20 bg-gold-500/[0.06]"
    >
      <div className="container-site grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.title} className="text-center">
            <p className="text-3xl" aria-hidden>
              {stat.icon}
            </p>
            <p className="mt-2 font-display text-2xl text-gold-600 dark:text-gold-300">
              {stat.title}
            </p>
            <p className="mt-1 text-sm opacity-70">{stat.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
