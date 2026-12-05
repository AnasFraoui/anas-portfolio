import type { Localized } from "@/i18n/config";

export type TimelineItem = {
  /** Poste ou diplôme */
  title: Localized;
  /** Entreprise ou établissement (facultatif) */
  subtitle?: Localized;
  /** Période affichée telle quelle, ex. "2023 – 2025" ou "2025 · 40+ jours" */
  period: Localized;
  description?: Localized;
  achievements?: Localized<string[]>;
  technologies?: string[];
};

/** Expérience professionnelle — la plus récente en premier (source : CV). */
export const experience: TimelineItem[] = [
  {
    title: { fr: "Content Manager", en: "Content Manager" },
    subtitle: { fr: "Média en ligne", en: "Online media outlet" },
    period: { fr: "3 mois", en: "3 months" },
    description: {
      fr: "Gestion du contenu éditorial et des réseaux sociaux d'un média en ligne, avec une aide à la maintenance et à la création de sites web.",
      en: "Managed editorial content and social media for an online media outlet, and helped maintain and build websites.",
    },
    achievements: {
      fr: [
        "Planification du calendrier éditorial.",
        "Rédaction, correction et publication des articles sur le site.",
        "Adaptation des contenus pour Facebook, Instagram, TikTok, LinkedIn, X et YouTube.",
        "Montage de Reels, Shorts et autres vidéos courtes, puis publication sur l'ensemble des plateformes.",
        "Optimisation des contenus pour le SEO.",
        "Suivi des performances : vues, portée, engagement et trafic.",
        "Respect de la ligne éditoriale et de l'identité visuelle du média.",
      ],
      en: [
        "Planned the editorial calendar.",
        "Wrote, proofread and published articles on the website.",
        "Adapted content for Facebook, Instagram, TikTok, LinkedIn, X and YouTube.",
        "Edited Reels, Shorts and other short videos, then published them across all platforms.",
        "Optimised content for SEO.",
        "Tracked performance: views, reach, engagement and traffic.",
        "Followed the outlet's editorial line and visual identity.",
      ],
    },
    technologies: ["SEO", "WordPress", "Social media"],
  },
  {
    title: { fr: "Stagiaire Développeur Web / WordPress", en: "Web / WordPress Developer Intern" },
    subtitle: { fr: "Bureau Global Technology", en: "Bureau Global Technology" },
    period: { fr: "2025 · plus de 40 jours", en: "2025 · 40+ days" },
    description: {
      fr: "Contribution au développement de sites WordPress, en collaboration avec l'équipe sur les aspects front-end et back-end. Renforcement des compétences en SEO, performance web et conception responsive.",
      en: "Contributed to building WordPress websites, working with the team on both front-end and back-end. Strengthened my skills in SEO, web performance and responsive design.",
    },
    technologies: ["WordPress", "SEO", "Responsive design"],
  },
  {
    title: { fr: "Stagiaire administratif", en: "Administrative Intern" },
    subtitle: { fr: "Commune de Skoura, Ouarzazate", en: "Skoura Municipality, Ouarzazate" },
    period: { fr: "2024 · 15 jours", en: "2024 · 15 days" },
    description: {
      fr: "Participation à la gestion administrative et à l'accueil des usagers au sein d'une administration locale. Maîtrise d'outils bureautiques et découverte des processus internes de gestion.",
      en: "Took part in administrative work and welcomed the public at a local administration. Used office software and learned internal management processes.",
    },
  },
];

/** Formation (source : CV). À COMPLÉTER : nom des établissements dans `subtitle`. */
export const education: TimelineItem[] = [
  {
    title: {
      fr: "Licence en Intelligence Artificielle et Génie Logiciel",
      en: "Bachelor's in Artificial Intelligence and Software Engineering",
    },
    period: { fr: "2025 – 2026", en: "2025 – 2026" },
  },
  {
    title: {
      fr: "BTS Développement des Systèmes d'Information (DSI)",
      en: "BTS in Information Systems Development (DSI)",
    },
    period: { fr: "2023 – 2025", en: "2023 – 2025" },
    description: { fr: "Mention Très Bien.", en: "Highest honours (Très Bien)." },
  },
  {
    title: { fr: "Baccalauréat Sciences Physiques", en: "Baccalaureate in Physical Sciences" },
    period: { fr: "2023", en: "2023" },
  },
];
