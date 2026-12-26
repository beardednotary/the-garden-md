import { AffiliateButton } from "@/components/AffiliateButton";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import type { ToolEntry } from "@/lib/types";

/** Buying notes for a tool that is covered inside a guide. Its id is the tool slug, so old tool pages can redirect here. */
export function ProductCard({ tool }: { tool: ToolEntry }) {
  return (
    <section id={tool.slug} className="mt-4 scroll-mt-6 border border-border bg-paper-light p-5 shadow-panel">
      <h3 className="font-serif text-2xl text-green-dark">{tool.name}</h3>
      <p className="mt-2 text-[15px] leading-7">{tool.description}</p>
      <h4 className="mt-4 text-sm font-semibold text-green-dark">What to look for</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-7">
        {tool.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <h4 className="mt-4 text-sm font-semibold text-green-dark">Skip it if</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-7">
        {tool.avoidIf.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-4 text-[15px]">
        <strong>Our pick:</strong> {tool.featuredProduct} ({tool.typicalPrice} is typical)
      </p>
      <div className="mt-3">
        <AffiliateButton href={tool.affiliateUrl} />
      </div>
      <AffiliateDisclosure />
    </section>
  );
}
