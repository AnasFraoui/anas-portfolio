import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projectCategories, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcon";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    locale,
    path: `/projects/${slug}/`,
    title: project.title[locale],
    description: project.summary[locale],
    image: project.cover,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const dict = getDictionary(locale);
  const d = dict.projects;

  const related = projects
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, 2);

  const sections = [
    { key: "overview", title: d.overview, text: project.overview[locale] },
    { key: "problem", title: d.problem, text: project.problem?.[locale] },
    { key: "approach", title: d.approach, text: project.approach?.[locale] },
    { key: "contribution", title: d.contribution, text: project.contribution?.[locale] },
    { key: "challenges", title: d.challenges, text: project.challenges?.[locale] },
  ].filter((s): s is { key: string; title: string; text: string } => Boolean(s.text));

  const facts = [
    project.year && { label: d.year, value: project.year },
    project.role && { label: d.role, value: project.role[locale] },
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <article>
      <header className="container-x pt-32 sm:pt-40">
        <Link href={`/${locale}/projects/`} className="label mb-10 inline-flex items-center gap-2 hover:text-fg">
          <ArrowLeft className="size-3.5" />
          {d.back}
        </Link>
        <p className="label rise mb-5 text-accent-ink">{projectCategories[project.category][locale]}</p>
        <h1 className="display rise max-w-6xl text-[clamp(3rem,10vw,8rem)]" style={{ animationDelay: "80ms" }}>
          {project.title[locale]}
        </h1>
        <p className="rise mt-6 max-w-2xl text-xl text-muted" style={{ animationDelay: "140ms" }}>
          {project.summary[locale]}
        </p>

        <dl className="mt-12 grid grid-cols-2 border-y border-line sm:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} className={`py-5 pr-4 ${i > 0 ? "pl-4" : ""} border-r border-line`}>
              <dt className="label mb-1.5">{f.label}</dt>
              <dd className="font-semibold">{f.value}</dd>
            </div>
          ))}
          <div className="col-span-2 flex flex-wrap items-center gap-3 py-5 sm:pl-4">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5">
                <BrandIcon name="github" />
                {d.github}
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2.5">
                {d.demo}
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </dl>
      </header>

      <div className="container-x mt-10">
        <div className="rise aspect-[16/9] overflow-hidden border border-line bg-surface" style={{ animationDelay: "200ms" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.cover} alt={project.title[locale]} className="size-full object-cover" />
        </div>
      </div>

      <div className="container-x grid gap-12 py-20 lg:grid-cols-[280px_1fr] lg:py-28">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="label mb-4">{d.technologies}</p>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="border border-line-strong px-3 py-1.5 text-sm font-semibold">
                {t}
              </li>
            ))}
          </ul>
        </aside>
        <div className="max-w-3xl space-y-14">
          {sections.map((s, i) => (
            <Reveal as="section" key={s.key}>
              <h2 className="mb-4 flex items-baseline gap-4 font-display text-4xl leading-none font-extrabold uppercase">
                <span className="font-mono text-xs font-normal text-lime-ink">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <p className="text-lg leading-relaxed text-fg/85">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="container-x pb-20">
          <h2 className="label mb-6">{d.screenshots}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {project.screenshots.map((src, i) => (
              <Reveal key={src} delay={i * 80}>
                <div className="aspect-[16/10] overflow-hidden border border-line bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${project.title[locale]} — ${i + 1}`} loading="lazy" className="size-full object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="container-x">
            <h2 className="display mb-10 text-[clamp(2.5rem,6vw,4.5rem)]">{d.related}</h2>
            <ul className="grid gap-5 md:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} locale={locale} index={projects.indexOf(p)} viewLabel={d.view} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
