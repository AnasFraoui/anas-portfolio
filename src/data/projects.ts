import type { Localized } from "@/i18n/config";

export type ProjectCategory = "web" | "wordpress" | "seo" | "ai";

export const projectCategories: Record<ProjectCategory, Localized> = {
  web: { fr: "Développement web", en: "Web development" },
  wordpress: { fr: "WordPress", en: "WordPress" },
  seo: { fr: "SEO", en: "SEO" },
  ai: { fr: "Intelligence artificielle", en: "Artificial intelligence" },
};

export type Project = {
  slug: string;
  title: Localized;
  summary: Localized;
  category: ProjectCategory;
  year?: string;
  role?: Localized;
  /** Image dans public/projects/ (ratio 16:10 conseillé). */
  cover: string;
  screenshots?: string[];
  technologies: string[];
  featured?: boolean;
  github?: string;
  demo?: string;
  overview: Localized;
  // Sections facultatives : affichées seulement si renseignées.
  problem?: Localized;
  approach?: Localized;
  contribution?: Localized;
  challenges?: Localized;
};

/** Projets (source : CV). Ajoutez vos autres projets ici. */
export const projects: Project[] = [
  {
    slug: "gestion-hotel",
    title: { fr: "Site web de gestion d'hôtel", en: "Hotel management web app" },
    summary: {
      fr: "Projet de fin d'études : une application web complète avec réservation, gestion des clients et tableau de bord.",
      en: "Final-year project: a complete web application with booking, customer management and a dashboard.",
    },
    category: "web",
    role: { fr: "Projet de fin d'études", en: "Final-year project" },
    cover: "/projects/royalHotel.png",
    technologies: ["React.js", "Laravel", "MySQL"],
    featured: true,
    demo: "https://royal-hotel.anaslafraoui00.workers.dev",

    overview: {
      fr: "Développement d'une application web complète de gestion d'hôtel, avec réservation, gestion des clients, tableau de bord et formulaires.",
      en: "Built a complete hotel management web application, with booking, customer management, a dashboard and forms.",
    },
    approach: {
      fr: "React.js pour le front-end, Laravel pour le back-end et MySQL pour la base de données.",
      en: "React.js for the front-end, Laravel for the back-end and MySQL for the database.",
    },
  },
];
