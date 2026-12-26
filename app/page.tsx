import Link from "next/link";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { CardGrid } from "@/components/CardGrid";
import { SearchBox } from "@/components/SearchBox";
import { SectionHeading } from "@/components/SectionHeading";
import { calculators, publishedTools, symptoms, systems } from "@/lib/content";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "GardenMD: Diagnose Plant Problems by Symptom",
  description:
    "Work out why your plant is yellowing, wilting, or spotting. Check likely causes, try the simplest fix first, and use free soil and garden calculators.",
  path: "/",
  absoluteTitle: true
});

export default function HomePage() {
  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6 md:py-10">
      <section className="border border-border bg-paper-light p-6 shadow-panel md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">Garden Reference</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-green-dark md:text-5xl">
          Practical answers for common garden problems.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Search symptoms, compare likely causes, check the simplest fix first, and use calculators before you buy materials.
        </p>
        <div className="mt-6 max-w-2xl">
          <SearchBox variant="hero" />
        </div>
        <p className="mt-4 text-sm text-muted">
          Common problems:{" "}
          {["Yellow leaves", "Wilting", "Holes in leaves", "Wet soil", "White powder"].map((item, index) => (
            <span key={item}>
              {index > 0 ? " · " : ""}
              {item}
            </span>
          ))}
        </p>
      </section>

      <section className="mt-12">
        <SectionHeading
          eyebrow="Common Garden Problems"
          title="Start with the symptom you can actually see"
          description="If you are not sure what is wrong yet, start here. Compare the symptoms you see, check the most likely causes, and begin with the simplest fix."
        />
        <CardGrid
          items={symptoms.map((entry) => ({
            href: `/diagnose/${entry.slug}`,
            title: entry.name,
            description: entry.description,
            meta: `${entry.bodyArea} · ${entry.urgency}`,
            action: `Diagnose ${entry.name.toLowerCase()}`
          }))}
        />
      </section>

      <section className="mt-12">
        <SectionHeading
          eyebrow="Popular Calculators"
          title="Plain tools for planning soil, mulch, and irrigation"
          description="Use these to estimate soil, mulch, compost, and drip supplies before you haul bags home or order parts."
        />
        <CardGrid
          items={calculators.map((entry) => ({
            href: `/calculators/${entry.slug}`,
            title: entry.name,
            description: entry.description,
            meta: "Calculator",
            action: "Open calculator"
          }))}
        />
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHeading
            eyebrow="Watering and Irrigation"
            title="Water beds and pots the right way"
            description="If the same problem keeps coming back, the way you water may be the cause. These guides cover how much, how often, and what to do when you're away."
          />
          <CardGrid
            items={systems.map((entry) => ({
              href: `/systems/${entry.slug}`,
              title: entry.name,
              description: entry.summary,
              meta: "Watering guide",
              action: "Read the guide"
            }))}
          />
        </div>
        <aside className="border border-border bg-paper-light p-6 shadow-panel">
          <h2 className="border-b border-border pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-green-dark">
            Helpful Tools
          </h2>
          <ul className="mt-4 space-y-4">
            {publishedTools.map((tool) => (
              <li key={tool.slug}>
                <h3 className="font-serif text-2xl text-green-dark">
                  <Link href={`/tools/${tool.slug}`} className="underline-offset-4 hover:underline">
                    {tool.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-muted">{tool.typicalPrice}</p>
                <p className="mt-2 text-[15px] leading-7">{tool.description}</p>
                <a
                  href={tool.affiliateUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="mt-2 inline-block text-sm text-green-dark underline-offset-4 hover:underline"
                >
                  Check price on Amazon
                </a>
              </li>
            ))}
          </ul>
          <AffiliateDisclosure />
        </aside>
      </section>
    </div>
  );
}
