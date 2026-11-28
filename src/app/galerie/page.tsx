import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { GalleryGrid } from "@/components/gallery-grid";
import { QRCard } from "@/components/qr-card";
import { CtaBand } from "@/components/cta-band";
import { ASSO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Photos et vidéos des événements de l'Ordre des Ducs : soirées, tournois de bras de fer et vie associative à Dijon.",
};

export default function GaleriePage() {
  return (
    <>
      <PageHeader
        kicker="Mémoire visuelle"
        title="La Galerie des Ducs"
        subtitle="Soirées, tournois et vie d'asso : chaque souvenir mérite son cadre doré."
      />

      <section className="section-pad">
        <div className="container-site">
          <GalleryGrid />

          {/* Bandeau Instagram + QR */}
          <div className="card mt-16 flex flex-col items-center gap-6 py-12 text-center sm:flex-row sm:justify-around">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400">
                Aperçus quotidiens
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl">
                Encore plus de souvenirs sur Instagram
              </h2>
              <a
                href={ASSO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-5"
              >
                Suivre {ASSO.instagramHandle}
              </a>
            </div>
            <QRCard caption="Scanne-moi !" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
