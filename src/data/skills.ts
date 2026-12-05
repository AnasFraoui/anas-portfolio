/**
 * Compétences par catégorie (source : CV). Les libellés des catégories
 * sont traduits dans src/i18n/dictionaries.ts.
 * Une catégorie vide est masquée. `featured: true` = affichée sur l'accueil.
 */
export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "cms"
  | "seo"
  | "databases"
  | "tools"
  | "systems";

export type Skill = { name: string; featured?: boolean };

export const skills: Record<SkillCategory, Skill[]> = {
  languages: [
    { name: "JavaScript", featured: true },
    { name: "PHP", featured: true },
    { name: "Python" },
    { name: "Java" },
  ],
  frontend: [
    { name: "HTML5" },
    { name: "CSS3" },
    { name: "React.js", featured: true },
    { name: "React Native" },
    { name: "Bootstrap" },
  ],
  backend: [{ name: "Laravel", featured: true }],
  cms: [{ name: "WordPress", featured: true }],
  seo: [
    { name: "SEO", featured: true },
    { name: "SEO éditorial" },
    { name: "Calendrier éditorial" },
    { name: "Reels / Shorts" },
  ],
  databases: [{ name: "SQL" }, { name: "MySQL", featured: true }],
  tools: [{ name: "GitHub" }, { name: "UML" }, { name: "Merise" }],
  // À COMPLÉTER si besoin (systèmes, réseaux) — vide = catégorie masquée
  systems: [],
};
