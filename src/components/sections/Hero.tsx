import Link from "next/link";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-14 sm:pt-36 lg:min-h-[100svh] lg:pb-20">
      {/* Fond : grille + halo turquoise + lignes de vitesse */}
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-20%] -z-10 size-[720px] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />

      <div className="container-x grid items-end gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          <p className="rise label mb-8 flex items-center gap-3">
            <span className="blink inline-block size-2 rounded-full bg-lime" />
            {site.available[locale]}
          </p>
          <h1 className="display">
            <span className="rise block text-[clamp(4.5rem,19vw,12.5rem)]" style={{ animationDelay: "60ms" }}>
              {first}
            </span>
            <span
              className="rise block text-[clamp(4.5rem,19vw,12.5rem)] text-transparent [-webkit-text-stroke:1.5px_var(--fg)]"
              style={{ animationDelay: "140ms" }}
            >
              {last}
              <span className="text-lime [-webkit-text-stroke:0]">.</span>
            </span>
          </h1>

          <div className="rise mt-8 max-w-xl" style={{ animationDelay: "240ms" }}>
            <p className="font-display text-2xl font-bold uppercase tracking-wide text-accent-ink sm:text-3xl">
              {site.title[locale]}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{site.tagline[locale]}</p>
          </div>

          <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
            <Link href={`/${locale}/projects/`} className="btn btn-primary">
              {dict.hero.explore}
              <ArrowRight className="size-4" />
            </Link>
            <a href={site.cv} download="CV-Anas-Lafraoui.pdf" className="btn btn-ghost">
              <Download className="size-4" />
              {dict.hero.downloadCv}
            </a>
            <Link href={`/${locale}/contact/`} className="btn btn-ghost">
              {dict.hero.contact}
            </Link>
          </div>
        </div>

        {/* Visuel : photo ou monogramme façon numéro de course */}
        <div className="rise relative" style={{ animationDelay: "200ms" }}>
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.photo} alt={site.name} className="size-full object-cover" />
            ) : (
              <div className="speed-lines relative grid size-full place-items-center">
                <span
                  className="font-display text-[clamp(9rem,30vw,17rem)] leading-none font-black italic text-transparent [-webkit-text-stroke:2px_var(--accent)]"
                  aria-hidden
                >
                  {site.initials}
                </span>
                <div className="absolute inset-x-0 top-1/2 h-px overflow-hidden bg-line">
                  <div className="sweep h-full w-1/3 bg-gradient-to-r from-transparent via-lime to-transparent" />
                </div>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 border-t border-line bg-bg/80 backdrop-blur">
              <div className="border-r border-line p-4">
                <p className="label mb-1">Base</p>
                <p className="flex items-center gap-1.5 text-sm font-semibold">
                  <MapPin className="size-3.5 text-accent-ink" />
                  {site.location[locale]}
                </p>
              </div>
              <div className="p-4">
                <p className="label mb-1">Lang</p>
                <p className="text-sm font-semibold">FR · EN</p>
              </div>
            </div>
          </div>
          <div className="checker absolute -top-3 -right-3 -z-10 h-24 w-24 opacity-20" aria-hidden />
        </div>
      </div>

      <div className="container-x mt-14 hidden items-center gap-3 lg:flex">
        <ArrowDown className="size-4 animate-bounce text-lime-ink" />
        <span className="label">{dict.hero.scroll}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
    </section>
  );
}
