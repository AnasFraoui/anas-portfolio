import type { Localized } from "@/i18n/config";

/**
 * ⚠️ DONNÉES D'EXEMPLE
 * Tout ce qui est marqué « EXEMPLE » ou « à compléter » doit être remplacé
 * par vos vraies informations. Passez `demo` à `false` quand c'est fait :
 * le bandeau « Contenu d'exemple » disparaîtra.
 */
export const site = {
  demo: true,

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anas-portfolio.pages.dev",

  name: "Anas Lafraoui",
  initials: "AL",

  // EXEMPLE — votre titre professionnel exact
  title: {
    fr: "Développeur Web — WordPress & SEO",
    en: "Web Developer — WordPress & SEO",
  } satisfies Localized,

  // EXEMPLE — 1 phrase d'accroche affichée dans le hero
  tagline: {
    fr: "Je conçois des sites rapides, bien référencés et faciles à gérer.",
    en: "I build fast, well-ranked websites that are easy to manage.",
  } satisfies Localized,

  // EXEMPLE — bio courte (3 à 5 phrases)
  bio: {
    fr: "Texte d'exemple : présentez-vous ici en quelques phrases. Qui êtes-vous, ce que vous faites, et ce que vous recherchez (stage, emploi, freelance). Cette bio apparaît sur la page d'accueil et la page À propos.",
    en: "Sample text: introduce yourself here in a few sentences. Who you are, what you do, and what you are looking for (internship, job, freelance). This bio appears on the home page and the About page.",
  } satisfies Localized,

  // EXEMPLE — ville / pays
  location: { fr: "Maroc", en: "Morocco" } satisfies Localized,

  // EXEMPLE — mettez votre photo dans public/images/ puis indiquez le chemin.
  // Laissez null pour afficher le visuel monogramme.
  photo: null as string | null,

  // EXEMPLE — remplacez par votre CV (public/cv/)
  cv: "/cv/CV-Anas-Lafraoui.pdf",

  // EXEMPLE — vos vrais liens
  email: "votre-email@exemple.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/votre-profil" },
    { label: "GitHub", href: "https://github.com/votre-compte" },
  ],

  // EXEMPLE — section « En ce moment »
  currentlyWorkingOn: {
    fr: "Ce portfolio, construit avec Next.js, TypeScript et Tailwind CSS.",
    en: "This portfolio, built with Next.js, TypeScript and Tailwind CSS.",
  } satisfies Localized,
};
