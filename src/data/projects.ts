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
  year: string;
  role: Localized;
  /** Image dans public/projects/ (ratio 16:10 conseillé). */
  cover: string;
  screenshots?: string[];
  technologies: string[];
  featured?: boolean;
  github?: string;
  demo?: string;
  overview: Localized;
  problem: Localized;
  approach: Localized;
  contribution: Localized;
  challenges: Localized;
};

/** ⚠️ PROJETS D'EXEMPLE — remplacez-les par vos vrais projets. */
export const projects: Project[] = [
  {
    slug: "projet-exemple-wordpress",
    title: { fr: "Projet exemple — Site WordPress", en: "Sample project — WordPress site" },
    summary: {
      fr: "Exemple de fiche projet : un site vitrine WordPress rapide et optimisé SEO.",
      en: "Sample project card: a fast, SEO-optimised WordPress showcase site.",
    },
    category: "wordpress",
    year: "2025",
    role: { fr: "Développeur", en: "Developer" },
    cover: "/projects/exemple-1.svg",
    screenshots: ["/projects/exemple-2.svg", "/projects/exemple-3.svg"],
    technologies: ["WordPress", "PHP", "CSS3", "SEO"],
    featured: true,
    overview: {
      fr: "EXEMPLE — décrivez le projet en 2 ou 3 phrases : pour qui, quoi, résultat.",
      en: "SAMPLE — describe the project in 2–3 sentences: for whom, what, result.",
    },
    problem: {
      fr: "EXEMPLE — quel problème le client ou l'utilisateur avait-il ?",
      en: "SAMPLE — what problem did the client or user have?",
    },
    approach: {
      fr: "EXEMPLE — vos choix techniques et pourquoi.",
      en: "SAMPLE — your technical choices and why.",
    },
    contribution: {
      fr: "EXEMPLE — ce que vous avez fait personnellement.",
      en: "SAMPLE — what you personally did.",
    },
    challenges: {
      fr: "EXEMPLE — une difficulté rencontrée et comment vous l'avez résolue.",
      en: "SAMPLE — one challenge you faced and how you solved it.",
    },
  },
  {
    slug: "projet-exemple-seo",
    title: { fr: "Projet exemple — Audit SEO", en: "Sample project — SEO audit" },
    summary: {
      fr: "Exemple : audit technique et plan d'optimisation pour un site existant.",
      en: "Sample: technical audit and optimisation plan for an existing site.",
    },
    category: "seo",
    year: "2025",
    role: { fr: "Consultant SEO", en: "SEO consultant" },
    cover: "/projects/exemple-2.svg",
    technologies: ["Google Search Console", "SEO on-page"],
    featured: true,
    overview: { fr: "EXEMPLE — présentation.", en: "SAMPLE — overview." },
    problem: { fr: "EXEMPLE — problème.", en: "SAMPLE — problem." },
    approach: { fr: "EXEMPLE — approche.", en: "SAMPLE — approach." },
    contribution: { fr: "EXEMPLE — contribution.", en: "SAMPLE — contribution." },
    challenges: { fr: "EXEMPLE — défis.", en: "SAMPLE — challenges." },
  },
  {
    slug: "projet-exemple-nextjs",
    title: { fr: "Projet exemple — Application web", en: "Sample project — Web app" },
    summary: {
      fr: "Exemple : une application web moderne développée avec React.",
      en: "Sample: a modern web application built with React.",
    },
    category: "web",
    year: "2026",
    role: { fr: "Développeur Full-Stack", en: "Full-stack developer" },
    cover: "/projects/exemple-3.svg",
    technologies: ["React", "JavaScript", "Node.js"],
    featured: true,
    github: "https://github.com/votre-compte/projet",
    overview: { fr: "EXEMPLE — présentation.", en: "SAMPLE — overview." },
    problem: { fr: "EXEMPLE — problème.", en: "SAMPLE — problem." },
    approach: { fr: "EXEMPLE — approche.", en: "SAMPLE — approach." },
    contribution: { fr: "EXEMPLE — contribution.", en: "SAMPLE — contribution." },
    challenges: { fr: "EXEMPLE — défis.", en: "SAMPLE — challenges." },
  },
];
