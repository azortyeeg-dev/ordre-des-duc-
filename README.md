# 🏰 L'Ordre des Ducs — Site officiel

> « La table est dressée » — Association étudiante de Dijon inspirée de l'épopée des Ducs de Bourgogne. Fondée en 2025.

Site web moderne, élégant et responsive pour faire connaître l'association : histoire du **bras de fer en France**, événements, galerie, adhésion, **QR code Instagram**, carte de Dijon, newsletter, dark mode et bien plus.

![L'Ordre des Ducs](https://img.shields.io/badge/Next.js-15-black) ![React 19](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-teal)

## ✨ Fonctionnalités

- 🏠 **7 pages complètes** : Accueil, À propos, Histoire du bras de fer, Événements, Galerie, Rejoindre, Contact
- ⚔️ **Page dédiée à l'histoire du bras de fer en France** (timeline de l'Antiquité aux championnats actuels, règles du duel)
- 🌗 **Dark mode / Light mode** avec mémorisation du choix (localStorage + anti-flash au chargement)
- 🎞 **Animations fluides** (Framer Motion) : parallaxe, apparitions au scroll, compteurs animés
- 📅 **Calendrier interactif** des événements (navigation mois par mois, détail par jour, code couleur par catégorie)
- ⏱ **Compte à rebours** du prochain événement
- 🏅 **Bandeau « esprit de l'Ordre »** sans chiffres inventés (ajoute tes vrais chiffres dans `STATS` quand tu les connais)
- 📲 **QR code** généré côté client, pointant vers https://www.instagram.com/ordre.des.ducs/
- 📸 Section « Suivez-nous sur Instagram » : aperçus de posts, compteur d'abonnés, bouton animé
- 🗺 **Carte interactive de Dijon** (OpenStreetMap, sans clé API)
- 💌 Newsletter, formulaire d'adhésion, formulaire de contact, FAQ animée
- 🤝 Espace partenaires
- ♿ **Accessibilité** : focus visibles, aria-labels, lien d'évitement, `prefers-reduced-motion`
- 🔎 **SEO** : metadata par page, sitemap.xml, robots.txt, JSON-LD
- 📱 100 % responsive (mobile / tablette / desktop)

## 🧰 Stack technique

| Techno | Rôle |
|---|---|
| Next.js 15 (App Router) | Framework React full-stack |
| React 19 | Interface utilisateur |
| TypeScript | Typage strict |
| Tailwind CSS | Styles & thème sombre/clair |
| Framer Motion | Animations & transitions |
| Lucide Icons | Icônes |
| qrcode.react | Génération du QR code |

> ℹ️ La demande initiale mentionnait GSAP : les animations sont ici réalisées avec **Framer Motion**, parfaitement intégré à React/Next.js (SSR, layout animations, apparitions au scroll). Le portage vers GSAP reste possible sans changer la structure.

## 🚀 Démarrage rapide

Prérequis : Node.js 18.18+ (20 recommandé).

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) 🎉

Build de production :

```bash
npm run build
npm start
```

## 🗂 Arborescence

```
ordre-des-duc-/
├── src/
│   ├── app/
│   │   ├── a-propos/page.tsx    # À propos : histoire, valeurs, timeline, bureau
│   │   ├── contact/page.tsx     # Contact : formulaire, coordonnées, carte Dijon
│   │   ├── evenements/page.tsx  # Calendrier interactif + liste passés/futurs
│   │   ├── galerie/page.tsx     # Galerie photos/vidéos + CTA Instagram
│   │   ├── histoire/page.tsx    # ⚔️ L'histoire du bras de fer en France
│   │   ├── rejoindre/page.tsx   # Adhésion : tarifs, formulaire, FAQ, QR code
│   │   ├── icon.svg             # Favicon (écusson couronné)
│   │   ├── layout.tsx           # Layout racine : fonts, thème, navbar, footer, SEO
│   │   ├── page.tsx             # Accueil
│   │   ├── robots.ts / sitemap.ts
│   │   └── globals.css          # Styles globaux, boutons, cartes, motifs
│   ├── components/              # 20+ composants réutilisables
│   └── lib/
│       ├── data.ts              # ⭐ TOUT le contenu éditable du site
│       └── utils.ts             # Helpers (dates FR, styles par catégorie)
├── next.config.ts               # Images distantes autorisées
├── tailwind.config.ts           # Thème : bordeaux, or, nuit, parchemin
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## 🎨 Personnaliser le contenu

**Tout le contenu se trouve dans `src/lib/data.ts`** — tu n'as jamais besoin de toucher aux composants :

| Quoi | Où |
|---|---|
| Nom, slogan, Instagram, e-mail, adresse, année de fondation | `ASSO` |
| Événements (dates, lieux, catégories) | `EVENTS` |
| Membres du bureau | `BUREAU` |
| Timeline de l'association | `ASSO_TIMELINE` |
| Timeline du bras de fer | `BRASDEFER_TIMELINE` |
| Règles du duel | `BRASDEFER_RULES` |
| FAQ | `FAQ` |
| Partenaires | `PARTNERS` |
| Galerie photos / vidéos | `GALLERY` / `GALLERY_VIDEOS` |
| Tarifs d'adhésion | `ADHESION` |
| Compte d'abonnés Instagram (simulé) | `ASSO.followers` |
| Bandeau « esprit » (mets tes vrais chiffres ici) | `STATS` |

### Couleurs

Modifie les palettes dans `tailwind.config.ts` : `bordeaux`, `gold`, `nuit`, `parchemin`.

### Photos

Les images actuelles sont des **placeholders aléatoires** (picsum.photos). Remplace les URLs dans `data.ts` et `about-preview.tsx` par tes vraies photos (dossier `public/` recommandé, ex. `/photos/bureau-1.jpg` puis retire `https://picsum.photos/...`).

### QR code

Généré avec `qrcode.react` dans `src/components/qr-card.tsx`. La cible se change dans `data.ts` → `ASSO.instagramUrl` (ou passe une prop `value` à `<QRCard />`).

### Formulaires

Les formulaires (adhésion, contact, newsletter) **simulent l'envoi côté client**. Des commentaires `TODO backend` indiquent où brancher un vrai service : API Route Next.js, Formspree, Google Forms, Brevo/Mailchimp…

## 🌐 Déploiement

**Vercel (recommandé, gratuit)** :
1. Va sur [vercel.com/new](https://vercel.com/new) et connecte ton compte GitHub
2. Importe le dépôt `ordre-des-duc-`
3. Vercel détecte Next.js automatiquement → **Deploy** ✅

Pense à mettre à jour `SITE_URL` dans `src/app/layout.tsx`, `sitemap.ts` et `robots.ts` avec ton domaine final.

## 📄 Licence & crédits

Contenu de démonstration : noms du bureau fictifs (inspirés des communes de Bourgogne), événements et partenaires d'exemple — à remplacer par les vraies données de l'association. **Aucun chiffre inventé** (membres, tournois, événements) : le bandeau d'accueil présente l'esprit de l'asso tant que tu ne connais pas ses vraies statistiques.

Fait avec ❤️ à Dijon.
