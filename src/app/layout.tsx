import type { Metadata } from "next";
import Script from "next/script";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { ASSO } from "@/lib/data";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// ⚠️ TODO : remplace par ton domaine final après déploiement
const SITE_URL = "https://ordre-des-ducs.fr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${ASSO.name} — Association étudiante à Dijon`,
    template: `%s — ${ASSO.name}`,
  },
  description: ASSO.description,
  keywords: [
    "association étudiante",
    "Dijon",
    "bras de fer",
    "Bourgogne",
    "tournoi",
    "soirées étudiantes",
    "Ordre des Ducs",
  ],
  authors: [{ name: ASSO.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: ASSO.name,
    title: `${ASSO.name} — ${ASSO.tagline}`,
    description: ASSO.description,
  },
  twitter: {
    card: "summary_large_image",
    title: ASSO.name,
    description: ASSO.description,
  },
};

// Anti-FOUC : applique le thème mémorisé AVANT le premier rendu.
const themeInit = `(function(){try{var t=localStorage.getItem("odd-theme");document.documentElement.classList.toggle("dark",t?t==="dark":true)}catch(e){}})();`;

// Données structurées JSON-LD pour le SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: ASSO.name,
  description: ASSO.description,
  url: SITE_URL,
  sameAs: [ASSO.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: ASSO.address,
    addressLocality: "Dijon",
    postalCode: "21000",
    addressCountry: "FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body className={`${cinzel.variable} ${inter.variable} font-sans antialiased`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Lien d'évitement — accessibilité clavier */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded-full focus:bg-gold-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-nuit-950"
        >
          Aller au contenu principal
        </a>

        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main id="contenu">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
