"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";

/**
 * Bouton « Voir la bande démo » : ouvre le showreel complet, avec le son, au-dessus de la page.
 * Échap ou un clic à côté ferme le lecteur et coupe la vidéo.
 */
export function ShowreelPlayer({
  src,
  poster,
  label,
  closeLabel,
}: {
  src: string;
  poster?: string;
  label: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <button ref={trigger} type="button" className="button button-primary" onClick={() => setOpen(true)}>
        <FontAwesomeIcon icon={faPlay} /> {label}
      </button>

      {open &&
        createPortal(
          <div
            className="lightbox showreel-player"
            role="dialog"
            aria-modal="true"
            aria-label={label}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <video className="showreel-video" src={src} poster={poster} controls autoPlay playsInline />
            <button
              ref={closeRef}
              type="button"
              className="lightbox-btn lightbox-close"
              onClick={close}
              aria-label={closeLabel}
            >
              ×
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
