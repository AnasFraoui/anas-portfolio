import type { Locale } from "@/i18n/config";
import type { TimelineItem } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";

export function Timeline({
  items,
  locale,
  achievementsLabel,
  compact = false,
}: {
  items: TimelineItem[];
  locale: Locale;
  achievementsLabel?: string;
  compact?: boolean;
}) {
  return (
    <ol className="relative border-l border-line-strong">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title.fr + item.period.fr} delay={i * 80} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
          <span className="absolute top-1.5 -left-[7px] size-[13px] border-2 border-bg bg-lime" aria-hidden />
          <p className="label mb-3">{item.period[locale]}</p>
          <h3 className="font-display text-3xl leading-none font-extrabold uppercase sm:text-4xl">{item.title[locale]}</h3>
          {item.subtitle && <p className="mt-2 font-semibold text-accent-ink">{item.subtitle[locale]}</p>}
          {item.description && <p className="mt-3 max-w-2xl text-muted">{item.description[locale]}</p>}
          {!compact && item.achievements && (
            <div className="mt-5">
              {achievementsLabel && <p className="label mb-3">{achievementsLabel}</p>}
              <ul className="space-y-2">
                {item.achievements[locale].map((a) => (
                  <li key={a} className="relative max-w-2xl pl-6 text-[15px]">
                    <span className="absolute top-[0.7em] left-0 h-[2px] w-3 bg-lime" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {item.technologies && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {item.technologies.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          )}
        </Reveal>
      ))}
    </ol>
  );
}
