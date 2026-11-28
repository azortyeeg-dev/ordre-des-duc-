// =====================================================================
//  DONNÉES CENTRALES DU SITE — L'ORDRE DES DUCS
// ---------------------------------------------------------------------
//  ⭐ Modifie ce fichier pour personnaliser l'intégralité du contenu :
//  textes, événements, bureau, FAQ, partenaires, galerie… sans toucher
//  aux composants React.
// =====================================================================

export const ASSO = {
  name: "L'Ordre des Ducs",
  initials: "ODD",
  tagline: "La tradition bourguignonne, l'esprit étudiant",
  city: "Dijon",
  founded: 2018,
  email: "contact@ordredesducs.fr",
  address: "18 rue des Ducs, 21000 Dijon",
  instagramUrl: "https://www.instagram.com/ordre.des.ducs/",
  instagramHandle: "@ordre.des.ducs",
  // ← Compteur d'abonnés simulé : mets ici la vraie valeur
  followers: 1240,
  description:
    "Association étudiante dijonnaise inspirée de l'épopée des Ducs de Bourgogne : tournois de bras de fer, soirées mémorables, patrimoine et esprit de corps.",
};

/** Liens de la barre de navigation */
export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/histoire", label: "Bras de fer" },
  { href: "/evenements", label: "Événements" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

/** Valeurs affichées sur l'accueil et la page « À propos » */
export const VALUES = [
  {
    title: "Tradition",
    description:
      "Nous perpétuons l'héritage des Ducs de Bourgogne et les grandes traditions étudiantes dijonnaises.",
    icon: "Crown",
  },
  {
    title: "Convivialité",
    description:
      "Le comptoir, la tablée, le bras de fer : chez nous, tout est prétexte à partager un bon moment.",
    icon: "Wine",
  },
  {
    title: "Dépassement de soi",
    description:
      "Sur la table de bras de fer comme à l'examen : courage, discipline et fair-play.",
    icon: "TrendingUp",
  },
  {
    title: "Solidarité",
    description:
      "L'Ordre protège les siens : tutorat, coups de main et actions caritatives toute l'année.",
    icon: "HeartHandshake",
  },
] as const;

/** Membres du bureau — photos factices : remplace par tes vraies photos */
export const BUREAU = [
  {
    name: "Gauthier de Montfaucon",
    role: "Président · Duc de la Table",
    quote: "« Que la table soit dressée ! »",
    image: "https://picsum.photos/seed/odd-bureau-1/480/480",
  },
  {
    name: "Alix de Chenôve",
    role: "Vice-Présidente · Duchesse des Arts",
    quote: "« La Bourgogne a du panache. »",
    image: "https://picsum.photos/seed/odd-bureau-2/480/480",
  },
  {
    name: "Matthieu de Talant",
    role: "Secrétaire Général",
    quote: "« Tout est écrit, tout est archivé. »",
    image: "https://picsum.photos/seed/odd-bureau-3/480/480",
  },
  {
    name: "Camille de l'Ouche",
    role: "Trésorière",
    quote: "« Or compté, amitié durable. »",
    image: "https://picsum.photos/seed/odd-bureau-4/480/480",
  },
  {
    name: "Léo de Beaune",
    role: "Responsable Événements",
    quote: "« Une soirée par semaine, minimum. »",
    image: "https://picsum.photos/seed/odd-bureau-5/480/480",
  },
  {
    name: "Sarah d'Auxonne",
    role: "Responsable Communication",
    quote: "« Le Duché raconte sa légende. »",
    image: "https://picsum.photos/seed/odd-bureau-6/480/480",
  },
  {
    name: "Malik de Semur",
    role: "Capitaine Bras de Fer",
    quote: "« Le bras ne tremble jamais. »",
    image: "https://picsum.photos/seed/odd-bureau-7/480/480",
  },
  {
    name: "Chloé de Dijon",
    role: "Responsable Partenariats",
    quote: "« Le Duché se dote d'alliés. »",
    image: "https://picsum.photos/seed/odd-bureau-8/480/480",
  },
];

export type EventCategory = "Soirée" | "Tournoi" | "Culture" | "Solidarité";

export type AssoEvent = {
  id: string;
  title: string;
  description: string;
  /** Date ISO : "AAAA-MM-JJTHH:mm:ss" */
  date: string;
  location: string;
  category: EventCategory;
  image: string;
};

/** ⚠️ Dates de démonstration (2025-2027) : adapte-les à ton agenda réel */
export const EVENTS: AssoEvent[] = [
  {
    id: "integration-2026",
    title: "Week-end d'Intégration des Recrues",
    description:
      "Deux jours d'épreuves dignes des anciens Ducs : jeux géants, rallye de Dijon et grande soirée de bienvenue pour les nouveaux étudiants.",
    date: "2026-09-26T10:00:00",
    location: "Campus & centre-ville de Dijon",
    category: "Soirée",
    image: "https://picsum.photos/seed/odd-event-1/800/450",
  },
  {
    id: "intronisation-2026",
    title: "Grande Soirée d'Intronisation",
    description:
      "La cérémonie (très) officielle où chaque recrue prête serment à l'Ordre : buzzer, toges de papier et coupes de champagne sans alcool.",
    date: "2026-10-16T20:00:00",
    location: "Le Donjon — salle associative",
    category: "Soirée",
    image: "https://picsum.photos/seed/odd-event-2/800/450",
  },
  {
    id: "tournoi-2026",
    title: "Tournoi de Bras de Fer des Ducs — Édition VII",
    description:
      "Le rendez-vous de l'automne dijonnais : catégories dames et messieurs, arbitres diplomés de l'Ordre, buvette et tombola solidaire.",
    date: "2026-11-19T18:30:00",
    location: "Forge & Musculation Dijon",
    category: "Tournoi",
    image: "https://picsum.photos/seed/odd-event-3/800/450",
  },
  {
    id: "marche-noel-2026",
    title: "Stand solidaire du Marché de Noël",
    description:
      "Vin chaud sans alcool, crêpes et écussons peints à la main : toute la recette est reversée aux associations caritatives locales.",
    date: "2026-12-06T10:00:00",
    location: "Place Darcy, Dijon",
    category: "Solidarité",
    image: "https://picsum.photos/seed/odd-event-4/800/450",
  },
  {
    id: "saint-vincent-2027",
    title: "Soirée Saint-Vincent des Étudiants",
    description:
      "Hommage aux vignerons bourguignons : dégustation guidée, spécialités du terroir et contes de la cuvée par les anciens de l'Ordre.",
    date: "2027-01-22T19:00:00",
    location: "Taverne du Comptoir des Ducs",
    category: "Culture",
    image: "https://picsum.photos/seed/odd-event-5/800/450",
  },
  {
    id: "olympiades-2025",
    title: "Olympiades inter-associations",
    description:
      "L'Ordre a défendu ses couleurs contre les autres asso du campus : course de brouettes, tir à la corde et… bras de fer bien sûr.",
    date: "2025-03-15T14:00:00",
    location: "Stade universitaire de Dijon",
    category: "Tournoi",
    image: "https://picsum.photos/seed/odd-event-6/800/450",
  },
  {
    id: "bal-des-ducs-2025",
    title: "Bal des Ducs — Édition V",
    description:
      "Plus de 400 étudiants, DJ jusqu'au bout de la nuit, photomaton doré et la traditionnelle valse d'ouverture. Une légende du campus.",
    date: "2025-05-10T20:00:00",
    location: "Parc de la Colombière, Dijon",
    category: "Soirée",
    image: "https://picsum.photos/seed/odd-event-7/800/450",
  },
  {
    id: "tournoi-2025",
    title: "Tournoi de Bras de Fer des Ducs — Édition VI",
    description:
      "64 participants, 3 heures de duels acharnés et une finale restée dans les annales. Malik de Semur conserve son titre.",
    date: "2025-11-20T18:30:00",
    location: "Forge & Musculation Dijon",
    category: "Tournoi",
    image: "https://picsum.photos/seed/odd-event-8/800/450",
  },
];

/** Chiffres clés (compteurs animés sur l'accueil) */
export const STATS = [
  { label: "Membres actifs", value: 150, suffix: "+" },
  { label: "Événements par an", value: 20, suffix: "+" },
  { label: "Éditions du Tournoi des Ducs", value: 6, suffix: "" },
  { label: "Années d'histoire", value: 8, suffix: "" },
];

/** Aperçus de posts Instagram (factices) pour la section réseaux sociaux */
export const INSTA_POSTS = [
  {
    id: 1,
    image: "https://picsum.photos/seed/odd-insta-1/600/600",
    likes: 248,
    comments: 31,
    caption: "La table est dressée ⚔️ Que le meilleur l'emporte !",
  },
  {
    id: 2,
    image: "https://picsum.photos/seed/odd-insta-2/600/600",
    likes: 512,
    comments: 64,
    caption: "Intronisation des recrues 🍷 Bienvenue dans l'Ordre !",
  },
  {
    id: 3,
    image: "https://picsum.photos/seed/odd-insta-3/600/600",
    likes: 389,
    comments: 47,
    caption: "Malik en finale : le bras ne tremble jamais 💪🏆",
  },
  {
    id: 4,
    image: "https://picsum.photos/seed/odd-insta-4/600/600",
    likes: 604,
    comments: 88,
    caption: "Bal des Ducs : 400 étudiants, une seule nuit 🎉",
  },
  {
    id: 5,
    image: "https://picsum.photos/seed/odd-insta-5/600/600",
    likes: 197,
    comments: 22,
    caption: "Rallye du patrimoine dans les rues de Dijon 🏛️",
  },
  {
    id: 6,
    image: "https://picsum.photos/seed/odd-insta-6/600/600",
    likes: 321,
    comments: 29,
    caption: "Marché de Noël solidaire : merci à tous 🎁❤️",
  },
];

/** Partenaires de l'association (noms fictifs de démonstration) */
export const PARTNERS = [
  { name: "Le Comptoir des Ducs", type: "Bar partenaire" },
  { name: "Forge & Musculation Dijon", type: "Salle de sport" },
  { name: "Brasserie de Bourgogne", type: "Boissons" },
  { name: "Campus Dijon Métropole", type: "Institution" },
  { name: "Boulangerie du Centre", type: "Restauration" },
  { name: "Imprimerie Guillaume", type: "Services" },
];

/** Timeline de l'association (page À propos) */
export const ASSO_TIMELINE = [
  {
    year: "2018",
    title: "La fondation de l'Ordre",
    text: "Six amis de campus, un comptoir de bistrot et une idée fixe : recréer l'esprit des grandes cours des Ducs de Bourgogne. L'Ordre des Ducs est né.",
  },
  {
    year: "2019",
    title: "Le premier tournoi de bras de fer",
    text: "Sur une table de la cité universitaire, l'édition I du Tournoi des Ducs rassemble 40 étudiants. La légende est lancée.",
  },
  {
    year: "2021",
    title: "Le retour du Duché",
    text: "Après la pause sanitaire, l'Ordre revient plus fort : nouvelles associations partenaires, soirées à guichets fermés et esprit renouvelé.",
  },
  {
    year: "2023",
    title: "Le Gala des Ducs",
    text: "Premier gala costumé à thème médiéval : 300 invités, orchestre live et la traditionnelle « Table des Braves » dressée pour l'occasion.",
  },
  {
    year: "2025",
    title: "L'Ordre s'ouvre à la ville",
    text: "Partenariats avec les commerces dijonnais, tournois ouverts à tous les campus et lancement du site officiel de l'Ordre.",
  },
  {
    year: "Aujourd'hui",
    title: "À toi d'écrire la suite",
    text: "150+ membres actifs, 20+ événements par an et toujours la même devise : la table est dressée — rejoins-nous !",
  },
];

/** Timeline de l'histoire du bras de fer (page Histoire) */
export const BRASDEFER_TIMELINE = [
  {
    year: "≈ 2000 av. J.-C.",
    title: "Les origines antiques",
    text: "Dans les tombes de Beni Hassan, en Égypte, des fresques représentent des épreuves de bras opposés : l'ancêtre mythique du bras de fer.",
  },
  {
    year: "Antiquité",
    title: "Grecs et Romains",
    text: "Les épreuves de force ponctuent banquets et jeux. Le duel de bras s'impose comme un test de courage dans tout le bassin méditerranéen.",
  },
  {
    year: "XIXe – XXe siècle",
    title: "Le comptoir du bistrot français",
    text: "Le bras de fer devient un rituel populaire : après la pétanque, à la sortie de l'atelier ou autour d'un verre, on « en découd » à table.",
  },
  {
    year: "1952",
    title: "La naissance du sport moderne",
    text: "À Petaluma (Californie), dans la taverne Gilardi, le journaliste Bill Soberanes organise la première compétition officielle : le bras de fer entre dans l'ère sportive.",
  },
  {
    year: "Années 1960-70",
    title: "L'essor mondial",
    text: "Les championnats s'internationalisent, les fédérations se créent et la discipline conquiert l'Europe — puis la France, du bistrot aux salles de sport.",
  },
  {
    year: "1987",
    title: "Over the Top",
    text: "Le film de Sylvester Stallone fait du bras de fer un phénomène de société. En France, les clubs de force athlétique ouvrent leurs tables aux duellistes.",
  },
  {
    year: "Années 2000",
    title: "Codification et féminisation",
    text: "La discipline se structure : préhension arbitre, fautes définies, catégories de poids. Les femmes s'y imposent avec leurs propres championnats.",
  },
  {
    year: "Aujourd'hui",
    title: "Un sport de force reconnu",
    text: "En France, le bras de fer est porté par la commission dédiée de la Fédération Française de Force (FFForce) : championnats de France, sélections, catégories bras droit et bras gauche.",
  },
  {
    year: "2019 →",
    title: "Le bras de fer étudiant",
    text: "Dans les campus, les associations étudiantes — dont l'Ordre des Ducs à Dijon — en font le symbole de la convivialité : tournois, fair-play et bravades amicales.",
  },
];

/** Règles essentielles du duel (page Histoire) */
export const BRASDEFER_RULES = [
  {
    title: "La prise",
    text: "Les mains sont alignées et verrouillées par l'arbitre (la « préhension »). Personne ne plie les doigts : le duel part d'une position parfaitement équitable.",
    icon: "Handshake",
  },
  {
    title: "Le coude",
    text: "Le coude reste posé sur le coussin pendant toute l'épreuve. Le décoller, c'est une faute — et souvent la fin du duel.",
    icon: "Anchor",
  },
  {
    title: "Les fautes",
    text: "Faux départ, ouverture de la main, coude qui glisse : deux avertissements et la manche est perdue. Le fair-play est roi à l'Ordre.",
    icon: "ShieldAlert",
  },
  {
    title: "Catégories & manches",
    text: "Poids et sexes séparés, bras droit ou bras gauche. Le duel se joue au meilleur des trois manches — tension garantie.",
    icon: "Trophy",
  },
];

/** FAQ (page Rejoindre) */
export const FAQ = [
  {
    q: "Qui peut rejoindre l'Ordre des Ducs ?",
    a: "Tous les étudiants de Dijon et sa région, quel que soit le campus ou la filière. Les non-étudiants peuvent adhérer en tant qu'« alliés du Duché ».",
  },
  {
    q: "Combien coûte l'adhésion ?",
    a: "15 € l'année pour les étudiants (25 € pour les non-étudiants). Elle comprend l'accès prioritaire aux soirées, le kit du Duc, les tarifs partenaires et le droit de vote à l'Assemblée Générale.",
  },
  {
    q: "Faut-il être très fort pour faire du bras de fer ?",
    a: "Non ! Le bras de fer est d'abord une affaire de technique, d'agilité et de fair-play. Nos tournois sont ouverts à tous les gabarits, avec un arbitrage bienveillant.",
  },
  {
    q: "Le bras de fer est-il dangereux ?",
    a: "Encadré, non. Chaque duel est précédé d'un échauffement et d'une prise vérifiée par un arbitre, sur table équipée de coussins. Les consignes de sécurité sont rappelées avant chaque manche.",
  },
  {
    q: "Comment s'inscrire aux événements ?",
    a: "Le plus simple : un message sur Instagram @ordre.des.ducs, ou le formulaire d'adhésion du site. Les membres reçoivent un rappel avant chaque événement.",
  },
  {
    q: "Peut-on venir aux soirées sans être membre ?",
    a: "Bien sûr ! La plupart de nos soirées sont ouvertes à tous. Certaines soirées internes (intronisation, gala) restent réservées aux membres — une raison de plus pour rejoindre l'Ordre.",
  },
];

export type GalleryCategory = "Soirées" | "Tournois" | "Vie d'asso";

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
  /** true = image large (2 colonnes) */
  span?: boolean;
};

