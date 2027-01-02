import { albums } from "./albums";
import { thumbs } from "./thumbs";
import type { Locale, Localized } from "./i18n";

export const categories = ["video", "photo", "motion"] as const;
export type ProjectCategory = (typeof categories)[number];

export const categoryLabels: Record<ProjectCategory, Localized> = {
  video: { fr: "Vidéo", en: "Video" },
  photo: { fr: "Photo", en: "Photography" },
  motion: { fr: "Motion design", en: "Motion design" },
};

/**
 * Vidéo hébergée sur YouTube ou Vimeo (seul l'identifiant est stocké),
 * ou fichier servi par le site lui-même ("file" : `id` = chemin dans /public).
 */
export type Video = {
  provider: "youtube" | "vimeo" | "file";
  id: string;
  /** Image affichée avant la lecture (vidéos "file" uniquement). */
  poster?: string;
  /** Format vertical 9:16 (Shorts, Reels). */
  vertical?: boolean;
  /** Légende affichée sous la vidéo quand un projet en contient plusieurs. */
  label?: Localized;
};

export type Image = {
  /** Chemin dans /public, ex. "/projects/mon-projet/cover.jpg" */
  src: string;
  width: number;
  height: number;
  alt: Localized;
};

export type Project = {
  /** Identifiant d'URL, commun aux deux langues : /fr/projects/<slug> et /en/projects/<slug> */
  slug: string;
  title: Localized;
  category: ProjectCategory;
  /** Année de mise en ligne ; une période (« 2024–2025 ») quand les vidéos s'étalent sur plusieurs années. */
  year: number | string;
  client?: string;
  role?: Localized;
  summary: Localized;
  description?: Localized<string[]>;
  /** Mis en avant sur la page d'accueil */
  featured?: boolean;
  cover?: Image;
  video?: Video;
  /** Plusieurs vidéos (série, épisodes) : remplace `video`. */
  videos?: Video[];
  gallery?: Image[];
  credits?: { role: Localized; name: string }[];
};

/** Vidéo YouTube. */
function yt(id: string, opts: { vertical?: boolean; label?: Localized } = {}): Video {
  return { provider: "youtube", id, ...opts };
}

/** Miniature YouTube (1280 × 720) en attendant des visuels maison. */
function ytCover(id: string, alt: Localized): Image {
  return { src: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, width: 1280, height: 720, alt };
}

/** Miniature verticale d'un Short YouTube (9:16) : la vignette du projet s'affiche alors en portrait. */
function ytVerticalCover(id: string, alt: Localized, size: { width: number; height: number } = { width: 948, height: 1687 }): Image {
  return { src: `https://i.ytimg.com/vi/${id}/oardefault.jpg`, ...size, alt };
}

/** Rémi gère chaque projet de A à Z. */
const ROLE_VIDEO: Localized = {
  fr: "Conception, réalisation, tournage, montage, étalonnage, motion design",
  en: "Concept, direction, filming, editing, colour grading, motion design",
};

// L'ordre du tableau est l'ordre d'affichage.
const ROLE_PHOTO: Localized = {
  fr: "Prise de vue, sélection, retouche et étalonnage photo",
  en: "Photography, selection, retouching and colour grading",
};

/** Album photo : la première image sert de couverture, les suivantes forment la galerie. */
function album(slug: keyof typeof albums, name: Localized): { cover: Image; gallery: Image[] } {
  const imgs = albums[slug].map((img, i) => ({
    ...img,
    alt: { fr: `${name.fr}, photo ${i + 1}`, en: `${name.en}, photo ${i + 1}` },
  }));
  return { cover: imgs[0], gallery: imgs.slice(1) };
}

