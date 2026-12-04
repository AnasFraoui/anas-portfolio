import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { education, experience } from "@/data/experience";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/sections/Timeline";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/experience/",
    title: dict.experience.title,
    description: `${dict.experience.work} · ${dict.experience.education}`,
  });
}

export default async function ExperiencePage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const blocks = [
    { title: dict.experience.work, items: experience },
    { title: dict.experience.education, items: education },
  ];

  return (
    <>
      <PageHeader label={dict.experience.label} title={dict.experience.title} />
      {blocks.map((b, i) => (
        <section key={b.title} className={`py-20 lg:py-28 ${i > 0 ? "border-t border-line" : ""}`}>
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="label mb-4 text-lime-ink">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)]">{b.title}</h2>
            </div>
            <Timeline
              items={b.items}
              locale={locale}
              presentLabel={dict.experience.present}
              achievementsLabel={dict.experience.achievements}
            />
          </div>
        </section>
      ))}
    </>
  );
}
