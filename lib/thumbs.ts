/**
 * Miniatures des projets (grille de l'accueil) : une image du projet, étalonnage commun,
 * et le bloc Braise du logo en bas à droite avec un second moment du projet.
 * Fichiers : /public/thumbs/<slug>.webp (-v2, -v3… après un changement, pour éviter le cache). Un projet absent d'ici affiche simplement sa couverture.
 */
export const thumbs: Record<string, { src: string; width: number; height: number }> = {
  "24h-chrono-antoine-meteyer": { src: "/thumbs/24h-chrono-antoine-meteyer.webp", width: 1600, height: 1000 },
  "24h-chrono-kevin-louis": { src: "/thumbs/24h-chrono-kevin-louis.webp", width: 1600, height: 1000 },
  "artitour": { src: "/thumbs/artitour.webp", width: 1080, height: 1350 },
  "avant-premiere-artibox": { src: "/thumbs/avant-premiere-artibox-v2.webp", width: 1600, height: 1000 },
  "bref-entreprendre-seul": { src: "/thumbs/bref-entreprendre-seul.webp", width: 1600, height: 1000 },
  "clip-use-me": { src: "/thumbs/clip-use-me.webp", width: 1600, height: 1000 },
  "convention-2023-10-ans": { src: "/thumbs/convention-2023-10-ans.webp", width: 1600, height: 1000 },
  "convention-2024-paris": { src: "/thumbs/convention-2024-paris.webp", width: 1600, height: 1000 },
  "convention-2026-marrakech": { src: "/thumbs/convention-2026-marrakech.webp", width: 1600, height: 1000 },
  "en-avant-lequipe-animateurs": { src: "/thumbs/en-avant-lequipe-animateurs.webp", width: 1600, height: 1000 },
  "facecam-entreprendre": { src: "/thumbs/facecam-entreprendre-v2.webp", width: 1080, height: 1350 },
  "franchise-expo-paris-2026": { src: "/thumbs/franchise-expo-paris-2026-v2.webp", width: 1600, height: 1000 },
  "franchising-belgium-2026": { src: "/thumbs/franchising-belgium-2026.webp", width: 1600, height: 1000 },
  "generique-avenir-tv": { src: "/thumbs/generique-avenir-tv.webp", width: 1600, height: 1000 },
  "mais-cest-qui": { src: "/thumbs/mais-cest-qui.webp", width: 1080, height: 1350 },
  "mariage-anais-valentin": { src: "/thumbs/mariage-anais-valentin.webp", width: 1600, height: 1000 },
  "mariage-samira-yacine": { src: "/thumbs/mariage-samira-yacine.webp", width: 1600, height: 1000 },
  "naissance-artibox": { src: "/thumbs/naissance-artibox.webp", width: 1600, height: 1000 },
  "portraits-studio": { src: "/thumbs/portraits-studio.webp", width: 1080, height: 1350 },
  "realisations-chantiers": { src: "/thumbs/realisations-chantiers.webp", width: 1080, height: 1350 },
  "saint-malo": { src: "/thumbs/saint-malo.webp", width: 1600, height: 1000 },
  "salon-du-bourget": { src: "/thumbs/salon-du-bourget.webp", width: 1600, height: 1000 },
  "soyons-franchises": { src: "/thumbs/soyons-franchises.webp", width: 1080, height: 1350 },
  "team-building-2026": { src: "/thumbs/team-building-2026-v2.webp", width: 1600, height: 1000 },
};
