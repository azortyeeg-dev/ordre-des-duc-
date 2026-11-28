import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { JoinForm } from "@/components/join-form";
import { Faq } from "@/components/faq";
import { QRCard } from "@/components/qr-card";
import { CtaBand } from "@/components/cta-band";
import { ADHESION } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rejoindre l'Ordre",
  description:
    "Adhère à l'Ordre des Ducs : 15 € l'année, soirées prioritaires, tournoi de bras de fer, kit du Duc et tarifs partenaires à Dijon.",
};

export default function RejoindrePage() {
  return (
    <>
      <PageHeader
        kicker="Rejoindre l'Ordre"
        title="Devenir membre"
        subtitle="Étudiant à Dijon ? La table est dressée pour toi. Rejoins une association chaleureuse, sportive et résolument bourguignonne."
      />

      {/* Tarifs + formulaire */}
      <section className="section-pad">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            {/* Carte tarifs */}
            <div className="card">
              <h2 className="font-display text-2xl">Tarifs d&apos;adhésion</h2>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-gold-500/10 px-5 py-4 ring-1 ring-gold-500/40">
                  <span className="font-semibold">Étudiant</span>
                  <span className="font-display text-2xl text-gold-600 dark:text-gold-300">
                    {ADHESION.priceStudent}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-gold-500/5 px-5 py-4 ring-1 ring-gold-500/20">
                  <span className="font-semibold">Non-étudiant / alumni</span>
                  <span className="font-display text-2xl text-gold-600 dark:text-gold-300">
                    {ADHESION.pricePublic}
                  </span>
                </div>
                <p className="text-sm opacity-60">Validité : {ADHESION.period}</p>
              </div>

              <h3 className="mt-6 font-semibold">L&apos;adhésion comprend :</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {ADHESION.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-500"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* QR code Instagram */}
            <QRCard caption="Scanne, on t'attend sur Instagram !" />
          </div>

          <JoinForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad pattern-royal">
        <div className="container-site">
          <SectionHeading
            kicker="FAQ"
            title="Questions fréquentes"
            subtitle="Tout ce que tu n'oses pas demander au grand chambellan."
          />
          <div className="mt-12">
            <Faq />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