const allProjects: Project[] = [
  {
    slug: "24h-chrono-kevin-louis",
    title: { fr: "24h Chrono – Kévin Louis", en: "24h Chrono – Kévin Louis" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Une journée entière avec un franchisé à la tête de deux agences en Alsace : un documentaire de 30 minutes.",
      en: "A full day with a franchisee running two agencies in Alsace: a 30-minute documentary.",
    },
    description: {
      fr: [
        "« 24h Chrono, dans la peau d'un franchisé » montre le métier tel qu'il se vit, à ceux qui envisagent de se lancer. Dans cet épisode, je suis Kévin Louis entre Mulhouse et Colmar : l'équipe au bureau le matin, un fournisseur, un choix de meubles avec une cliente, un chantier, puis le bilan dans les ruelles de Colmar.",
        "J'ai filmé la journée comme elle venait. Au bureau et en voiture, les échanges sont couverts sous deux angles pour garder le naturel de la conversation.",
        "Au montage, j'ai ramené la journée à 30 minutes, découpées en chapitres avec un habillage aux couleurs de la marque. L'étalonnage relie des lumières très différentes, du bureau au plein soleil.",
      ],
      en: [
        "“24h Chrono” shows the job as it is really lived, for people thinking of starting out. In this episode I follow Kévin Louis between Mulhouse and Colmar: the team at the office in the morning, a supplier, choosing furniture with a client, a building site, then a look back at the day in the streets of Colmar.",
        "I filmed the day as it unfolded. At the office and in the car, conversations are covered from two angles so they stay natural.",
        "In the edit I brought the day down to 30 minutes, split into chapters with graphics in the brand's colours. The grade ties together very different light, from the office to full sun.",
      ],
    },
    featured: true,
    video: yt("j7XPq2DYCH4"),
    cover: ytCover("j7XPq2DYCH4", { fr: "Kévin Louis sur un chantier", en: "Kévin Louis on a building site" }),
  },
  {
    slug: "naissance-artibox",
    title: { fr: "La naissance d'ArtiBox", en: "The birth of ArtiBox" },
    category: "video",
    year: 2024,
    client: "ArtiBox · Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Un film documentaire de 12 minutes sur la création d'ArtiBox, la plateforme qui relie artisans et entreprises du bâtiment.",
      en: "A 12-minute documentary on the making of ArtiBox, the platform connecting tradespeople and construction companies.",
    },
    description: {
      fr: [
        "ArtiBox est née d'un problème concret : aider les franchisés à trouver des artisans. Le film raconte le chemin, du premier annuaire au club, puis à la bourse aux chantiers et à l'application mobile, avec ses reports et ses changements de cap.",
        "Le récit s'ouvre comme un film de science-fiction, avec une planète puis une carte de France qui se peuple de franchisés en motion design. Il passe ensuite aux interviews du fondateur et de l'équipe, filmées sous plusieurs angles.",
        "Pour rendre visible une histoire faite de réunions et de code, j'ai mis en scène des séquences : les SMS qui s'affichent à l'écran, le carnet où l'idée se dessine, le nom qui se cherche au tableau. Le carnet revient tout au long du film et sert de fil rouge.",
      ],
      en: [
        "ArtiBox started from a real problem: helping franchisees find tradespeople. The film tells the whole journey, from a first directory to a club, then a job marketplace and a mobile app, including the delays and changes of direction.",
        "It opens like a science-fiction film, with a planet and then a map of France filling up with franchisees in motion design. It then moves to interviews with the founder and the team, shot from several angles.",
        "To make a story of meetings and code visible, I staged scenes: text messages appearing on screen, the notebook where the idea takes shape, the name being worked out on a whiteboard. The notebook returns throughout the film as its guiding thread.",
      ],
    },
    featured: true,
    video: yt("1H4Jmd9ai7g"),
    cover: ytCover("1H4Jmd9ai7g", { fr: "Documentaire ArtiBox", en: "ArtiBox documentary" }),
  },
  {
    slug: "soyons-franchises",
    title: { fr: "Soyons Franchisés", en: "Soyons Franchisés" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Une série de portraits verticaux où des franchisés racontent leur lancement, pour les réseaux sociaux.",
      en: "A series of vertical portraits in which franchisees talk about getting started, made for social media.",
    },
    description: {
      fr: [
        "Alizée vient d'ouvrir à Liège et fait le bilan de ses cinq premiers mois. Florent se prépare à devenir le premier franchisé du réseau au Luxembourg. Chaque épisode, de deux minutes et demie environ, laisse une personne raconter son parcours avec ses propres mots.",
        "J'ai gardé un cadre très simple, un fauteuil et un fond clair, pour que toute l'attention aille au visage et à la parole. Deux valeurs de plan, large et serrée, donnent le rythme sans couper le propos.",
        "La phrase la plus forte ouvre l'épisode avant le générique, pour accrocher dès les premières secondes. J'ai conçu l'habillage de la série : nom animé derrière la personne détourée, questions en cartons, sous-titres pour une lecture sans le son.",
      ],
      en: [
        "Alizée has just opened in Liège and looks back at her first five months. Florent is getting ready to become the network's first franchisee in Luxembourg. Each episode, around two and a half minutes long, lets one person tell their story in their own words.",
        "I kept the set very simple, an armchair and a light background, so that all the attention goes to the face and the words. Two shot sizes, wide and tight, set the pace without interrupting the speaker.",
        "The strongest line opens the episode before the titles, to hook viewers in the first seconds. I designed the series graphics: animated name behind the cut-out speaker, questions on cards, subtitles for watching without sound.",
      ],
    },
    videos: [
      yt("MRCvNmf3FNY", { vertical: true, label: { fr: "Alizée, 5 mois après son lancement", en: "Alizée, five months in" } }),
      yt("sfNazWBHiqI", { vertical: true, label: { fr: "Florent Dias, premier franchisé au Luxembourg", en: "Florent Dias, first franchisee in Luxembourg" } }),
    ],
    cover: ytVerticalCover("MRCvNmf3FNY", { fr: "Portrait d'Alizée", en: "Portrait of Alizée" }),
  },
  {
    slug: "mais-cest-qui",
    title: { fr: "Mais c'est qui ?", en: "Mais c'est qui ?" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Une série verticale qui présente les métiers du siège, et se termine par un quiz.",
      en: "A vertical series introducing the jobs at headquarters, ending with a quiz.",
    },
    description: {
      fr: [
        "Cette série met un visage et un métier sur les équipes du siège : Laurent, référent technique, et Sabrina, traffic manager SEA.",
        "Chaque épisode de deux minutes a deux temps. D'abord le métier, expliqué simplement. Ensuite un quiz où il faut associer un franchisé et sa ville, qui fait tomber le sérieux et montre la personne.",
        "J'ai créé l'identité de la série : fond en dégradé bleu, titres qui passent derrière la personne, panneaux d'agglomération et pastilles de réponse animés. Ce modèle se réutilise d'un épisode à l'autre.",
      ],
      en: [
        "This series puts a face and a job to the headquarters teams: Laurent, technical lead, and Sabrina, SEA traffic manager.",
        "Each two-minute episode has two parts. First the job, explained simply. Then a quiz matching franchisees with their towns, which drops the formality and shows the person.",
        "I created the identity of the series: blue gradient background, titles passing behind the speaker, animated town signs and answer badges. The template carries over from one episode to the next.",
      ],
    },
    videos: [
      yt("MpOZI6Nq3kk", { vertical: true, label: { fr: "Laurent, référent technique", en: "Laurent, technical lead" } }),
      yt("56qR0MI7DRs", { vertical: true, label: { fr: "Sabrina, traffic manager SEA", en: "Sabrina, SEA traffic manager" } }),
    ],
    cover: ytVerticalCover("MpOZI6Nq3kk", { fr: "Portrait de Laurent", en: "Portrait of Laurent" }),
  },
  {
    slug: "realisations-chantiers",
    title: { fr: "Réalisations chantiers", en: "Renovation showcases" },
    category: "video",
    year: "2024–2025",
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Des visites de rénovations terminées, racontées par les clients eux-mêmes, au format Reels et Shorts.",
      en: "Tours of finished renovations, told by the clients themselves, for Reels and Shorts.",
    },
    description: {
      fr: [
        "« Bienvenue chez… » : le client ouvre sa porte et raconte ses travaux. Une maison familiale à Annecy aux matières naturelles, l'appartement de Fabien, inoccupé depuis plus de dix ans avant son rachat, et la vieille maison de 80 m² d'Anne-Élise, en Gironde.",
        "Je filme les pièces comme en immobilier haut de gamme : mouvements lents au stabilisateur, lumière naturelle, détails de robinetterie, de carrelage et de bois. La voix du client guide la visite.",
        "Chez Fabien, les photos d'avant travaux apparaissent pendant qu'il en parle, et la comparaison se fait toute seule. Un titre manuscrit et une couleur choisie pour chaque lieu signent la série.",
      ],
      en: [
        "“Welcome to…”: the client opens the door and talks us through the work. A family home in Annecy full of natural materials, Fabien's apartment, empty for more than ten years before he bought it, and Anne-Élise's 80 m² old house near Bordeaux.",
        "I film the rooms like high-end property: slow gimbal moves, natural light, details of taps, tiles and wood. The client's voice leads the tour.",
        "At Fabien's, the “before” photos appear as he talks about them, and the comparison makes itself. A handwritten title and a colour chosen for each place give the series its signature.",
      ],
    },
    videos: [
      yt("cPlyNpOpCk8", { vertical: true, label: { fr: "Maison savoyarde, Annecy", en: "Savoyard house, Annecy" } }),
      yt("algKvQ-8YQw", { vertical: true, label: { fr: "L'appartement de Fabien", en: "Fabien's apartment" } }),
      yt("C5Mtv0WjWKM", { vertical: true, label: { fr: "Chez Anne-Élise, près de Bordeaux", en: "Anne-Élise's home, near Bordeaux" } }),
    ],
    cover: ytVerticalCover("cPlyNpOpCk8", { fr: "Maison rénovée", en: "Renovated house" }),
  },
  {
    slug: "24h-chrono-antoine-meteyer",
    title: { fr: "24h Chrono – Antoine Meteyer", en: "24h Chrono – Antoine Meteyer" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "25 minutes avec un franchisé entre la Creuse et la Charente, de l'agence à la réception de chantier.",
      en: "25 minutes with a franchisee between Creuse and Charente, from the office to the final site inspection.",
    },
    description: {
      fr: [
        "Antoine Meteyer dirige deux agences, autour de Guéret et d'Angoulême. L'épisode suit sa journée : la répartition des demandes au bureau, une grande bâtisse en rénovation, un premier rendez-vous chez des clients sinistrés par une inondation, un fournisseur, puis la réception d'un chantier.",
        "Le tournage enchaîne des lieux que je ne pouvais ni préparer ni éclairer : maison plongée dans la pénombre, chantier en cours, habitacle de voiture. Je filme ce qui se passe, au plus près, sans interrompre le travail.",
        "Les trajets en voiture sont devenus la colonne vertébrale du montage. C'est là qu'Antoine parle de sa première année difficile, puis du déclic. Entre ces échanges, les étapes de la journée sont annoncées par des titres courts.",
      ],
      en: [
        "Antoine Meteyer runs two agencies, around Guéret and Angoulême. The episode follows his day: sharing out requests at the office, a large building under renovation, a first meeting with clients whose home was flooded, a supplier, then signing off a finished site.",
        "The shoot moved through places I could neither prepare nor light: a house in near darkness, a site in progress, the inside of a car. I film what happens, up close, without interrupting the work.",
        "The car journeys became the backbone of the edit. That is where Antoine talks about his difficult first year, and then the turning point. Between these conversations, short titles announce each step of the day.",
      ],
    },
    video: yt("6JiqYw4QPfs"),
    cover: ytCover("6JiqYw4QPfs", { fr: "Antoine Meteyer", en: "Antoine Meteyer" }),
  },
  {
    slug: "artitour",
    title: { fr: "ArtiTour", en: "ArtiTour" },
    category: "video",
    year: "2024–2025",
    client: "ArtiBox",
    role: ROLE_VIDEO,
    summary: {
      fr: "La tournée d'ArtiBox à la rencontre des artisans, filmée à Annecy, Chartres et Bordeaux.",
      en: "ArtiBox on the road to meet tradespeople, filmed in Annecy, Chartres and Bordeaux.",
    },
    description: {
      fr: [
        "ArtiTour présente la plateforme ArtiBox aux artisans, loin des salles de réunion : au milieu des voitures de sport à Annecy, autour d'un barbecue et d'une partie de pétanque à Chartres, dans un centre de karting à Bordeaux.",
        "J'ai filmé ces rencontres sur le vif. À Annecy, tout se passe le soir, dans une salle sombre aux éclairages colorés : j'ai travaillé avec la lumière du lieu, les reflets des carrosseries et des plans serrés sur les gestes et les échanges.",
        "Chaque étape devient un film vertical de 1 min 30 à 2 min, où l'ambiance passe avant le discours.",
      ],
      en: [
        "ArtiTour introduces the ArtiBox platform to tradespeople, far from any meeting room: among sports cars in Annecy, around a barbecue and a game of pétanque in Chartres, at a karting centre in Bordeaux.",
        "I filmed these meet-ups as they happened. In Annecy everything takes place in the evening, in a dark venue with coloured lighting: I worked with the light on location, reflections on the bodywork and close shots of gestures and conversations.",
        "Each stop becomes a vertical film of 1:30 to 2 minutes, where the atmosphere comes before the pitch.",
      ],
    },
    videos: [
      yt("wgLBiQ0QUv8", { vertical: true, label: { fr: "Annecy", en: "Annecy" } }),
      yt("0Lh1PdnN8bQ", { vertical: true, label: { fr: "Chartres", en: "Chartres" } }),
      yt("212tTs6Zryw", { vertical: true, label: { fr: "Bordeaux", en: "Bordeaux" } }),
    ],
    cover: ytVerticalCover("wgLBiQ0QUv8", { fr: "ArtiTour à Annecy", en: "ArtiTour in Annecy" }, { width: 1080, height: 1920 }),
  },
  {
    slug: "franchising-belgium-2026",
    title: { fr: "Franchising Belgium 2026", en: "Franchising Belgium 2026" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Le film du salon de la franchise à Wavre, en Belgique, en un peu plus de deux minutes.",
      en: "The film of the franchise fair in Wavre, Belgium, in just over two minutes.",
    },
    description: {
      fr: [
        "Avenir Rénovations se développe en Belgique et tenait un stand au salon Franchising Belgium, à La Sucrerie de Wavre. Le film devait montrer l'ambiance du salon et donner envie à ceux qui n'avaient pas pu venir.",
        "J'ai filmé seul, entre les allées, les conférences et le stand : plans d'ambiance, échanges pris sur le vif et réactions de visiteurs au micro. Ce sont eux qui expliquent le mieux pourquoi le concept les intéresse.",
        "Au montage, j'alterne leurs témoignages avec la présentation du réseau, soutenue par des titres animés et des sous-titres.",
      ],
      en: [
        "Avenir Rénovations is growing in Belgium and had a booth at the Franchising Belgium fair, at La Sucrerie in Wavre. The film had to show the atmosphere and appeal to those who could not attend.",
        "I filmed on my own, between the aisles, the talks and the booth: atmosphere shots, candid conversations and visitors' reactions on the microphone. They are the ones who best explain why the concept interests them.",
        "In the edit I alternate their comments with the presentation of the network, supported by animated titles and subtitles.",
      ],
    },
    video: yt("9ouREFv4EfA"),
    cover: ytCover("9ouREFv4EfA", { fr: "Stand Avenir Rénovations", en: "Avenir Rénovations booth" }),
  },
  {
    slug: "franchise-expo-paris-2026",
    title: { fr: "Franchise Expo Paris 2026", en: "Franchise Expo Paris 2026" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Le salon de la franchise à Paris, résumé en deux minutes et demie.",
      en: "The Paris franchise fair, summed up in two and a half minutes.",
    },
    description: {
      fr: [
        "Franchise Expo Paris est un rendez-vous majeur pour recruter de nouveaux franchisés. Le film fait vivre le stand à ceux qui l'ont visité, et aux autres.",
        "Dans un hall bruyant et bondé, j'ai cherché la proximité : une poignée de main, une brochure qu'on feuillette, un projet qu'on explique. Des visiteurs répondent au micro et disent ce qui les a convaincus.",
        "Le film capte aussi un temps fort du salon : la remise du Ruban d'argent de la franchise au fondateur du réseau. Le montage avance vite, avec des sous-titres pour les réseaux sociaux.",
      ],
      en: [
        "Franchise Expo Paris is a major event for recruiting new franchisees. The film brings the booth to life for those who visited, and for everyone else.",
        "In a loud, crowded hall I looked for closeness: a handshake, a brochure being leafed through, a project being explained. Visitors answer on the microphone and say what won them over.",
        "The film also captures a highlight of the fair: the founder of the network receiving the Ruban d'argent franchise award. The edit moves fast, with subtitles for social media.",
      ],
    },
    video: yt("gvfeBfkkzY8"),
    cover: ytCover("gvfeBfkkzY8", { fr: "Franchise Expo Paris", en: "Franchise Expo Paris" }),
  },
  {
    slug: "facecam-entreprendre",
    title: { fr: "FaceCam – Entreprendre, ce n'est pas pour moi ?", en: "FaceCam – Entrepreneurship isn't for me?" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "35 secondes face caméra pour répondre à une idée reçue sur l'entrepreneuriat.",
      en: "35 seconds to camera to answer a common belief about starting a business.",
    },
    description: {
      fr: [
        "« Entreprendre, ce n'est pas pour moi » : la phrase s'affiche en grand dans la pièce, comme un obstacle. L'intervenant la regarde, se baisse et passe dessous pour venir parler à la caméra.",
        "Cette idée de mise en scène tient en quatre secondes et remplace une introduction. Pour que le titre paraisse vraiment présent dans la pièce, je l'ai intégré à l'image : il passe devant l'intervenant, puis derrière lui.",
        "La suite va droit au but, avec un changement de décor à mi-parcours, des mots-clés animés et des sous-titres.",
      ],
      en: [
        "“Starting a business isn't for me”: the sentence appears in large letters in the room, like an obstacle. The speaker looks at it, ducks and walks under it to talk to the camera.",
        "This staging idea takes four seconds and replaces an introduction. To make the title feel truly present in the room, I built it into the shot: it sits in front of the speaker, then behind him.",
        "The rest goes straight to the point, with a change of set halfway through, animated keywords and subtitles.",
      ],
    },
    video: yt("GIfSHi-37lQ", { vertical: true }),
    cover: ytVerticalCover("GIfSHi-37lQ", { fr: "Face caméra", en: "Face to camera" }),
  },
  {
    slug: "mariage-anais-valentin",
    title: { fr: "Film de mariage · Anaïs & Valentin", en: "Wedding film · Anaïs & Valentin" },
    category: "video",
    year: 2025,
    role: {
      fr: "Réalisation, tournage, montage, étalonnage",
      en: "Direction, filming, editing, colour grading",
    },
    summary: {
      fr: "Le film complet de leur mariage dans un château, des préparatifs à l'ouverture du bal.",
      en: "The full film of their château wedding, from the preparations to the first dance.",
    },
    description: {
      fr: [
        "En juin 2025, Anaïs et Valentin se marient à l'église, puis reçoivent leurs proches dans un château et ses jardins. La première partie du film raconte la journée en douze minutes : préparatifs, découverte de la mariée par son père, cérémonie, départ en voiture ancienne, vin d'honneur sous une verrière.",
        "Sur un mariage, rien ne se rejoue. J'ai suivi chaque moment en restant discret, de l'église sombre à la verrière en plein jour, puis à la piste de danse éclairée en couleur.",
        "Un « chapitre bonus » prolonge le film jusqu'à 35 minutes : messages filmés des proches, discours du dîner, ouverture du bal et un générique de fin qui garde les images les plus légères de la journée.",
      ],
      en: [
        "In June 2025, Anaïs and Valentin were married in church, then welcomed their guests at a château and its gardens. The first part of the film tells the story of the day in twelve minutes: preparations, the bride's father seeing her for the first time, ceremony, departure in a vintage car, drinks in a glasshouse.",
        "At a wedding, nothing can be replayed. I followed every moment while staying discreet, from a dark church to a glasshouse in daylight and then a dance floor in coloured light.",
        "A “bonus chapter” takes the film to 35 minutes: filmed messages from family and friends, dinner speeches, the first dance and end credits that keep the day's lighter moments.",
      ],
    },
    video: yt("814heXi7BVQ"),
    cover: ytCover("814heXi7BVQ", { fr: "Mariage d'Anaïs et Valentin", en: "Anaïs and Valentin's wedding" }),
  },
  {
    slug: "clip-use-me",
    title: { fr: "Use Me · Clip danse", en: "Use Me · Dance video" },
    category: "video",
    year: 2026,
    role: {
      fr: "Réalisation, tournage, montage, étalonnage",
      en: "Direction, filming, editing, colour grading",
    },
    summary: {
      fr: "Un clip de danse de 35 secondes avec Jade, tourné en extérieur et monté au rythme de la musique.",
      en: "A 35-second dance video with Jade, shot outdoors and cut to the music.",
    },
    description: {
      fr: [
        "Une danseuse, une place vide, un grand ciel bleu : j'ai voulu un décor minimal pour que le mouvement occupe toute l'image.",
        "Je varie les focales et les hauteurs de caméra, du grand-angle au plan serré, pour que chaque coupe relance la chorégraphie.",
        "Sur les accents de la musique, Jade se dédouble en plusieurs silhouettes qui se suivent ou se séparent. J'ai réalisé cet effet en postproduction et monté l'ensemble en 4K.",
      ],
      en: [
        "One dancer, an empty square, a big blue sky: I wanted a minimal setting so that movement fills the frame.",
        "I vary focal lengths and camera heights, from wide angle to close shots, so that every cut gives the choreography new energy.",
        "On the accents of the music, Jade splits into several figures that follow each other or move apart. I created this effect in post-production and edited the whole piece in 4K.",
      ],
    },
    video: yt("MSXImrZvDUE"),
    cover: ytCover("MSXImrZvDUE", { fr: "Clip danse Use Me avec Jade", en: "Use Me dance video with Jade" }),
  },
  {
    slug: "bref-entreprendre-seul",
    title: { fr: "Bref. J'ai essayé d'entreprendre seul", en: "Bref. I tried to go it alone" },
    category: "video",
    year: 2025,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Une fiction d'une minute, à la façon de « Bref », sur les galères de l'entrepreneur qui se lance seul.",
      en: "A one-minute comedy in the style of the French series “Bref” about the struggles of starting out alone.",
    },
    description: {
      fr: [
        "Un logo raté, un site trop lent, des clients introuvables, des papiers partout : un homme tente de lancer son entreprise de rénovation tout seul. Jusqu'au jour où il croise un franchisé.",
        "Le défi était de parler de franchise sans faire une publicité classique. J'ai repris les codes de « Bref » : voix off sèche, phrases courtes, un gag par plan.",
        "Chaque image est pensée pour une seule idée, comme crier à la fenêtre pour appeler des clients ou l'Urssaf qui retire le plaid du héros. Le montage suit le débit de la voix, à la seconde près.",
      ],
      en: [
        "A failed logo, a slow website, no clients in sight, paperwork everywhere: a man tries to start his renovation business on his own. Until the day he meets a franchisee.",
        "The challenge was to talk about franchising without making a classic advert. I borrowed the style of “Bref”: dry voice-over, short sentences, one gag per shot.",
        "Every image carries a single idea, such as shouting out of the window to call for clients, or the tax office pulling away the hero's blanket. The edit follows the pace of the voice to the second.",
      ],
    },
    video: yt("urMrgJgsvWA"),
    cover: ytCover("urMrgJgsvWA", { fr: "Bref. J'ai essayé d'entreprendre seul", en: "Bref. I tried to go it alone" }),
  },
  {
    slug: "team-building-2026",
    title: { fr: "Olympiades – Team Building 2026", en: "Olympics – Team Building 2026" },
    category: "video",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Six équipes, une coupe : le film des Olympiades internes, en moins de trois minutes.",
      en: "Six teams, one trophy: the film of the company's own Olympics, in under three minutes.",
    },
    description: {
      fr: [
        "Une journée en forêt, six équipes de couleurs différentes et des épreuves peu sérieuses : Wipe-Out, duel à l'élastique, combats de sumos, baby-foot humain. Le film devait garder l'énergie de la journée et l'esprit d'équipe.",
        "J'ai filmé au milieu du jeu, caméra à la main, en passant d'une épreuve à l'autre pour saisir les chutes, les encouragements et les fous rires.",
        "Chaque équipe a droit à sa présentation, façon générique de compétition, avec son nom en grand derrière elle, entre les arbres. Le montage est rapide et la musique mène la danse.",
      ],
      en: [
        "A day in the forest, six teams in different colours and not-so-serious events: Wipe-Out, bungee run, sumo fights, human table football. The film had to keep the energy and team spirit of the day.",
        "I filmed from inside the action, handheld, moving from one event to the next to catch the falls, the cheering and the laughter.",
        "Each team gets its own introduction, like the opening of a sports competition, with its name in large letters behind it among the trees. The edit is fast and driven by the music.",
      ],
    },
    video: yt("FJoqlLjhd8M"),
    cover: ytCover("FJoqlLjhd8M", { fr: "Olympiades Avenir Rénovations", en: "Avenir Rénovations Olympics" }),
  },
  {
    slug: "en-avant-lequipe-animateurs",
    title: { fr: "En avant l'équipe ! – Les animateurs", en: "En avant l'équipe ! – The network coaches" },
    category: "video",
    year: 2023,
    client: "Avenir Rénovations",
    role: ROLE_VIDEO,
    summary: {
      fr: "Le premier épisode d'une websérie sur les équipes du siège : trois animateurs réseau sur un canapé.",
      en: "The first episode of a web series about the headquarters teams: three network coaches on a sofa.",
    },
    description: {
      fr: [
        "Anthony, Sergio et Cédric accompagnent les franchisés au quotidien, chacun dans sa région. Pour lancer la websérie « En avant l'équipe ! », je les ai réunis sur un canapé et laissés se répondre, loin de l'interview individuelle classique.",
        "L'échange est filmé en plan large et en plans serrés, pour pouvoir suivre les réactions autant que les réponses.",
        "J'ai créé l'univers graphique de la série, avec des formes colorées, un générique animé et des mots-clés à l'écran. Chaque intervenant a sa couleur de sous-titres : on sait toujours qui parle, même sans le son.",
      ],
      en: [
        "Anthony, Sergio and Cédric support franchisees day to day, each in his own region. To launch the web series “En avant l'équipe !”, I brought them together on a sofa and let them bounce off each other, far from the usual one-person interview.",
        "The conversation is filmed in wide and close shots, to follow the reactions as much as the answers.",
        "I created the visual world of the series, with colourful shapes, animated titles and on-screen keywords. Each speaker has his own subtitle colour: you always know who is talking, even without sound.",
      ],
    },
    video: yt("byCirbWxnLU"),
    cover: ytCover("byCirbWxnLU", { fr: "Les animateurs réseau", en: "The network coaches" }),
  },
  // ——— Photo ———
  {
    slug: "convention-2026-marrakech",
    title: { fr: "Convention 2026 · Agafay & Nouba", en: "2026 Convention · Agafay & Nouba" },
    category: "photo",
    year: 2026,
    client: "Avenir Rénovations",
    role: ROLE_PHOTO,
    summary: {
      fr: "Reportage photo de la convention annuelle du réseau au Maroc : une soirée dans le désert d'Agafay, une autre au Nouba.",
      en: "Photo coverage of the network's annual convention in Morocco: one evening in the Agafay desert, another at Nouba.",
    },
    description: {
      fr: [
        "Pour sa convention 2026, Avenir Rénovations a emmené son réseau au Maroc. J'ai couvert la remise des trophées et la fête dans le désert d'Agafay, puis le dîner-spectacle au Nouba.",
        "Tout se passe de nuit, avec des lumières extrêmes : un cracheur de feu, le nom du réseau écrit en flammes, des projecteurs verts ou violets, des acrobates en contre-jour. J'ai joué avec ces contrastes, en gardant les noirs profonds du désert et en figeant le geste au bon moment.",
        "La série mélange les spectacles, la scène et les moments entre collègues, pour raconter l'événement autant que le décor.",
      ],
      en: [
        "For its 2026 convention, Avenir Rénovations took its network to Morocco. I covered the awards and the party in the Agafay desert, then the dinner show at Nouba.",
        "Everything happens at night, in extreme light: a fire-breather, the network's name written in flames, green and purple spotlights, acrobats against the light. I played with these contrasts, keeping the deep blacks of the desert and freezing the gesture at the right moment.",
        "The series mixes performances, the stage and moments between colleagues, to tell the story of the event as much as its setting.",
      ],
    },
    ...album("convention-2026-marrakech", { fr: "Convention 2026", en: "2026 Convention" }),
  },
  {
    slug: "mariage-samira-yacine",
    title: { fr: "Mariage · Samira & Yacine", en: "Wedding · Samira & Yacine" },
    category: "photo",
    year: 2024,
    role: ROLE_PHOTO,
    summary: {
      fr: "Un mariage au printemps, entre la cérémonie, un parc au bord de l'eau et le repas.",
      en: "A spring wedding: the ceremony, a waterside park and the meal.",
    },
    description: {
      fr: [
        "Au printemps 2024, Samira et Yacine se marient. J'ai photographié la journée, de la signature des registres au repas, en passant par les portraits dans un parc en pleine verdure.",
        "Pour les portraits, j'ai cherché la lumière douce des bords de l'eau et le calme après l'agitation : un pont de bois, un regard, des mains ornées de henné autour d'un bouquet.",
        "Le reste est pris sur le vif. Les rires des demoiselles d'honneur, les enfants près de la cascade, les détails de la table : ce sont les images que les mariés n'ont pas pu voir ce jour-là. J'ai aussi réalisé le film de leur mariage.",
      ],
      en: [
        "In spring 2024, Samira and Yacine got married. I photographed the day, from signing the register to the meal, with portraits in a lush green park in between.",
        "For the portraits I looked for soft light by the water and some calm after the bustle: a wooden bridge, a glance, hennaed hands around a bouquet.",
        "The rest is candid. The bridesmaids laughing, children by the waterfall, details on the table: the images the couple could not see for themselves that day. I also made their wedding film.",
      ],
    },
    ...album("mariage-samira-yacine", { fr: "Mariage de Samira et Yacine", en: "Samira and Yacine's wedding" }),
  },
  {
    slug: "convention-2024-paris",
    title: { fr: "Convention 2024 · Cérémonie & croisière", en: "2024 Convention · Ceremony & cruise" },
    category: "photo",
    year: 2024,
    client: "Avenir Rénovations",
    role: ROLE_PHOTO,
    summary: {
      fr: "Une remise de trophées sur tapis rouge, puis une soirée en bateau sur la Seine.",
      en: "A red-carpet awards ceremony, then an evening on a boat on the Seine.",
    },
    description: {
      fr: [
        "La convention 2024 du réseau se joue en deux actes à Paris : une cérémonie dans une grande salle, puis une croisière de nuit au pied de la tour Eiffel.",
        "Pour la cérémonie, je me suis concentré sur les lauréats, leur émotion et leurs quelques mots au micro, dans la lumière dure des projecteurs et devant un écran géant.",
        "Sur le bateau, l'espace est étroit et la lumière change sans cesse. J'ai suivi les cuisiniers, les barmans, les DJ et un saxophoniste à l'instrument lumineux, pour montrer la soirée par ses gestes et ses couleurs.",
      ],
      en: [
        "The network's 2024 convention unfolds in two acts in Paris: a ceremony in a large venue, then a night cruise at the foot of the Eiffel Tower.",
        "For the ceremony I focused on the winners, their emotion and their few words on the microphone, in the hard light of the spotlights and in front of a giant screen.",
        "On the boat, space is tight and the light never stops changing. I followed the chefs, bartenders, DJs and a saxophonist with a glowing instrument, to show the evening through its gestures and colours.",
      ],
    },
    ...album("convention-2024-paris", { fr: "Convention 2024", en: "2024 Convention" }),
  },
  {
    slug: "convention-2023-10-ans",
    title: { fr: "Convention 2023 · 10 ans", en: "2023 Convention · 10th anniversary" },
    category: "photo",
    year: 2023,
    client: "Avenir Rénovations",
    role: ROLE_PHOTO,
    summary: {
      fr: "Les 10 ans du réseau dans un théâtre à l'italienne : scène, tables de casino et piste de danse.",
      en: "The network's 10th anniversary in an ornate theatre: stage, casino tables and dance floor.",
    },
    description: {
      fr: [
        "Pour ses dix ans, Avenir Rénovations réunit son réseau dans un théâtre. Discours et trophées sur scène, puis cocktail, roulette, blackjack et gâteau d'anniversaire sous les lustres du foyer.",
        "J'ai construit le reportage sur ce contraste : le rouge et le noir de la salle d'un côté, l'or du foyer de l'autre. Je travaille avec la lumière existante pour garder l'atmosphère du lieu.",
        "Entre les plans larges du public et les détails de la fête, je cherche les réactions : un moment complice sur scène, une mise à la table de jeu, une accolade.",
      ],
      en: [
        "For its tenth birthday, Avenir Rénovations brought its network together in a theatre. Speeches and awards on stage, then cocktails, roulette, blackjack and a birthday cake under the chandeliers of the foyer.",
        "I built the coverage on this contrast: the red and black of the auditorium on one side, the gold of the foyer on the other. I work with the existing light to keep the atmosphere of the place.",
        "Between wide shots of the audience and details of the party, I look for reactions: a playful moment on stage, a bet at the gaming table, a hug.",
      ],
    },
    ...album("convention-2023-10-ans", { fr: "Convention 2023", en: "2023 Convention" }),
  },
  {
    slug: "avant-premiere-artibox",
    title: { fr: "ArtiBox · Avant-première", en: "ArtiBox · Premiere night" },
    category: "photo",
    year: 2024,
    client: "ArtiBox",
    role: ROLE_PHOTO,
    summary: {
      fr: "Le lancement d'ArtiBox dans un cinéma, photographié comme une vraie avant-première.",
      en: "The launch of ArtiBox in a cinema, photographed like a real film premiere.",
    },
    description: {
      fr: [
        "Pour présenter ArtiBox, l'équipe a repris l'univers du cinéma : affiches dans les couloirs, boîtes de pop-corn à la marque, salle obscure et grand écran.",
        "J'ai photographié la soirée dans cet esprit, de la salle encore vide à l'arrivée des invités, puis la présentation sur scène et le cocktail.",
        "La difficulté est la même que dans toute salle de projection : presque pas de lumière, et un écran très lumineux. J'ai exposé pour l'écran et laissé les silhouettes se détacher.",
      ],
      en: [
        "To introduce ArtiBox, the team borrowed the world of cinema: posters in the corridors, branded popcorn boxes, a dark room and a big screen.",
        "I photographed the evening in that spirit, from the still-empty room to the guests arriving, then the presentation on stage and the cocktail reception.",
        "The difficulty is the same as in any screening room: almost no light, and a very bright screen. I exposed for the screen and let the silhouettes stand out.",
      ],
    },
    ...album("avant-premiere-artibox", { fr: "Avant-première ArtiBox", en: "ArtiBox premiere night" }),
  },
  {
    slug: "portraits-studio",
    title: { fr: "Portraits studio", en: "Studio portraits" },
    category: "photo",
    year: 2026,
    role: { fr: "Éclairage, prise de vue, retouche", en: "Lighting, photography, retouching" },
    summary: {
      fr: "Trois portraits en studio, deux ambiances, un même modèle.",
      en: "Three studio portraits, two moods, one model.",
    },
    description: {
      fr: [
        "Une séance avec un seul modèle et deux univers : une chemise blanche sur fond beige, lumineuse et posée, puis une tenue sombre sur fond gris, plus intime.",
        "J'ai tout réglé moi-même, de l'éclairage à la direction du modèle. La lumière est douce pour garder la texture de la peau, et les poses restent simples, appuyées sur une chaise ou au sol.",
        "La retouche est légère : j'unifie le fond et les tons, sans effacer ce qui fait le visage.",
      ],
      en: [
        "One session with a single model and two worlds: a white shirt on a beige backdrop, bright and composed, then a dark outfit on grey, more intimate.",
        "I handled everything myself, from the lighting to directing the model. The light is soft to keep the texture of the skin, and the poses stay simple, resting on a chair or close to the floor.",
        "Retouching is light: I even out the backdrop and the tones without erasing what makes the face.",
      ],
    },
    ...album("portraits-studio", { fr: "Portrait studio", en: "Studio portrait" }),
  },
  {
    slug: "salon-du-bourget",
    title: { fr: "Salon du Bourget", en: "Paris Air Show" },
    category: "photo",
    year: 2023,
    role: { fr: "Prise de vue, retouche", en: "Photography, retouching" },
    summary: {
      fr: "Une série personnelle au Salon du Bourget : avions de collection, appareils militaires et Patrouille de France.",
      en: "A personal series at the Paris Air Show: vintage aircraft, military planes and the Patrouille de France.",
    },
    description: {
      fr: [
        "Je suis allé au Salon du Bourget 2023 pour le plaisir, avec une idée simple : photographier les avions comme des portraits.",
        "Je m'approche des nez, des hélices et des cockpits, souvent de face ou en contre-plongée, pour faire ressortir leurs formes. Un gros-porteur Airbus passe en noir et blanc, un appareil de collection garde tout l'éclat de son métal poli.",
        "Dans le ciel, c'est l'inverse : beaucoup de vide, et les fumées tricolores de la Patrouille de France pour seul dessin. Au sol, quelques visiteurs et équipages donnent l'échelle.",
      ],
      en: [
        "I went to the 2023 Paris Air Show for pleasure, with a simple idea: photographing planes as portraits.",
        "I move in close on noses, propellers and cockpits, often head-on or from below, to bring out their shapes. A large Airbus turns black and white, a vintage aircraft keeps all the shine of its polished metal.",
        "In the sky it is the opposite: plenty of empty space, with the blue, white and red smoke of the Patrouille de France as the only line. On the ground, a few visitors and crew members give the scale.",
      ],
    },
    ...album("salon-du-bourget", { fr: "Salon du Bourget", en: "Paris Air Show" }),
  },
  {
    slug: "saint-malo",
    title: { fr: "Saint-Malo", en: "Saint-Malo" },
    category: "photo",
    year: 2023,
    role: { fr: "Prise de vue, retouche", en: "Photography, retouching" },
    summary: {
      fr: "Un carnet de voyage entre Saint-Malo et la baie du Mont-Saint-Michel.",
      en: "A travel notebook between Saint-Malo and the bay of Mont-Saint-Michel.",
    },
    description: {
      fr: [
        "Une balade photographique sur la côte, l'appareil autour du cou. La série va des grandes étendues de sable aux ruelles pleines de monde.",
        "Beaucoup d'images sont prises à la tombée du jour, quand la mer et les rochers deviennent des masses sombres. Les personnes y sont minuscules : une silhouette au bord de l'eau, deux amis assis sur un rocher, deux promeneurs sur la plage.",
        "En ville, je m'arrête sur les détails, une vitrine, une enseigne, un homme à sa fenêtre. Les couleurs restent douces, pour garder l'air marin.",
      ],
      en: [
        "A photographic walk along the coast, camera around my neck. The series goes from vast stretches of sand to crowded little streets.",
        "Many images were taken at nightfall, when the sea and the rocks turn into dark shapes. People are tiny in the frame: a figure at the water's edge, two friends sitting on a rock, two walkers on the beach.",
        "In town I stop for details, a shop window, a sign, a man at his window. The colours stay soft, to keep the feel of the sea air.",
      ],
    },
    ...album("saint-malo", { fr: "Saint-Malo", en: "Saint-Malo" }),
  },
  // ——— Motion design ———
  {
    slug: "generique-avenir-tv",
    title: { fr: "Générique · Avenir TV", en: "Opening titles · Avenir TV" },
    category: "motion",
    year: 2025,
    client: "Avenir Rénovations",
    role: {
      fr: "Motion design, animation du logo, photos des intervenants, montage",
      en: "Motion design, logo animation, speaker portraits, editing",
    },
    summary: {
      fr: "52 secondes de motion design pour ouvrir l'émission interne d'Avenir Rénovations.",
      en: "52 seconds of motion design to open Avenir Rénovations' in-house show.",
    },
    description: {
      fr: [
        "Avenir TV est l'émission interne du réseau. Son générique devait présenter l'animatrice et sept intervenants avec l'énergie d'une vraie émission de télévision.",
        "Chaque personne a sa couleur, son portrait détouré et son nom, qui se répète, se décale ou se recompose lettre par lettre avant de s'installer. Les transitions tombent sur la musique.",
        "J'ai tout animé sous After Effects, du logo aux cartons, après avoir photographié et détouré les intervenants. J'ai ensuite décliné le générique en intros individuelles, prêtes à être lancées pendant l'émission.",
      ],
      en: [
        "Avenir TV is the network's in-house show. Its opening titles had to introduce the host and seven speakers with the energy of a real television programme.",
        "Each person has a colour, a cut-out portrait and a name that repeats, slides or rebuilds itself letter by letter before settling. The transitions land on the music.",
        "I animated everything in After Effects, from the logo to the title cards, after photographing and cutting out the speakers. I then turned the titles into individual intros, ready to launch during the show.",
      ],
    },
    video: { provider: "file", id: "/motion/generique-avenir-tv.mp4", poster: "/motion/generique-avenir-tv.webp" },
    cover: {
      src: "/motion/generique-avenir-tv.webp",
      width: 1920,
      height: 1080,
      alt: { fr: "Générique Avenir TV", en: "Avenir TV opening titles" },
    },
  },
];

