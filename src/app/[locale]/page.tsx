import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Timeline } from "@/components/sections/Timeline";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcon";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/", description: site.tagline[locale] });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const featuredSkills = Object.values(skills).flat().filter((s) => s.featured);

  return (
    <>
      <Hero locale={locale} dict={dict} />

      {/* Bandeau défilant des compétences clés */}
      <div className="overflow-hidden border-y border-line bg-lime py-4 text-on-lime" aria-hidden>
        <div className="marquee flex w-max gap-10 pr-10 whitespace-nowrap">
          {[...featuredSkills, ...featuredSkills, ...featuredSkills, ...featuredSkills].map((s, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-3xl font-extrabold uppercase">
              {s.name}
              <span className="size-2 rotate-45 bg-on-lime" />
            </span>
          ))}
        </div>
      </div>

      {/* À propos court + En ce moment */}
      <section className="container-x grid gap-12 py-24 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="label mb-4 flex items-center gap-3">
            <span className="text-lime-ink">01</span>
            <span className="h-px w-8 bg-line-strong" />
            {dict.nav.about}
          </p>
          <div className="card relative mt-8 p-6">
            <p className="label mb-3 flex items-center gap-2">
              <span className="blink size-1.5 rounded-full bg-lime" />
              {dict.home.nowLabel}
            </p>
            <p className="text-fg">{site.currentlyWorkingOn[locale]}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-[clamp(1.4rem,3vw,2.2rem)] leading-snug font-medium">{site.bio[locale]}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href={`/${locale}/about/`} className="btn btn-ghost">
              {dict.nav.about}
              <ArrowRight className="size-4" />
            </Link>
            <div className="flex gap-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center border border-line transition-colors hover:border-accent hover:text-accent-ink"
                >
                  <BrandIcon name={s.label} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Projets à la une */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            index="02"
            label={dict.home.featuredLabel}
            title={dict.home.featuredTitle}
            action={
              <Link href={`/${locale}/projects/`} className="btn btn-ghost self-start sm:self-auto">
                {dict.home.allProjects}
                <ArrowUpRight className="size-4" />
              </Link>
            }
          />
          <ul className={`grid gap-5 ${featured.length > 1 ? "md:grid-cols-2 lg:grid-cols-[1.3fr_1fr]" : ""}`}>
            {featured.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 100} className={i === 0 && featured.length > 2 ? "lg:row-span-2" : ""}>
                <ProjectCard project={p} locale={locale} index={i} viewLabel={dict.projects.view} large={i === 0 && featured.length > 2} horizontal={featured.length === 1} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Aperçu compétences */}
      <section className="speed-lines border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            index="03"
            label={dict.home.skillsLabel}
            title={dict.home.skillsTitle}
            action={
              <Link href={`/${locale}/skills/`} className="btn btn-ghost self-start sm:self-auto">
                {dict.home.allSkills}
                <ArrowUpRight className="size-4" />
              </Link>
            }
          />
          <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
            {featuredSkills.map((s, i) => (
              <li key={s.name} className="group relative bg-bg p-6 transition-colors hover:bg-surface sm:p-8">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 font-display text-2xl font-extrabold uppercase sm:text-3xl">{s.name}</p>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-lime transition-all duration-500 group-hover:w-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Aperçu expérience */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading index="04" label={dict.home.experienceLabel} title={dict.home.experienceTitle} />
          <div>
            <Timeline items={experience.slice(0, 2)} locale={locale} compact />
            <Link href={`/${locale}/experience/`} className="btn btn-ghost mt-12">
              {dict.home.fullJourney}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="relative overflow-hidden border-t border-line bg-surface py-24 sm:py-32">
        <div className="pointer-events-none absolute -bottom-40 -left-40 size-[560px] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />
        <div className="container-x relative">
          <Reveal>
            <p className="label mb-6">{dict.nav.contact}</p>
            <h2 className="display max-w-5xl text-[clamp(3rem,10vw,8.5rem)]">{dict.home.ctaTitle}</h2>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-lg text-muted">{dict.home.ctaText}</p>
              <Link href={`/${locale}/contact/`} className="btn btn-primary self-start !px-8 !py-4 text-sm">
                {dict.hero.contact}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
