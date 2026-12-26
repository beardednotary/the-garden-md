import Link from "next/link";
import { notFound } from "next/navigation";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContentImageGallery } from "@/components/ContentImage";
import { FieldNote } from "@/components/FieldNote";
import { GuideSections } from "@/components/GuideSections";
import { QuickTable } from "@/components/QuickTable";
import { SectionHeading } from "@/components/SectionHeading";
import { SidebarPanel } from "@/components/SidebarPanel";
import { SourceList } from "@/components/SourceList";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { EmailCapture } from "@/components/EmailCapture";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getLastModifiedDate } from "@/lib/lastModified";
import { getGuide, getSources, getSymptom, siteUrl, symptoms, tools } from "@/lib/content";
import { contentHref } from "@/lib/mergedPages";
import { buildPageMetadata } from "@/lib/pageMetadata";

export function generateStaticParams() {
  return symptoms.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const symptom = getSymptom(slug);

  if (!symptom) {
    return {};
  }

  return buildPageMetadata({
    title: symptom.metaTitle,
    description: symptom.description,
    path: `/diagnose/${symptom.slug}`,
    type: "article"
  });
}

export default async function SymptomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const symptom = getSymptom(slug);

  if (!symptom) {
    notFound();
  }

  const guide = getGuide(symptom.slug);
  const relevantTools = tools.filter((entry) => symptom.recommendedTools.includes(entry.slug));
  const relatedSources = getSources(symptom.sources);
  const lastModified = getLastModifiedDate("data/symptoms.ts", "data/guides.ts");
  const updatedDateLabel = lastModified.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: symptom.questionTitle ?? symptom.name,
        description: symptom.description,
        url: `${siteUrl}/diagnose/${symptom.slug}`,
        dateModified: lastModified.toISOString(),
        author: { "@type": "Person", name: "Sam Ellery" },
        publisher: { "@type": "Organization", name: "GardenMD", url: siteUrl }
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: symptom.questionTitle ?? symptom.name,
            acceptedAnswer: { "@type": "Answer", text: symptom.quickAnswer }
          }
        ]
      }
    ]
  };

  const breadcrumbItems = [{ href: "/", label: "Home" }, { href: "/diagnose", label: "Diagnose" }, { label: symptom.name }];
  const breadcrumbJsonLd = buildBreadcrumbSchema(breadcrumbItems, siteUrl);

  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6">
      <Breadcrumbs items={breadcrumbItems} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,760px)_320px]">
        <article className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">Diagnostic Guide</p>
          <h1 className="mt-3 font-serif text-4xl text-green-dark md:text-5xl">{symptom.questionTitle ?? symptom.name}</h1>
          <p className="mt-4 text-lg text-muted">{symptom.quickAnswer}</p>
          <p className="mt-4 text-sm text-muted">
            Last updated: {updatedDateLabel} · Sources:{" "}
            {[...new Set(relatedSources.map((source) => source.organization))].join(", ")}
          </p>

          {symptom.images && symptom.images.length > 0 && (
            <div className="mt-6">
              <ContentImageGallery images={symptom.images} />
            </div>
          )}

          <section className="mt-10">
            <SectionHeading eyebrow="Quick Diagnosis" title="Start with the visible pattern" />
            <QuickTable rows={symptom.patterns} />
          </section>

          <section className="mt-10">
            <FieldNote title="Field Check" body={symptom.fieldCheck} />
            {symptom.video && (
              <div className="mt-4">
                <YouTubeEmbed video={symptom.video} />
              </div>
            )}
          </section>

          <section className="mt-10">
            <SectionHeading
              eyebrow="Do This First"
              title="Simple checks before you buy anything"
              description="Most garden problems have more than one possible cause. Start with the simplest explanation."
            />
            <ul className="space-y-3 border border-border bg-paper-light p-5 text-[15px] shadow-panel">
              {symptom.firstSteps.map((step) => (
                <li key={step} className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                  {step}
                </li>
              ))}
            </ul>
          </section>

          <GuideSections sections={guide} />

          <SourceList sources={relatedSources} />

          <div className="mt-10">
            <EmailCapture source={`diagnose-${symptom.slug}`} />
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </article>

        <aside className="space-y-5">
          <SidebarPanel title="At a Glance">
            <p>
              <strong>Body area:</strong> {symptom.bodyArea}
            </p>
            <p>
              <strong>Urgency:</strong> {symptom.urgency}
            </p>
            <p>
              <strong>Aliases:</strong> {symptom.aliases.join(", ")}
            </p>
          </SidebarPanel>
          <SidebarPanel title="Helpful Tools">
            <ul className="space-y-3">
              {relevantTools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={contentHref(`/tools/${tool.slug}`)} className="font-semibold underline-offset-4 hover:underline">
                    {tool.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted">{tool.description}</p>
                  <a
                    href={tool.affiliateUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="mt-1 inline-block text-sm text-green-dark underline-offset-4 hover:underline"
                  >
                    Check price on Amazon
                  </a>
                </li>
              ))}
            </ul>
            <AffiliateDisclosure />
          </SidebarPanel>
          <SidebarPanel title="Related Symptoms">
            <ul className="space-y-2">
              {symptom.relatedSymptoms.map((relatedSlug) => (
                <li key={relatedSlug}>
                  <Link href={`/diagnose/${relatedSlug}`} className="underline-offset-4 hover:underline">
                    {relatedSlug.replaceAll("-", " ")}
                  </Link>
                </li>
              ))}
            </ul>
          </SidebarPanel>
        </aside>
      </div>
    </div>
  );
}
