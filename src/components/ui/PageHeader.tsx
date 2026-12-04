/** En-tête des pages intérieures. */
export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-36 pb-14 sm:pt-44 sm:pb-20">
      <div className="speed-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <p className="label rise mb-6 flex items-center gap-3">
          <span className="inline-block size-2 bg-lime" />
          {label}
        </p>
        <h1 className="display rise text-[clamp(3.5rem,13vw,10rem)]" style={{ animationDelay: "80ms" }}>
          {title}
        </h1>
        {intro && (
          <p
            className="rise mt-6 max-w-xl text-lg text-muted"
            style={{ animationDelay: "160ms" }}
          >
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}
