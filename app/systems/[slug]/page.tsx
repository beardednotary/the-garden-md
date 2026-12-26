import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GuideSections } from "@/components/GuideSections";
import { SidebarPanel } from "@/components/SidebarPanel";
import { SourceList } from "@/components/SourceList";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getPageGuide, getSources, getSystem, getTool, isDefined, siteUrl, systems } from "@/lib/content";
import { getLastModifiedDate } from "@/lib/lastModified";
import { contentHref } from "@/lib/mergedPages";
import { buildPageMetadata } from "@/lib/pageMetadata";

export function generateStaticParams() {
  return systems.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const system = getSystem(slug);
  return system
    ? buildPageMetadata({
        title: system.metaTitle,
        description: system.summary,
        path: `/systems/${system.slug}`,
        type: "article"
      })
    : {};
}

export default async function SystemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const system = getSystem(slug);

  if (!system) {
    notFound();
  }

  const relatedTools = system.relatedTools.map((toolSlug) => getTool(toolSlug)).filter(isDefined);

  const relatedSources = getSources(system.sources);
  const lastModified = getLastModifiedDate("data/systems.ts", "data/pageGuides.ts");
  const updatedDateLabel = lastModified.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: system.title,
    description: system.summary,
    url: `${siteUrl}/systems/${system.slug}`,
    dateModified: lastModified.toISOString(),
    author: { "@type": "Person", name: "Sam Ellery" },
    publisher: { "@type": "Organization", name: "GardenMD", url: siteUrl }
  };

  const breadcrumbItems = [{ href: "/", label: "Home" }, { label: system.name }];
  const breadcrumbJsonLd = buildBreadcrumbSchema(breadcrumbItems, siteUrl);

  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6">
      <Breadcrumbs items={breadcrumbItems} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,760px)_320px]">
        <article className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">Watering Guide</p>
          <h1 className="mt-3 font-serif text-4xl text-green-dark md:text-5xl">{system.title}</h1>
          <p className="mt-4 text-lg text-muted">{system.intro}</p>
          <p className="mt-4 text-sm text-muted">
            Last updated: {updatedDateLabel} · Sources:{" "}
            {[...new Set(relatedSources.map((source) => source.organization))].join(", ")}
          </p>
          <GuideSections sections={getPageGuide(`/systems/${system.slug}`)} />
          <SourceList sources={relatedSources} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </article>
        <aside className="space-y-5">
          <SidebarPanel title="Related Tools">
            <ul className="space-y-3">
              {relatedTools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={contentHref(`/tools/${tool.slug}`)} className="font-semibold underline-offset-4 hover:underline">
                    {tool.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted">{tool.description}</p>
                </li>
              ))}
            </ul>
          </SidebarPanel>
        </aside>
      </div>
    </div>
  );
}
