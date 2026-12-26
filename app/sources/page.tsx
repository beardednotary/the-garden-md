import { sources } from "@/lib/content";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "Sources",
  description: "The university extension offices and research organizations cited throughout GardenMD.",
  path: "/sources"
});

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-shell px-4 py-10 md:px-6">
      <h1 className="font-serif text-4xl text-green-dark">Sources</h1>
      <div className="mt-8 space-y-4">
        {sources.map((source) => (
          <article key={source.id} className="border border-border bg-paper-light p-5 shadow-panel">
            <h2 className="font-serif text-2xl text-green-dark">{source.title}</h2>
            <p className="mt-2">{source.organization}</p>
            {source.updated && <p className="mt-1 text-sm text-muted">Updated: {source.updated}</p>}
            <a href={source.url} className="mt-3 inline-block underline-offset-4 hover:underline">
              Read the article
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
