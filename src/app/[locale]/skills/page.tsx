import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { skills, type SkillCategory } from "@/data/skills";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "/skills/", title: dict.skills.label, description: dict.skills.intro });
}

export default async function SkillsPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const categories = (Object.keys(skills) as SkillCategory[]).filter((c) => skills[c].length > 0);

  return (
    <>
      <PageHeader label={dict.skills.label} title={dict.skills.title} intro={dict.skills.intro} />
      <section className="container-x py-20 lg:py-28">
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {categories.map((cat, i) => (
            <Reveal as="li" key={cat} delay={(i % 2) * 80} className="bg-bg p-6 sm:p-10">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-3xl leading-none font-extrabold uppercase sm:text-4xl">
                  {dict.skills.categories[cat]}
                </h2>
                <span className="font-mono text-xs text-lime-ink">S{String(i + 1).padStart(2, "0")}</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skills[cat].map((s) => (
                  <li
                    key={s.name}
                    className="border border-line-strong px-3.5 py-2 text-sm font-semibold transition-colors hover:border-lime hover:bg-lime hover:text-on-lime"
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
