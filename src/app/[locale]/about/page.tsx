import type { Metadata } from "next";
import { Download } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import { about } from "@/data/about";
import { education, experience } from "@/data/experience";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/sections/Timeline";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "/about/", title: dict.about.label, description: site.bio[locale] });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader label={dict.about.label} title={dict.about.title} />

      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1fr_1.5fr] lg:py-28">
        <Reveal>
          <div className="relative aspect-[4/5] max-w-md overflow-hidden border border-line bg-surface">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.photo} alt={site.name} className="size-full object-cover" />
            ) : (
              <div className="speed-lines grid size-full place-items-center">
                <span className="font-display text-[11rem] leading-none font-black italic text-transparent [-webkit-text-stroke:2px_var(--accent)]">
                  {site.initials}
                </span>
              </div>
            )}
          </div>
        </Reveal>
        <div className="space-y-6">
          {about.intro[locale].map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className={i === 0 ? "text-2xl leading-snug font-medium" : "text-lg leading-relaxed text-muted"}>{p}</p>
            </Reveal>
          ))}

          <div className="grid gap-px border border-line bg-line pt-0 sm:grid-cols-2">
            <div className="bg-bg p-6">
              <p className="label mb-3">{dict.about.interests}</p>
              <ul className="space-y-1.5">
                {about.interests[locale].map((x) => (
                  <li key={x} className="font-semibold">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg p-6">
              <p className="label mb-3">{dict.about.softSkills}</p>
              <ul className="space-y-1.5">
                {about.softSkills[locale].map((x) => (
                  <li key={x} className="font-semibold">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg p-6 sm:col-span-2">
              <p className="label mb-3">{dict.about.objectives}</p>
              <p className="text-muted">{about.objectives[locale]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)]">{dict.about.background}</h2>
            <p className="mt-5 max-w-md text-muted">{about.background[locale]}</p>
          </div>
          <Timeline
            items={experience}
            locale={locale}
            achievementsLabel={dict.experience.achievements}
          />
        </div>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)]">{dict.about.education}</h2>
          <Timeline items={education} locale={locale} />
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="relative flex flex-col gap-6 overflow-hidden bg-lime p-8 text-on-lime sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <p className="font-display text-4xl font-extrabold uppercase sm:text-5xl">{dict.about.cvTitle}</p>
            <p className="mt-2 font-medium">{dict.about.cvText}</p>
          </div>
          <a href={site.cv} download="CV-Anas-Lafraoui.pdf" className="btn self-start bg-on-lime text-lime hover:brightness-125 sm:self-auto">
            <Download className="size-4" />
            {dict.hero.downloadCv}
          </a>
        </div>
      </section>
    </>
  );
}
