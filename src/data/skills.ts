/**
 * Compétences par catégorie (les libellés des catégories sont traduits
 * dans src/i18n/dictionaries.ts).
 * ⚠️ EXEMPLE — gardez uniquement ce que vous maîtrisez réellement.
 * Laissez un tableau vide pour masquer une catégorie.
 * `featured: true` = affiché dans l'aperçu de la page d'accueil.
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
  languages: [{ name: "JavaScript", featured: true }, { name: "PHP" }],
  frontend: [
    { name: "HTML5", featured: true },
    { name: "CSS3", featured: true },
    { name: "React" },
  ],
  backend: [{ name: "Node.js" }],
  cms: [{ name: "WordPress", featured: true }, { name: "Elementor" }],
  seo: [
    { name: "SEO on-page", featured: true },
    { name: "Google Search Console", featured: true },
  ],
  databases: [{ name: "MySQL" }],
  tools: [{ name: "Git" }, { name: "VS Code" }, { name: "Figma" }],
  systems: [{ name: "Windows" }, { name: "Linux" }],
};
