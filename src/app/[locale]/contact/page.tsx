import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { BrandIcon } from "@/components/ui/BrandIcon";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "/contact/", title: dict.contact.label, description: dict.contact.intro });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader label={dict.contact.label} title={dict.contact.title} intro={dict.contact.intro} />
      <section className="container-x grid gap-16 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
        <aside className="space-y-10">
          <div>
            <p className="label mb-3">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 text-xl font-semibold break-all sm:text-2xl"
            >
              <Mail className="size-5 shrink-0 text-accent-ink" />
              <span className="link-underline">{site.email}</span>
            </a>
          </div>
          <div>
            <p className="label mb-3">Base</p>
            <p className="inline-flex items-center gap-3 text-xl font-semibold">
              <MapPin className="size-5 text-accent-ink" />
              {site.location[locale]}
            </p>
          </div>
          {site.socials.length > 0 && (
          <div>
            <p className="label mb-4">{dict.contact.elsewhere}</p>
            <ul className="border-t border-line">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-line py-4 transition-colors hover:text-accent-ink"
                  >
                    <span className="flex items-center gap-3 font-display text-2xl font-extrabold uppercase">
                      <BrandIcon name={s.label} className="size-5" />
                      {s.label}
                    </span>
                    <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          )}
        </aside>
        <div className="card p-6 sm:p-10">
          <ContactForm t={dict.contact} />
        </div>
      </section>
    </>
  );
}
