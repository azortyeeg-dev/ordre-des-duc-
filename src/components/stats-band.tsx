import { STATS } from "@/lib/data";
import { CountUp } from "./count-up";

/** Bandeau des chiffres clés : membres, événements, éditions, années. */
export function StatsBand() {
  return (
    <section
      aria-label="Chiffres clés de l'association"
      className="border-y border-gold-500/20 bg-gold-500/[0.06]"
    >
      <div className="container-site grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl text-gold-600 dark:text-gold-300">
              <CountUp to={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-sm opacity-70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