/** Ordre d'affichage (accueil, navigation précédent / suivant) : vidéos et photos en alternance. */
const DISPLAY_ORDER = [
  "24h-chrono-kevin-louis",
  "convention-2026-marrakech",
  "clip-use-me",
  "mariage-samira-yacine",
  "naissance-artibox",
  "soyons-franchises",
  "mais-cest-qui",
  "generique-avenir-tv",
  "convention-2024-paris",
  "realisations-chantiers",
  "artitour",
  "salon-du-bourget",
  "mariage-anais-valentin",
  "24h-chrono-antoine-meteyer",
  "avant-premiere-artibox",
  "franchising-belgium-2026",
  "franchise-expo-paris-2026",
  "portraits-studio",
  "facecam-entreprendre",
  "convention-2023-10-ans",
  "bref-entreprendre-seul",
  "team-building-2026",
  "saint-malo",
  "en-avant-lequipe-animateurs",
];

const rank = (slug: string) => {
  const i = DISPLAY_ORDER.indexOf(slug);
  return i === -1 ? DISPLAY_ORDER.length : i;
};

export const projects: Project[] = [...allProjects].sort((a, b) => rank(a.slug) - rank(b.slug));

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

/** Projets voisins dans la liste, pour la navigation précédent / suivant. */
export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    previous: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
}

/** Projet traduit dans une langue, en données simples transmissibles à un composant client. */
export function localizeProject(p: Project, lang: Locale) {
  return {
    slug: p.slug,
    title: p.title[lang],
    category: p.category,
    categoryLabel: categoryLabels[p.category][lang],
    year: p.year,
    summary: p.summary[lang],
    cover: p.cover && { ...p.cover, ...thumbs[p.slug], alt: p.cover.alt[lang] },
  };
}

export type LocalizedProject = ReturnType<typeof localizeProject>;
