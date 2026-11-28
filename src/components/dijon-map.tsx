import { MapPin, Navigation } from "lucide-react";
import { ASSO } from "@/lib/data";

/**
 * Carte interactive de Dijon (OpenStreetMap, aucune clé API requise)
 * avec l'adresse de l'association et un lien itinéraire.
 */
export function DijonMap() {
  const mapSrc =
    "https://www.openstreetmap.org/export/embed.html?bbox=4.9815%2C47.3000%2C5.1015%2C47.3440&layer=mapnik&marker=47.3220%2C5.0415";

  return (
    <div className="card overflow-hidden !p-0">
      <iframe
        title="Carte de Dijon — localisation de l'Ordre des Ducs"
        src={mapSrc}
        className="h-[420px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-500/20 p-5">
        <p className="inline-flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-gold-500" aria-hidden /> {ASSO.address}
        </p>
        <a
          href="https://www.openstreetmap.org/?mlat=47.3220&mlon=5.0415#map=14/47.3220/5.0415"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:underline dark:text-gold-300"
        >
          <Navigation className="h-4 w-4" aria-hidden /> Itinéraire
        </a>
      </div>
    </div>
  );
}
