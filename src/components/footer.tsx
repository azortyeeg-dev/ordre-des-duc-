import Link from "next/link";
import { Instagram, Mail, MapPin } from "lucide-react";
import { ASSO, NAV_LINKS } from "@/lib/data";
import { ShieldLogo } from "./shield-logo";

/** Pied de page : identité, plan du site, coordonnées. */
export function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-nuit-950 text-parchemin">
      <div className="container-site grid gap-10 py-14 md:grid-cols-3">
        {/* Identité */}
        <div>
          <div className="flex items-center gap-3">
            <ShieldLogo className="h-11 w-11" />
            <p className="font-display text-lg tracking-wider">
              {ASSO.name.toUpperCase()}
            </p>
          </div>
          <p className="mt-4 max-w-xs text-sm text-parchemin/70">
            {ASSO.tagline}. Association étudiante dijonnaise depuis {ASSO.founded}.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={ASSO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de l'Ordre des Ducs"
              className="rounded-full border border-gold-500/30 p-2.5 transition hover:bg-gold-500/10"
            >
              <Instagram className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={`mailto:${ASSO.email}`}
              aria-label="Écrire un e-mail à l'Ordre des Ducs"
              className="rounded-full border border-gold-500/30 p-2.5 transition hover:bg-gold-500/10"
            >
              <Mail className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>

        {/* Plan du site */}
        <nav aria-label="Plan du site">
          <p className="font-display text-sm uppercase tracking-widest text-gold-400">
            Explorer
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-parchemin/70 transition hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/rejoindre"
                className="text-parchemin/70 transition hover:text-gold-300"
              >
                Rejoindre l&apos;Ordre
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className="font-display text-sm uppercase tracking-widest text-gold-400">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-parchemin/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden />
              {ASSO.address}
            </li>
            <li>
              <a className="transition hover:text-gold-300" href={`mailto:${ASSO.email}`}>
                {ASSO.email}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-sm text-parchemin/70">
            Scanne notre QR code sur le site pour rejoindre l&apos;Ordre sur
            Instagram ⚔️
          </p>
        </div>
      </div>

      {/* Barre inférieure */}
      <div className="border-t border-gold-500/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-parchemin/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {ASSO.name} — Tous droits réservés.
          </p>
          <p>
            Fait avec ❤️ à {ASSO.city} · Mentions légales à compléter avant mise
            en ligne.
          </p>
        </div>
      </div>
    </footer>
  );
}
