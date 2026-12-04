import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "/projects/", title: dict.projects.label, description: dict.projects.intro });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader label={dict.projects.label} title={dict.projects.title} intro={dict.projects.intro} />
      <section className="container-x py-16 lg:py-24">
        <ProjectGrid
          projects={projects}
          locale={locale}
          labels={{ all: dict.projects.all, view: dict.projects.view, empty: dict.projects.empty }}
        />
      </section>
    </>
  );
}
