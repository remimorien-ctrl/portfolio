"use client";

import { useEffect, useState } from "react";

/**
 * Extrait de la bande démo en fond de la fenêtre du logo.
 * La vidéo n'est chargée que sur un écran large, sans mode économie de données
 * ni préférence « réduire les animations » : sinon seule l'image fixe s'affiche.
 */
export function ShowreelBackground({ src, poster }: { src: string; poster?: string }) {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const small = window.matchMedia("(max-width: 700px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Décision prise une fois au chargement, côté navigateur seulement.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlay(!small && !reduced && !connection?.saveData);
  }, []);

  return (
    <video
      className="window-media"
      src={play ? src : undefined}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload={play ? "auto" : "none"}
      aria-hidden="true"
    />
  );
}
