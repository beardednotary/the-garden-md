import { SectionHeading } from "@/components/SectionHeading";
import type { Source } from "@/lib/types";

export function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <section className="mt-10">
      <SectionHeading eyebrow="Sources" title="Reference material used on this page" />
      <div className="space-y-4">
        {sources.map((source) => (
          <article key={source.id} className="border border-border bg-paper-light p-5 shadow-panel">
            <h3 className="font-serif text-2xl text-green-dark">{source.organization}</h3>
            <p className="mt-2 text-[15px]">{source.title}</p>
            {source.updated && <p className="mt-1 text-sm text-muted">Updated: {source.updated}</p>}
            <a href={source.url} className="mt-3 inline-block text-sm text-green-dark underline-offset-4 hover:underline">
              Read the article
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
