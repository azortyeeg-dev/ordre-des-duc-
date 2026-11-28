/**
 * En-tête des pages internes : fond dégradé ducal, kicker doré,
 * grand titre et sous-titre. Cohérence visuelle sur tout le site.
 */
export function PageHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-hero-gradient pb-20 pt-36 text-parchemin">
      {/* Décor */}
      <div aria-hidden className="absolute inset-0 pattern-royal opacity-40" />
      <div
        aria-hidden
        className="absolute -bottom-24 left-1/2 h-48 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-bordeaux-700/40 blur-3xl"
      />

      <div className="container-site relative text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
          {kicker}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-parchemin/80">{subtitle}</p>
        )}
      </div>
    </header>
  );
}
