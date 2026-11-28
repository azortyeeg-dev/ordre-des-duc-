/** Titre de section réutilisable : kicker doré + titre + sous-titre. */
export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {kicker && (
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
          {kicker}
        </p>
      )}
      <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl leading-relaxed opacity-75 ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
