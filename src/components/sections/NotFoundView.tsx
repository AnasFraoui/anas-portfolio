import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Page 404 bilingue (statique : affiche les deux langues). */
export function NotFoundView({ locale = "fr" }: { locale?: Locale }) {
  const ordered = [locale, ...locales.filter((l) => l !== locale)];
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden pt-24">
      <div className="speed-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative text-center">
        <p className="display text-[clamp(8rem,32vw,22rem)] text-transparent [-webkit-text-stroke:2px_var(--accent)]">
          404
        </p>
        {ordered.map((l, i) => {
          const d = getDictionary(l).notFound;
          return (
            <div key={l} lang={l} className={i > 0 ? "mt-8 opacity-70" : "mt-2"}>
              <h1 className={`display ${i === 0 ? "text-5xl sm:text-7xl" : "text-3xl"}`}>{d.title}</h1>
              <p className="mt-3 text-muted">{d.text}</p>
              <Link href={`/${l}/`} className={`btn mt-6 ${i === 0 ? "btn-primary" : "btn-ghost"}`}>
                <ArrowLeft className="size-4" />
                {d.back}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