/** Galerie photos (images factices : remplace par tes vraies photos) */
export const GALLERY: GalleryItem[] = [
  { src: "https://picsum.photos/seed/odd-gal-1/900/700", alt: "Finale du tournoi de bras de fer", category: "Tournois", span: true },
  { src: "https://picsum.photos/seed/odd-gal-2/700/900", alt: "Soirée d'intronisation", category: "Soirées" },
  { src: "https://picsum.photos/seed/odd-gal-3/700/900", alt: "Le bureau à la Journée des associations", category: "Vie d'asso" },
  { src: "https://picsum.photos/seed/odd-gal-4/900/700", alt: "Le Bal des Ducs", category: "Soirées", span: true },
  { src: "https://picsum.photos/seed/odd-gal-5/700/700", alt: "Échauffement avant le duel", category: "Tournois" },
  { src: "https://picsum.photos/seed/odd-gal-6/700/700", alt: "Pique-nique de rentrée", category: "Vie d'asso" },
  { src: "https://picsum.photos/seed/odd-gal-7/700/700", alt: "Le stand solidaire du marché de Noël", category: "Vie d'asso" },
  { src: "https://picsum.photos/seed/odd-gal-8/700/900", alt: "Le trophée des champions", category: "Tournois" },
  { src: "https://picsum.photos/seed/odd-gal-9/900/700", alt: "Visite guidée du patrimoine dijonnais", category: "Vie d'asso", span: true },
  { src: "https://picsum.photos/seed/odd-gal-10/700/700", alt: "Soirée à thème médiéval", category: "Soirées" },
  { src: "https://picsum.photos/seed/odd-gal-11/700/700", alt: "L'arbitre vérifie la prise", category: "Tournois" },
  { src: "https://picsum.photos/seed/odd-gal-12/700/900", alt: "Après-soirée sur les quais", category: "Soirées" },
];

