import { Hero } from "@/components/hero";
import { StatsBand } from "@/components/stats-band";
import { AboutPreview } from "@/components/about-preview";
import { ValuesGrid } from "@/components/values-grid";
import { NextEvent } from "@/components/next-event";
import { HistoryTeaser } from "@/components/history-teaser";
import { InstagramSection } from "@/components/instagram-section";
import { Partners } from "@/components/partners";
import { Newsletter } from "@/components/newsletter";
import { CtaBand } from "@/components/cta-band";

// ============================================================
//  PAGE D'ACCUEIL — composition des sections :
//  héros → chiffres → présentation → valeurs → prochain
//  événement + countdown → teaser bras de fer → Instagram
//  + QR → partenaires → newsletter → CTA final
// ============================================================

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <AboutPreview />
      <ValuesGrid />
      <NextEvent />
      <HistoryTeaser />
      <InstagramSection />
      <Partners />
      <Newsletter />
      <CtaBand />
    </>
  );
}
