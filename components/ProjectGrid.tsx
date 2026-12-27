"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { LocalizedProject, ProjectCategory } from "@/lib/projects";
import { cardRatio, ProjectCard } from "./ProjectCard";

type Props = {
  lang: Locale;
  projects: LocalizedProject[];
  filters: { value: ProjectCategory; label: string }[];
  allLabel: string;
  emptyLabel: string;
  /** Nombre de projets affichés avant le bouton « Voir tous les projets » (vue « Tous » seulement). */
  initialCount: number;
  /** Texte du bouton ; « {n} » est remplacé par le nombre de projets masqués. */
  showAllLabel: string;
};

/** Somme des formats (largeur / hauteur) à partir de laquelle une ligne est pleine : deux horizontales, ou une horizontale et une verticale. */
const ROW_TARGET = 2.4;
const ROW_MAX_ITEMS = 3;
/** Format d'une ligne de deux horizontales : sert d'étalon pour ne pas agrandir une ligne isolée. */
const ROW_FULL = 3.2;

/**
 * Lignes justifiées : on remplit chaque ligne dans l'ordre d'affichage jusqu'à ROW_TARGET.
 * Une dernière ligne trop courte est rattachée à la précédente pour ne jamais laisser de vide.
 */
function toRows(list: LocalizedProject[]): LocalizedProject[][] {
  const rows: LocalizedProject[][] = [];
  let row: LocalizedProject[] = [];
  let sum = 0;
  for (const p of list) {
    row.push(p);
    sum += cardRatio(p);
    if (sum >= ROW_TARGET || row.length === ROW_MAX_ITEMS) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  if (row.length) {
    if (rows.length && sum < ROW_TARGET) rows[rows.length - 1].push(...row);
    else rows.push(row);
  }
  return rows;
}

// Filtrage côté navigateur : la liste complète est déjà dans le HTML statique.
export function ProjectGrid({ lang, projects, filters, allLabel, emptyLabel, initialCount, showAllLabel }: Props) {
  const [active, setActive] = useState<ProjectCategory | null>(null);
  const [expanded, setExpanded] = useState(false);
  const filtered = active ? projects.filter((p) => p.category === active) : projects;
  const limited = !active && !expanded && filtered.length > initialCount;
  const visible = limited ? filtered.slice(0, initialCount) : filtered;
  const rows = toRows(visible);

  return (
    <>
      <div className="filters" role="group">
        <button className="pill" aria-pressed={active === null} onClick={() => setActive(null)}>
          {allLabel}
        </button>
        {filters.map((f) => (
          <button
            key={f.value}
            className="pill"
            aria-pressed={active === f.value}
            onClick={() => setActive(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <div className="project-grid">
          {rows.map((row) => {
            const total = row.reduce((s, p) => s + cardRatio(p), 0);
            // Seule ligne et trop courte (un filtre avec un seul projet) : taille normale, pas pleine largeur.
            const alone = rows.length === 1 && total < ROW_TARGET;
            return (
              <div
                className="project-row"
                key={row[0].slug}
                style={alone ? { maxWidth: `${(total / ROW_FULL) * 100}%` } : undefined}
              >
                {row.map((p) => (
                  <ProjectCard key={p.slug} project={p} lang={lang} share={(cardRatio(p) / total) * 100} />
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="muted">{emptyLabel}</p>
      )}
      {limited && (
        <div className="show-all">
          <button type="button" className="button button-ghost" onClick={() => setExpanded(true)}>
            {showAllLabel.replace("{n}", String(filtered.length - initialCount))}
          </button>
        </div>
      )}
    </>
  );
}
