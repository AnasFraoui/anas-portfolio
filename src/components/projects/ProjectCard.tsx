import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { projectCategories, type Project } from "@/data/projects";
import { pad } from "@/lib/format";

export function ProjectCard({
  project,
  locale,
  index,
  viewLabel,
  large = false,
  horizontal = false,
}: {
  project: Project;
  locale: Locale;
  index: number;
  viewLabel: string;
  large?: boolean;
  /** Image à gauche, texte à droite (utile pour un projet seul) */
  horizontal?: boolean;
}) {
  return (
    <Link
      href={`/${locale}/projects/${project.slug}/`}
      className={`group card relative flex h-full flex-col overflow-hidden ${horizontal ? "md:flex-row" : ""} transition-colors duration-300 hover:border-accent`}
    >
      <div className={`relative overflow-hidden bg-surface-2 ${large ? "aspect-[16/11] lg:aspect-auto lg:min-h-[320px] lg:flex-1" : "aspect-[16/11]"} ${horizontal ? "md:w-3/5 md:shrink-0" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute top-0 left-0 bg-bg px-3 py-2 font-mono text-[11px] tracking-widest">
          P{pad(index + 1)}
        </span>
        <span className="absolute right-3 bottom-3 grid size-11 translate-y-2 place-items-center bg-lime text-on-lime opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className={`flex flex-col p-5 sm:p-6 ${large ? "lg:flex-none" : "flex-1"} ${horizontal ? "md:justify-center md:p-10" : ""}`}>
        <div className="label mb-3 flex items-center justify-between">
          <span className="text-accent-ink">{projectCategories[project.category][locale]}</span>
          {project.year && <span>{project.year}</span>}
        </div>
        <h3 className="font-display text-3xl leading-none font-extrabold uppercase sm:text-[2.1rem]">
          {project.title[locale]}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary[locale]}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.technologies.slice(0, 4).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <span className="sr-only">{viewLabel}</span>
      </div>
    </Link>
  );
}
