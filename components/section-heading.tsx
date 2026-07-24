export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[.18em] text-accent">{eyebrow}</p>}
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/65">{description}</p>}
    </div>
  );
}
