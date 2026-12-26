import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { SourceList } from "@/components/SourceList";
import { getSources, plants } from "@/lib/content";
import { buildPageMetadata } from "@/lib/pageMetadata";

export const metadata = buildPageMetadata({
  title: "Common Plant Problems, Plant by Plant",
  description:
    "The most common problems with tomatoes, peppers, cucumbers, zucchini, roses, hydrangeas, and popular houseplants, with the likely cause and a fix for each.",
  path: "/plants"
});

export default function PlantsPage() {
  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6">
      <SectionHeading
        as="h1"
        eyebrow="Plants"
        title="Common problems by plant"
        description="Find your plant, match what you see, and go straight to the fix."
      />

      <nav aria-label="Plants on this page">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 border border-border bg-paper-light p-5 text-[15px] shadow-panel">
          {plants.map((plant) => (
            <li key={plant.slug}>
              <a href={`#${plant.slug}`} className="text-green-dark underline underline-offset-4">
                {plant.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-[860px]">
        {plants.map((plant) => (
          <section key={plant.slug} id={plant.slug} className="mt-12 scroll-mt-6">
            <SectionHeading eyebrow={plant.season} title={plant.name} description={plant.summary} />
            <div className="overflow-x-auto border border-border bg-paper-light shadow-panel">
              <table className="min-w-full border-collapse text-left text-sm md:text-[15px]">
                <thead>
                  <tr className="border-b border-border bg-[#efe9d8] text-xs uppercase tracking-[0.06em] text-green-dark md:tracking-[0.16em]">
                    <th scope="col" className="px-2.5 py-3 font-semibold md:px-4">
                      What you see
                    </th>
                    <th scope="col" className="px-2.5 py-3 font-semibold md:px-4">
                      Likely cause
                    </th>
                    <th scope="col" className="px-2.5 py-3 font-semibold md:px-4">
                      What to do
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {plant.problems.map((problem) => (
                    <tr key={problem.sign} className="border-b border-border align-top last:border-b-0">
                      <th scope="row" className="px-2.5 py-3 font-semibold md:px-4">
                        {problem.sign}
                      </th>
                      <td className="px-2.5 py-3 md:px-4">{problem.cause}</td>
                      <td className="px-2.5 py-3 md:px-4">
                        <Link href={problem.href} className="text-green-dark underline underline-offset-4">
                          {problem.action}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <SourceList sources={getSources([...new Set(plants.flatMap((plant) => plant.sources))])} />
      </div>
    </div>
  );
}
