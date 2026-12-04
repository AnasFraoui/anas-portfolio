import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { site } from "@/data/site";

/** Construit les métadonnées localisées d'une page (title, description, canonical, hreflang, Open Graph). */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale;
  /** Chemin sans la langue, ex. "/projects/" ou "/" */
  path: string;
  title?: string;
  description: string;
  image?: string;
}): Metadata {
  const url = `/${locale}${path}`;
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));
  return {
    title: title ?? { absolute: `${site.name} — ${site.title[locale]}` },
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": `/fr${path}` } },
    openGraph: {
      type: "website",
      url,
      title: title ? `${title} · ${site.name}` : site.name,
      description,
      siteName: site.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: [image ?? "/og.png"],
    },
    twitter: { card: "summary_large_image" },
  };
}
