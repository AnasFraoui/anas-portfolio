import type { ReactNode } from "react";

/** Titre de section façon « secteur » de circuit : 01 — LIBELLÉ / Grand titre. */
export function SectionHeading({
  index,
  label,
  title,
  action,
  as: H = "h2",
}: {
  index?: string;
  label: string;
  title: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="label mb-4 flex items-center gap-3">
          {index && <span className="text-lime-ink">{index}</span>}
          <span className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <H className="display text-[clamp(3rem,9vw,7rem)]">{title}</H>
      </div>
      {action}
    </div>
  );
}
