import type { MetadataRoute } from "next";
import { getLastModifiedDate } from "@/lib/lastModified";
import { calculators, publishedTools, siteUrl, symptoms, systems } from "@/lib/content";

const staticRoutes = [
  { path: "", file: "app/page.tsx" },
  { path: "/diagnose", file: "app/diagnose/page.tsx" },
  { path: "/calculators", file: "app/calculators/page.tsx" },
  { path: "/tools", file: "data/tools.ts" },
  { path: "/plants", file: "data/plants.ts" },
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
  { items: calculators, prefix: "/calculators", files: ["data/calculators.ts", "data/calculatorGuides.ts"] },
  { items: systems, prefix: "/systems", files: ["data/systems.ts", "data/pageGuides.ts"] },
  { items: publishedTools, prefix: "/tools", files: ["data/tools.ts", "data/pageGuides.ts"] }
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
