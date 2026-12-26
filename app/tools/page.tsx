import Link from "next/link";
import { CardGrid } from "@/components/CardGrid";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { SourceList } from "@/components/SourceList";
import { getSources, publishedTools, tools } from "@/lib/content";
import { contentHref } from "@/lib/mergedPages";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "Garden Tool Guides: What to Look For",
  description:
    "What to look for in pruners, moisture meters, soil tests, drip kits, neem oil, grow lights, and more, and when you don't need to buy anything.",
  path: "/tools"
});

const toolHref = (slug: string) => contentHref(`/tools/${slug}`);
const onThisPage = tools.filter((entry) => toolHref(entry.slug).startsWith("/tools#"));
const inGuides = tools.filter((entry) => !publishedTools.includes(entry) && !onThisPage.includes(entry));

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6">
      <SectionHeading
        as="h1"
        eyebrow="Tools"
        title="Tools that solve a specific garden problem"
        description="What each tool is good for, what to look for, and when you probably don't need to buy it."
      />
      <CardGrid
        items={publishedTools.map((entry) => ({
          href: `/tools/${entry.slug}`,
          title: entry.name,
          description: entry.description,
          meta: `${entry.category} · ${entry.typicalPrice}`,
          action: "Read the guide"
        }))}
      />

      <section className="mt-12">
        <SectionHeading
          eyebrow="By Problem"
          title="Buying notes inside our guides"
          description="These only make sense for one problem, so we cover them alongside the fix."
        />
        <ul className="space-y-3 border border-border bg-paper-light p-5 text-[15px] leading-7 shadow-panel">
          {inGuides.map((entry) => (
            <li key={entry.slug} className="border-b border-border pb-3 last:border-b-0 last:pb-0">
              <Link href={toolHref(entry.slug)} className="font-semibold text-green-dark underline underline-offset-4">
                {entry.name}
              </Link>
              : {entry.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-[760px]">
        <SectionHeading eyebrow="Everyday Tools" title="Pruners and hand tools" />
        {onThisPage.map((entry) => (
          <ProductCard key={entry.slug} tool={entry} />
        ))}
        <SourceList sources={getSources(onThisPage.flatMap((entry) => entry.sources ?? []))} />
      </section>
    </div>
  );
}
