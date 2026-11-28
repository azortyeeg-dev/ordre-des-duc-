"use client";

import { QRCodeSVG } from "qrcode.react";
import { Instagram } from "lucide-react";
import { ASSO } from "@/lib/data";

// ============================================================
//  CARTE QR CODE
//  Généré côté client avec qrcode.react — aucun asset externe.
//  Cible par défaut : l'Instagram de l'association (data.ts).
//  Tu peux passer une autre cible via la prop `value`.
// ============================================================

export function QRCard({
  value = ASSO.instagramUrl,
  caption = "Scanne pour rejoindre l'Ordre !",
}: {
  value?: string;
  caption?: string;
}) {
  return (
    <div className="card flex flex-col items-center gap-4 py-8 text-center">
      {/* Cadre parchemin autour du QR code */}
      <div className="rounded-2xl bg-parchemin-light p-4 shadow-gold ring-2 ring-gold-500/60">
        <QRCodeSVG
          value={value}
          size={168}
          bgColor="#fbf4e4"
          fgColor="#1a1414"
          level="M"
          title={`QR code vers ${ASSO.instagramHandle}`}
        />
      </div>

      <p className="inline-flex items-center gap-2 font-display text-lg text-gold-600 dark:text-gold-300">
        <Instagram className="h-5 w-5" aria-hidden /> {caption}
      </p>
      <p className="text-sm opacity-70">
        {ASSO.instagramHandle} · pointe ton téléphone, on s&apos;occupe du
        reste.
      </p>
    </div>
  );
}
