"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  ui: Dictionary["ui"];
  initials: string;
  name: string;
  /** Bandeau « contenu d'exemple » (site.demo) */
  demoText?: string;
};

const items = ["about", "skills", "projects", "experience", "blog"] as const;

export function Header({ locale, nav, ui, initials, name, demoText }: Props) {
  const pathname = usePathname() ?? `/${locale}/`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const other: Locale = locale === "fr" ? "en" : "fr";
  // Conserve la page courante lors du changement de langue
  const switchHref = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${other}`);
  const isActive = (key: string) => pathname.startsWith(`/${locale}/${key}`);

  const ThemeIcon = mounted && resolvedTheme === "light" ? Moon : Sun;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      {demoText && (
        <div className="bg-lime px-4 py-1.5 text-center font-mono text-[10px] font-semibold uppercase tracking-wider text-on-lime sm:text-[11px]">
          {demoText}
        </div>
      )}
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Link
          href={`/${locale}/`}
          className="group flex items-center gap-3"
          aria-label={`${name} — ${nav.home}`}
        >
          <span
            className="grid h-9 w-12 place-items-center bg-lime font-display text-xl font-black text-on-lime transition-transform group-hover:-skew-x-12"
            style={{ clipPath: "polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)" }}
          >
            {initials}
          </span>
          <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.2em] md:block">
            {name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {items.map((key) => (
              <li key={key}>
                <Link
                  href={`/${locale}/${key}/`}
                  className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-fg ${
                    isActive(key) ? "text-fg" : "text-muted"
                  }`}
                >
                  <span className={isActive(key) ? "border-b-2 border-lime pb-1" : ""}>{nav[key]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={other}
            aria-label={ui.switchLanguage}
            className="grid h-10 min-w-10 place-items-center border border-line px-2 font-mono text-[11px] font-semibold uppercase tracking-widest transition-colors hover:border-accent hover:text-accent-ink"
          >
            {other}
          </Link>
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
            aria-label={ui.switchTheme}
            className="grid size-10 place-items-center border border-line transition-colors hover:border-accent hover:text-accent-ink"
          >
            <ThemeIcon className="size-4" />
          </button>
          <Link href={`/${locale}/contact/`} className="btn btn-primary ml-2 hidden !py-2.5 lg:inline-flex">
            {nav.contact}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            className="grid size-10 place-items-center bg-fg text-bg lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-100%)] bg-bg transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="speed-lines pointer-events-none absolute inset-0 opacity-50" />
        <nav aria-label="Mobile" className="container-x relative flex h-full flex-col justify-between py-8">
          <ul className="space-y-1">
            {(["home", ...items, "contact"] as const).map((key, i) => (
              <li key={key}>
                <Link
                  href={key === "home" ? `/${locale}/` : `/${locale}/${key}/`}
                  className="group flex items-baseline gap-4 py-1"
                >
                  <span className="font-mono text-xs text-lime-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(2.6rem,12vw,4.5rem)] transition-colors group-hover:text-accent-ink">
                    {nav[key]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="checker h-3 w-full opacity-80" />
        </nav>
      </div>
    </header>
  );
}
