import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getTool, isDefined } from "@/lib/content";
import type { GuideSection } from "@/lib/types";

export function GuideSections({ sections }: { sections: GuideSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="mt-10 scroll-mt-6">
          <SectionHeading eyebrow={section.eyebrow} title={section.title} />

          {section.effort && (
            <p className="mb-4 text-sm text-muted">
              <strong>Difficulty:</strong> {section.effort.difficulty} · <strong>Time:</strong> {section.effort.time} ·{" "}
              <strong>Cost:</strong> {section.effort.cost}
            </p>
          )}

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mb-4 leading-7">
              {paragraph}
            </p>
          ))}

          {section.table && (
            <div className="overflow-x-auto border border-border bg-paper-light shadow-panel">
              <table className="min-w-full border-collapse text-left text-sm md:text-[15px]">
                <thead>
                  <tr className="border-b border-border bg-[#efe9d8] text-xs uppercase tracking-[0.06em] text-green-dark md:tracking-[0.16em]">
                    {section.table.headers.map((header) => (
                      <th key={header} scope="col" className="px-2.5 py-3 md:px-4 font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map(([label, ...cells]) => (
                    <tr key={label} className="border-b border-border align-top last:border-b-0">
                      <th scope="row" className="px-2.5 py-3 md:px-4 font-semibold">
                        {label}
                      </th>
                      {cells.map((cell, index) => (
                        <td key={`${label}-${index}`} className="px-2.5 py-3 md:px-4">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section.steps && (
            <ol className="list-decimal space-y-3 border border-border bg-paper-light py-5 pl-10 pr-5 text-[15px] leading-7 shadow-panel">
              {section.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong> {step.body}
                </li>
              ))}
            </ol>
          )}

          {section.bullets && (
            <ul className="list-disc space-y-3 border border-border bg-paper-light py-5 pl-10 pr-5 text-[15px] leading-7 shadow-panel">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}

          {section.note && <p className="mt-4 leading-7">{section.note}</p>}

          {section.links && (
            <ul className="mt-4 space-y-2 text-[15px]">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-green-dark underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {section.products
            ?.map((slug) => getTool(slug))
            .filter(isDefined)
            .map((tool) => <ProductCard key={tool.slug} tool={tool} />)}
        </section>
      ))}
    </>
  );
}
