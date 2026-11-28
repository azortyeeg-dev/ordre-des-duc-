import type { Metadata } from "next";
import { Anchor, Handshake, ShieldAlert, Trophy, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";
import { CtaBand } from "@/components/cta-band";
import { BRASDEFER_RULES, BRASDEFER_TIMELINE } from "@/lib/data";

export const metadata: Metadata = {
  title: "L'histoire du bras de fer en France",
  description:
    "Des fresques égyptiennes aux championnats de France : l'épopée du bras de fer, du comptoir de bistrot au sport de force reconnu. Par l'Ordre des Ducs, Dijon.",
};

// Correspondance entre le nom d'icône (data.ts) et le composant Lucide
const RULE_ICONS: Record<string, LucideIcon> = {
  Handshake,
  Anchor,
  ShieldAlert,
  Trophy,
};

export default function HistoirePage() {
  return (
    <>
      <PageHeader
        kicker="Lignée & légende"
        title="L'histoire du bras de fer en France"
        subtitle="Du comptoir de bistrot aux championnats nationaux : la saga d'un sport populaire devenu un art de vivre étudiant."
      />

      {/* Introduction éditoriale */}
      <section className="section-pad">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed opacity-90">
            <p className="font-display text-2xl leading-snug text-gold-700 dark:text-gold-200">
              Avant d&apos;être un sport de championnat, le bras de fer est un
              rituel : celui du duel amical qui tranche les débats depuis la
              nuit des temps.
            </p>
            <p>
              Longtemps pratique informelle — au comptoir du bistrot, à la
              sortie de l&apos;atelier ou entre deux manches de cartes — le
              duel de bras gagne ses lettres de noblesse dans l&apos;après-
              guerre, avant de conquérir la France sportive des années 1970.
              Aujourd&apos;hui, la discipline dispose de ses championnats de
              France, de ses arbitres diplômés et de ses catégories par poids
              et par sexe.
            </p>
            <p>
              À Dijon, l&apos;Ordre des Ducs a fait de cette tradition son art
              de vivre étudiant : chaque automne, le Tournoi des Ducs
              transforme la convivialité en sport de haut niveau… et de haut
              rire.
            </p>
          </div>

          <aside className="card h-fit">
            <h2 className="font-display text-xl text-gold-600 dark:text-gold-300">
              Le savais-tu ?
            </h2>
            <ul className="mt-4 space-y-3 text-sm opacity-80">
              <li>
                📜 Les plus anciennes représentations d&apos;un duel de bras
                remonteraient à l&apos;Égypte antique, dans les fresques de
                Beni Hassan (≈ 2000 av. J.-C.).
              </li>
              <li>
                🎬 Le film « Over the Top » (1987), avec Sylvester Stallone, a
                popularisé le bras de fer auprès d&apos;une génération entière.
              </li>
              <li>
                🇫🇷 La discipline est aujourd&apos;hui pilotée en France par la
                commission Bras de Fer de la Fédération Française de Force
                (FFForce).
              </li>
              <li>
                🌍 Le bras de fer figure au programme des World Games, les
                « Jeux olympiques » des sports non olympiques.
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Timeline historique */}
      <section className="section-pad pattern-royal">
        <div className="container-site">
          <SectionHeading
            kicker="Chronologie"
            title="Du comptoir aux championnats"
            subtitle="Les grandes étapes de l'histoire du bras de fer, des fresques égyptiennes aux tournois étudiants."
          />
          <div className="mt-14">
            <Timeline items={BRASDEFER_TIMELINE} />
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs opacity-50">
            Contenu rédigé à titre informatif et pédagogique — vérifie les
            dates officielles auprès des fédérations avant toute publication.
          </p>
        </div>
      </section>

      {/* Les règles du duel */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            kicker="Les règles"
            title="Le duel, mode d'emploi"
            subtitle="Plus qu'un bras de fer entre copains : un sport codifié où le fair-play prime sur la force brute."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BRASDEFER_RULES.map((rule) => {
              const Icon = RULE_ICONS[rule.icon] ?? Handshake;
              return (
                <div key={rule.title} className="card">
                  <Icon className="h-7 w-7 text-gold-500" aria-hidden />
                  <h3 className="mt-3 font-display text-lg">{rule.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">
                    {rule.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
