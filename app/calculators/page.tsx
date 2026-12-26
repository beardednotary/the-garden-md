import { CardGrid } from "@/components/CardGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { calculators } from "@/lib/content";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "Garden Calculators: Soil, Mulch, Compost, Seeds",
  description: "Six calculators for soil, mulch, compost, containers, drip irrigation planning, and seed starting timing.",
  path: "/calculators"
});

const materialSlugs = ["raised-bed-soil-calculator", "container-soil-calculator", "mulch-calculator", "compost-calculator"];
const planningSlugs = ["drip-irrigation-planner", "seed-starting-calculator"];

export default function CalculatorsIndexPage() {
  const materialCalculators = calculators.filter((entry) => materialSlugs.includes(entry.slug));
  const planningCalculators = calculators.filter((entry) => planningSlugs.includes(entry.slug));

  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6">
      <SectionHeading
        as="h1"
        eyebrow="Calculators"
        title="Planning tools worth bookmarking"
        description="Straight answers on quantities and timing before you buy materials or start seeds, without the guesswork."
      />
      <p className="max-w-3xl text-[15px] leading-7 text-muted">
        It's easy to buy far too much soil, mulch, or compost when you guess by eye, or to come up short
        and make a second trip. Enter your measurements and these will work it out. The planners cover
        drip lines and when to start seeds.
      </p>

      <div className="mt-10">
        <SectionHeading eyebrow="Soil &amp; Materials" title="How much to buy" />
        <CardGrid
          items={materialCalculators.map((entry) => ({
            href: `/calculators/${entry.slug}`,
            title: entry.name,
            description: entry.description,
            meta: "Calculator",
            action: "Open calculator"
          }))}
        />
      </div>

      <div className="mt-10">
        <SectionHeading eyebrow="Planning &amp; Timing" title="What to do and when" />
        <CardGrid
          items={planningCalculators.map((entry) => ({
            href: `/calculators/${entry.slug}`,
            title: entry.name,
            description: entry.description,
            meta: "Calculator",
            action: "Open calculator"
          }))}
        />
      </div>
    </div>
  );
}
