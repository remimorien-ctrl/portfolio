import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { LocalizedProject } from "@/lib/projects";

/** Format des vignettes : 16:10 pour les horizontales, 4:5 pour les verticales (Shorts, Reels, portraits). */
export const cardRatio = (p: LocalizedProject) => (p.cover && p.cover.height > p.cover.width ? 4 / 5 : 16 / 10);

type Props = {
  project: LocalizedProject;
  lang: Locale;
  /** Part de la largeur de la ligne occupée par la vignette (en % du total de la ligne). */
  share?: number;
};

export function ProjectCard({ project, lang, share }: Props) {
  const ratio = cardRatio(project);
  const vertical = ratio < 1;
  return (
    <Link
      href={href(lang, `/projects/${project.slug}`)}
      className={vertical ? "project-card project-card-vertical" : "project-card"}
      // Largeur proportionnelle au format : toutes les vignettes d'une ligne ont la même hauteur.
      style={{ "--ratio": ratio } as React.CSSProperties}
    >
      <div className="project-card-media">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes={`(max-width: 700px) 100vw, ${Math.round(share ?? 50)}vw`}
          />
        ) : (
          <div className="cover-placeholder" />
        )}
      </div>
      <div className="project-card-info">
        <div>
          <h3>{project.title}</h3>
          <p className="mono">{project.year}</p>
        </div>
        <span className={`tag tag-${project.category}`}>{project.categoryLabel}</span>
      </div>
    </Link>
  );
}
