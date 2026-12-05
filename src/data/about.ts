import type { Localized } from "@/i18n/config";

/** Textes de la page À propos (source : CV). */
export const about = {
  intro: {
    fr: [
      "Jeune diplômé passionné par le développement logiciel et les technologies web, je suis titulaire d'une Licence en Intelligence Artificielle et Génie Logiciel et d'un BTS en Développement des Systèmes d'Information, obtenu avec la mention Très Bien.",
      "Rigoureux, autonome et doté d'un bon esprit d'équipe, je maîtrise le développement web et WordPress. J'ai complété ce profil par une expérience en gestion de contenu éditorial : rédaction, SEO, réseaux sociaux et vidéo courte.",
    ],
    en: [
      "A recent graduate passionate about software development and web technologies, I hold a Bachelor's degree in Artificial Intelligence and Software Engineering and a BTS in Information Systems Development, earned with highest honours.",
      "Rigorous, autonomous and a strong team player, I am skilled in web and WordPress development. I have rounded out this profile with experience in editorial content management: writing, SEO, social media and short-form video.",
    ],
  } satisfies Localized<string[]>,

  background: {
    fr: "Un stage en développement WordPress chez Bureau Global Technology, puis une expérience de Content Manager dans un média en ligne, où j'ai aussi participé à la maintenance et à la création de sites web.",
    en: "A WordPress development internship at Bureau Global Technology, followed by a Content Manager role at an online media outlet, where I also helped maintain and build websites.",
  } satisfies Localized,

  interests: {
    fr: ["Développement logiciel", "Technologies web", "WordPress", "SEO & contenu"],
    en: ["Software development", "Web technologies", "WordPress", "SEO & content"],
  } satisfies Localized<string[]>,

  objectives: {
    fr: "À la recherche d'une première opportunité, je souhaite mettre mes compétences au service de projets innovants et continuer à développer mon expertise.",
    en: "Looking for my first opportunity, I want to put my skills to work on innovative projects and keep growing my expertise.",
  } satisfies Localized,

  softSkills: {
    fr: ["Collaboration & flexibilité", "Gestion du temps", "Outils de gestion de projet", "Communication & écoute active"],
    en: ["Collaboration & flexibility", "Time management", "Project management tools", "Communication & active listening"],
  } satisfies Localized<string[]>,
};
