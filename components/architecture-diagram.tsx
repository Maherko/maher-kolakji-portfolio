export function ArchitectureDiagram({ source, description }: { source: string; description: string }) {
  const lines = source.split("\n").slice(1);
  return (
    <figure className="rounded-2xl border border-line bg-muted/50 p-5">
      <div className="flex flex-wrap items-center gap-2" dir="ltr" aria-hidden>
        {lines.map((line, i) => {
          const clean = line.replace(/\[|\]|\(|\)|>/g, " ").replace(/--/g, "→").trim();
          return <span key={i} className="rounded-lg border border-line bg-paper px-3 py-2 font-mono text-xs">{clean}</span>;
        })}
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-ink/65">{description}</figcaption>
      <details className="mt-3">
        <summary className="cursor-pointer text-xs font-semibold text-accent">Mermaid source</summary>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-ink p-3 text-xs text-paper" dir="ltr"><code>{source}</code></pre>
      </details>
    </figure>
  );
}
