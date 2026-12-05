import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const links = ["about", "skills", "projects", "experience", "blog", "contact"] as const;

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-line bg-surface">
      <div className="checker h-2 w-full opacity-70" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-[clamp(3rem,8vw,6rem)]">
            {site.name.split(" ")[0]}
            <span className="text-lime-ink">.</span>
          </p>
          <p className="mt-4 max-w-sm text-muted">{site.title[locale]}</p>
          <a
            href={`mailto:${site.email}`}
            className="link-underline mt-6 inline-flex items-center gap-2 font-mono text-sm"
          >
            <Mail className="size-4 text-accent-ink" />
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="label mb-5">Navigation</p>
          <ul className="space-y-2.5">
            {links.map((key) => (
              <li key={key}>
                <Link href={`/${locale}/${key}/`} className="link-underline text-sm">
                  {dict.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {site.socials.length > 0 && (
        <div>
          <p className="label mb-5">{dict.contact.elsewhere}</p>
          <ul className="space-y-2.5">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm"
                >
                  <BrandIcon name={s.label} />
                  <span className="link-underline">{s.label}</span>
                  <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