/** Vidéos de la galerie (liens à remplacer par tes vraies vidéos) */
export const GALLERY_VIDEOS = [
  {
    title: "L'édition VI du Tournoi des Ducs en 60 secondes",
    duration: "1:02",
    thumb: "https://picsum.photos/seed/odd-vid-1/800/450",
    link: "https://www.instagram.com/ordre.des.ducs/",
  },
  {
    title: "Aftermovie du Bal des Ducs",
    duration: "2:45",
    thumb: "https://picsum.photos/seed/odd-vid-2/800/450",
    link: "https://www.instagram.com/ordre.des.ducs/",
  },
  {
    title: "Les coulisses d'une intronisation",
    duration: "1:38",
    thumb: "https://picsum.photos/seed/odd-vid-3/800/450",
    link: "https://www.instagram.com/ordre.des.ducs/",
  },
];

/** Informations d'adhésion (page Rejoindre) */
export const ADHESION = {
  priceStudent: "15 €",
  pricePublic: "25 €",
  period: "1 an (de septembre à septembre)",
  included: [
    "Accès prioritaire à toutes les soirées de l'Ordre",
    "Participation au Tournoi de Bras de Fer des Ducs",
    "Le kit du Duc : écusson, bracelet et goodies",
    "Tarifs partenaires (bars, salle de sport, brasserie)",
    "Droit de vote à l'Assemblée Générale",
  ],
};
