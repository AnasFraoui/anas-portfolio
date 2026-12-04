import type { Localized } from "@/i18n/config";

/** ⚠️ EXEMPLE — remplacez chaque texte par le vôtre. */
export const about = {
  intro: {
    fr: [
      "Paragraphe d'exemple : racontez comment vous êtes arrivé au développement web.",
      "Deuxième paragraphe d'exemple : ce qui vous motive aujourd'hui et la façon dont vous travaillez.",
    ],
    en: [
      "Sample paragraph: tell how you got into web development.",
      "Second sample paragraph: what drives you today and how you like to work.",
    ],
  } satisfies Localized<string[]>,

  background: {
    fr: "Exemple : résumez votre parcours professionnel, dont votre expérience chez Bureau Global Technologie (WordPress, SEO, gestion de contenu).",
    en: "Sample: summarise your professional background, including your experience at Bureau Global Technologie (WordPress, SEO, content management).",
  } satisfies Localized,

  interests: {
    fr: ["Développement web", "SEO technique", "Intelligence artificielle"],
    en: ["Web development", "Technical SEO", "Artificial intelligence"],
  } satisfies Localized<string[]>,

  objectives: {
    fr: "Exemple : décrivez le poste, le stage ou le type de mission que vous visez.",
    en: "Sample: describe the role, internship or kind of project you are aiming for.",
  } satisfies Localized,
};
