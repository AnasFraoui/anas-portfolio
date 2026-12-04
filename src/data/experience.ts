import type { Localized } from "@/i18n/config";

export type TimelineItem = {
  organization: string;
  role: Localized;
  /** Format AAAA-MM. `end: null` = en cours. */
  start: string;
  end: string | null;
  location?: Localized;
  description: Localized;
  achievements?: Localized<string[]>;
  technologies?: string[];
};

/**
 * Expérience professionnelle — la plus récente en premier.
 * ⚠️ Les dates et réalisations ci-dessous sont des EXEMPLES à vérifier.
 */
export const experience: TimelineItem[] = [
  {
    organization: "Bureau Global Technologie",
    role: {
      fr: "Développeur WordPress & SEO (intitulé à vérifier)",
      en: "WordPress & SEO Developer (title to verify)",
    },
    start: "2025-01", // EXEMPLE — date réelle à indiquer
    end: "2025-04", // EXEMPLE — 4 mois
    description: {
      fr: "Développement de sites WordPress, optimisation SEO et gestion de contenu.",
      en: "WordPress website development, SEO optimisation and content management.",
    },
    achievements: {
      fr: [
        "EXEMPLE — réalisation concrète n°1 (chiffrée si possible).",
        "EXEMPLE — réalisation concrète n°2.",
      ],
      en: [
        "SAMPLE — concrete achievement #1 (with numbers if possible).",
        "SAMPLE — concrete achievement #2.",
      ],
    },
    technologies: ["WordPress", "SEO", "HTML", "CSS"],
  },
];

/** ⚠️ EXEMPLE — formation à compléter. */
export const education: TimelineItem[] = [
  {
    organization: "École / Université (à compléter)",
    role: { fr: "Diplôme (à compléter)", en: "Degree (to complete)" },
    start: "2022-09",
    end: "2025-06",
    description: {
      fr: "EXEMPLE — spécialité, matières principales, projet de fin d'études.",
      en: "SAMPLE — major, main subjects, final project.",
    },
  },
];
