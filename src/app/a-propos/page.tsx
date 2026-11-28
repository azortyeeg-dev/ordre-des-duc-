import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { ValuesGrid } from "@/components/values-grid";
import { Timeline } from "@/components/timeline";
import { BureauGrid } from "@/components/bureau-grid";
import { CtaBand } from "@/components/cta-band";
import { ASSO, ASSO_TIMELINE } from "@/lib/data";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "L'histoire, les valeurs, la mission et le bureau de l'Ordre des Ducs, association étudiante de Dijon inspirée des Ducs de Bourgogne.",
};

const MISSIONS = [
  {
    title: "Mission",
    text: "Offrir aux étudiants de Dijon des événements accessibles, fédérateurs et mémorables — des souvenirs de campus qui durent toute une vie.",
  },
  {
    title: "Vision",
    text: "Relier la jeunesse au patrimoine : faire vivre l'héritage des Ducs de Bourgogne au XXIe siècle, bras de fer compris.",
  },
  {
    title: "Devise",
    text: "« La table est dressée » — l'hospitalité d'abord, la bravade ensuite, jamais la solitude.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHeader
        kicker="Qui sommes-nous"
        title="À propos de l'Ordre"
        subtitle="Une confrérie étudiante moderne née à Dijon, à l'image des Ducs de Bourgogne : fiers, festifs et solidaires."
      />

      {/* Histoire + missions */}
      <section className="section-pad">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" kicker="Notre histoire" title="Née d'un pari au comptoir" />
            <div className="mt-6 space-y-4 leading-relaxed opacity-85">
              <p>
                Tout commence à la rentrée {ASSO.founded}, sur un campus de
                Dijon. Six étudiants font le même constat : la vie associative
                manque de panache. Autour d&apos;un comptoir de la place
                Émile-Zola, ils décident de créer une association qui assume
                ses racines bourguignonnes et son goût du spectacle :{" "}
                {ASSO.name} était né.
              </p>
              <p>
                Depuis, l&apos;Ordre n&apos;a jamais cessé de grandir : un
                tournoi de bras de fer devenu rendez-vous de l&apos;automne
                dijonnais, des soirées d&apos;intronisation légendaires, des
                rallyes du patrimoine, des actions solidaires. Le tout avec la
                même ambition : faire de chaque étudiant un Duc — fier,
                accueillant et un peu théâtral.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4">
            {MISSIONS.map((mission) => (
              <div key={mission.title} className="card">
                <h3 className="font-display text-lg text-gold-600 dark:text-gold-300">
                  {mission.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed opacity-75">
                  {mission.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <ValuesGrid />

      {/* Timeline de l'association */}
      <section className="section-pad pattern-royal">
        <div className="container-site">
          <SectionHeading
            kicker="Chronologie"
            title="La timeline de l'Ordre"
            subtitle="De la fondation au tournoi d'aujourd'hui : les grandes heures du Duché étudiant."
          />
          <div className="mt-14">
            <Timeline items={ASSO_TIMELINE} />
          </div>
        </div>
      </section>

      {/* Bureau */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            kicker="Le bureau"
            title="La Cour des Ducs"
            subtitle="Huit étudiants élus en Assemblée Générale pour faire vivre l'Ordre au quotidien."
          />
          <div className="mt-12">
            <BureauGrid />
          </div>
          <p className="mt-8 text-center text-sm opacity-60">
            Photos factices de démonstration — remplace-les par les portraits
            des vrais membres (voir README).
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
