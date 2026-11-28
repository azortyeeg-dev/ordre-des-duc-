import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { EventsCalendar } from "@/components/events-calendar";
import { EventsList } from "@/components/events-list";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Événements",
  description:
    "Calendrier interactif des événements de l'Ordre des Ducs : tournois de bras de fer, soirées d'intronisation, actions solidaires à Dijon.",
};

export default function EvenementsPage() {
  return (
    <>
      <PageHeader
        kicker="Agenda du Duché"
        title="Nos événements"
        subtitle="Tournois de bras de fer, soirées d'intronisation, actions solidaires : le calendrier ne s'arrête jamais."
      />

      <section className="section-pad">
        <div className="container-site space-y-16">
          {/* Calendrier interactif */}
          <div>
            <SectionHeading
              kicker="Calendrier interactif"
              title="Clique sur une date dorée"
              subtitle="Les jours surlignés accueillent un événement de l'Ordre. Navigue de mois en mois pour tout découvrir."
            />
            <div className="mx-auto mt-10 max-w-2xl">
              <EventsCalendar />
            </div>
          </div>

          {/* Liste complète */}
          <div>
            <SectionHeading kicker="Programme" title="Tout le programme" />
            <div className="mt-10">
              <EventsList />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
