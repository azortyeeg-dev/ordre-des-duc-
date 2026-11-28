"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Menu, Moon, Sun, X } from "lucide-react";
import { ASSO, NAV_LINKS } from "@/lib/data";
import { ShieldLogo } from "./shield-logo";
import { useTheme } from "./theme-provider";

// ============================================================
//  BARRE DE NAVIGATION FIXE
//  - Fond flouté dès que l'on scrolle
//  - Menu plein écran animé sur mobile
//  - Bouton dark/light + lien Instagram + CTA « Rejoindre »
// ============================================================

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Détection du scroll pour l'effet de fond
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu mobile à chaque changement de page
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-gold-500/20 bg-parchemin/80 shadow-sm backdrop-blur-xl dark:bg-nuit-950/70"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="container-site flex h-16 items-center justify-between"
      >
        {/* Logo + nom */}
        <Link href="/" className="flex items-center gap-3">
          <ShieldLogo className="h-10 w-10" />
          <span className="font-display text-sm tracking-[0.2em] sm:text-base">
            L&apos;ORDRE DES DUCS
          </span>
        </Link>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2 text-sm font-medium transition hover:text-gold-600 dark:hover:text-gold-300 ${
                    active ? "text-gold-600 dark:text-gold-300" : ""
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions à droite */}
        <div className="flex items-center gap-2">
          <a
            href={ASSO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de l'Ordre des Ducs"
            className="hidden rounded-full p-2.5 transition hover:bg-gold-500/10 sm:inline-flex"
          >
            <Instagram className="h-5 w-5" aria-hidden />
          </a>

          <button
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Passer en mode clair"
                : "Passer en mode sombre"
            }
            className="rounded-full p-2.5 transition hover:bg-gold-500/10"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" aria-hidden />
            ) : (
              <Moon className="h-5 w-5" aria-hidden />
            )}
          </button>

          <Link href="/rejoindre" className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex">
            Nous rejoindre
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="rounded-full p-2.5 transition hover:bg-gold-500/10 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-16 z-40 bg-parchemin/95 backdrop-blur-xl dark:bg-nuit-950/95 lg:hidden"
          >
            <ul className="flex h-full flex-col items-center justify-center gap-7">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Link
                    href={link.href}
                    className="font-display text-2xl tracking-wide transition hover:text-gold-600 dark:hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Link href="/rejoindre" className="btn-gold mt-2">
                  Nous rejoindre
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
