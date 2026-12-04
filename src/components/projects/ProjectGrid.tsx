"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid({
  projects,
  locale,
  labels,
}: {
  projects: Project[];
  locale: Locale;
  labels: { all: string; view: string; empty: string };
}) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  // Affiche uniquement les catégories réellement utilisées
  const used = useMemo(
    () => (Object.keys(projectCategories) as ProjectCategory[]).filter((c) => projects.some((p) => p.category === c)),
    [projects],
  );
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      {used.length > 1 && (
        <div role="group" aria-label="Filter" className="mb-10 flex flex-wrap gap-2">
          {(["all", ...used] as const).map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active ? "border-lime bg-lime text-on-lime" : "border-line text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {c === "all" ? labels.all : projectCategories[c][locale]}
              </button>
            );
          })}
        </div>
      )}
      {visible.length === 0 ? (
        <p className="text-muted">{labels.empty}</p>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} locale={locale} index={projects.indexOf(p)} viewLabel={labels.view} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
