import { CardGrid } from "@/components/CardGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { publishedCauses } from "@/lib/content";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "Common Causes of Plant Problems",
  description: "Common causes behind garden problems, with confirmation steps and the fixes connected to each.",
  path: "/causes"
});

export default function CausesIndexPage() {
  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6">
      <SectionHeading
        as="h1"
        eyebrow="Causes"
        title="Common causes behind garden problems"
        description="Each cause page covers how to confirm it, what it typically affects, and the simplest fix to try first."
      />
      <CardGrid
        items={publishedCauses.map((entry) => ({
          href: `/causes/${entry.slug}`,
          title: entry.name,
          description: entry.description,
          meta: entry.category,
          action: "View cause"
        }))}
      />
    </div>
  );
}
