import type { Localized } from "@/i18n/config";

/**
 * Informations générales du site (source : CV d'Anas Lafraoui).
 * `demo: true` affiche un bandeau « Contenu d'exemple » en haut du site.
 */
export const site = {
  demo: false,

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anas-portfolio.pages.dev",

  name: "Anas Lafraoui",
  initials: "AL",

  title: {
    fr: "Développeur Web & WordPress · Content Manager",
    en: "Web & WordPress Developer · Content Manager",
  } satisfies Localized,

  tagline: {
    fr: "Jeune diplômé en intelligence artificielle et génie logiciel, je développe des sites web et WordPress, avec une expérience en gestion de contenu.",
    en: "A recent graduate in artificial intelligence and software engineering, I build websites and WordPress sites, with hands-on experience in content management.",
  } satisfies Localized,

  bio: {
    fr: "Titulaire d'une Licence en Intelligence Artificielle et Génie Logiciel et d'un BTS en Développement Informatique, je suis passionné par le développement logiciel et les technologies web. Je maîtrise le développement web et WordPress, et j'ai complété ce profil par une expérience en gestion de contenu éditorial.",
    en: "Holding a Bachelor's degree in Artificial Intelligence and Software Engineering and a BTS in Computer Development, I am passionate about software development and web technologies. I am skilled in web and WordPress development, and I have rounded out this profile with experience in editorial content management.",
  } satisfies Localized,

  available: {
    fr: "À la recherche d'une première opportunité",
    en: "Looking for my first opportunity",
  } satisfies Localized,

  location: { fr: "Marrakech, Maroc", en: "Marrakech, Morocco" } satisfies Localized,

  // Photo : placez-la dans public/images/ puis indiquez le chemin, ex. "/images/anas.jpg".
  // null = visuel monogramme « AL ».
  photo: null as string | null,

  cv: "/cv/CV-Anas-Lafraoui.pdf",

  email: "anaslafraoui00@gmail.com",

  // À COMPLÉTER : ajoutez vos liens, ex.
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/..." },
  // { label: "GitHub", href: "https://github.com/..." },
  socials: [] as { label: string; href: string }[],

  currentlyWorkingOn: {
    fr: "Licence en Intelligence Artificielle et Génie Logiciel (2025 – 2026).",
    en: "Bachelor's degree in Artificial Intelligence and Software Engineering (2025 – 2026).",
  } satisfies Localized,
};
