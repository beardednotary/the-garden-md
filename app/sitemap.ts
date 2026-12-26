import type { MetadataRoute } from "next";
import { getLastModifiedDate } from "@/lib/lastModified";
import { calculators, plants, publishedCauses, publishedSolutions, siteUrl, symptoms, systems, tools } from "@/lib/content";

const staticRoutes = [
  { path: "", file: "app/page.tsx" },
  { path: "/diagnose", file: "app/diagnose/page.tsx" },
  { path: "/causes", file: "app/causes/page.tsx" },
  { path: "/solutions", file: "app/solutions/page.tsx" },
  { path: "/calculators", file: "app/calculators/page.tsx" },
  { path: "/systems", file: "app/systems/page.tsx" },
  { path: "/tools", file: "app/tools/page.tsx" },
  { path: "/plants", file: "app/plants/page.tsx" },
  { path: "/about", file: "app/about/page.tsx" },
  { path: "/editorial-process", file: "app/editorial-process/page.tsx" },
  { path: "/sources", file: "app/sources/page.tsx" },
  { path: "/contact", file: "app/contact/page.tsx" },
  { path: "/affiliate-disclosure", file: "app/affiliate-disclosure/page.tsx" },
  { path: "/privacy", file: "app/privacy/page.tsx" },
  { path: "/terms", file: "app/terms/page.tsx" }
];

const entityGroups: Array<{ items: Array<{ slug: string }>; prefix: string; files: string[] }> = [
  { items: symptoms, prefix: "/diagnose", files: ["data/symptoms.ts", "data/guides.ts"] },
  { items: publishedCauses, prefix: "/causes", files: ["data/causes.ts"] },
  { items: publishedSolutions, prefix: "/solutions", files: ["data/solutions.ts"] },
  { items: calculators, prefix: "/calculators", files: ["data/calculators.ts"] },
  { items: systems, prefix: "/systems", files: ["data/systems.ts"] },
  { items: tools, prefix: "/tools", files: ["data/tools.ts"] },
  { items: plants, prefix: "/plants", files: ["data/plants.ts"] }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map(({ path, file }) => ({
    url: `${siteUrl}${path}`,
    lastModified: getLastModifiedDate(file)
  }));

  const entityEntries = entityGroups.flatMap(({ items, prefix, files }) => {
    const lastModified = getLastModifiedDate(...files);
    return items.map((entry) => ({
      url: `${siteUrl}${prefix}/${entry.slug}`,
      lastModified
    }));
  });

  return [...staticEntries, ...entityEntries];
}
