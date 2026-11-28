/**
 * Emblème de l'Ordre : écusson bordeaux couronné d'or,
 * frappé de deux bras croisés (clin d'œil au bras de fer).
 */
export function ShieldLogo({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 72"
      role="img"
      aria-label="Emblème de l'Ordre des Ducs"
      className={className}
    >
      {/* Écusson */}
      <path
        d="M32 2 L59 11 V37 C59 54 47 65 32 70 C17 65 5 54 5 37 V11 Z"
        fill="#7a1029"
        stroke="#d4a426"
        strokeWidth="2.5"
      />
      {/* Couronne ducale */}
      <path d="M20 22 L23 15 L28 21 L32 13 L36 21 L41 15 L44 22 Z" fill="#d4a426" />
      <rect x="20" y="23.5" width="24" height="2.5" rx="1" fill="#d4a426" />
      {/* Bras croisés */}
      <g transform="rotate(-18 32 44)">
        <rect x="13" y="40" width="38" height="7" rx="3.5" fill="#f0e6d2" />
        <circle cx="49" cy="43.5" r="4.5" fill="#f0e6d2" />
      </g>
      <g transform="rotate(18 32 44)">
        <rect x="13" y="40" width="38" height="7" rx="3.5" fill="#d4a426" />
        <circle cx="15" cy="43.5" r="4.5" fill="#d4a426" />
      </g>
    </svg>
  );
}
