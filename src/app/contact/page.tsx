import type { Metadata } from "next";
import { Clock, Instagram, Mail, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { DijonMap } from "@/components/dijon-map";
import { QRCard } from "@/components/qr-card";
import { CtaBand } from "@/components/cta-band";
import { ASSO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacte l'Ordre des Ducs : adhésion, partenariats, presse. Adresse à Dijon, e-mail et Instagram.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Parler au Duché"
        subtitle="Une question, une idée de partenariat, une envie de duel ? Écris-nous, la table est dressée."
      />

      {/* Formulaire + coordonnées */}
      <section className="section-pad">
        <div className="container-site grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />

          <div className="space-y-6">
            <div className="card">
              <h2 className="font-display text-2xl">Nos coordonnées</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden />
                  <span>
                    <strong>Adresse</strong>
                    <br />
                    {ASSO.address}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden />
                  <span>
                    <strong>E-mail</strong>
                    <br />
                    <a
                      href={`mailto:${ASSO.email}`}
                      className="text-gold-600 hover:underline dark:text-gold-300"
                    >
                      {ASSO.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" aria-hidden />
                  <span>
                    <strong>Permanence</strong>
                    <br />
                    Tous les jeudis de 18 h à 20 h (pendant l&apos;année
                    universitaire)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Instagram
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-500"
                    aria-hidden
                  />
                  <span>
                    <strong>Instagram</strong>
                    <br />
                    <a
                      href={ASSO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold-600 hover:underline dark:text-gold-300"
                    >
                      {ASSO.instagramHandle}
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            <QRCard caption="Scanne pour nous rejoindre !" />
          </div>
        </div>
      </section>

      {/* Carte de Dijon */}
      <section className="section-pad pt-0">
        <div className="container-site">
          <SectionHeading
            kicker="Localisation"
            title="Trouver le Duché"
            subtitle="Notre permanence se tient en plein cœur de Dijon, à deux pas de la place Darcy."
          />
          <div className="mt-10">
            <DijonMap />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
