import { calculators } from "@/data/calculators";
import { plants } from "@/data/plants";
import { searchTopics } from "@/data/searchTopics";
import { symptoms } from "@/data/symptoms";
import { systems } from "@/data/systems";
import { tools } from "@/data/tools";
import { contentHref } from "@/lib/mergedPages";

export type SearchEntry = {
  href: string;
  title: string;
  category: string;
  keywords: string;
};

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const entry of symptoms) {
    entries.push({
      href: `/diagnose/${entry.slug}`,
      title: entry.name,
      category: "Diagnose",
      keywords: [entry.name, ...entry.aliases, entry.description].join(" ").toLowerCase()
    });
  }
  for (const entry of searchTopics) {
    entries.push({
      href: entry.href,
      title: entry.title,
      category: "Guide",
      keywords: [entry.title, entry.keywords ?? ""].join(" ").toLowerCase()
    });
  }
  for (const entry of tools) {
    entries.push({
      href: contentHref(`/tools/${entry.slug}`),
      title: entry.name,
      category: "Tool",
      keywords: [entry.name, entry.featuredProduct, ...entry.useCases].join(" ").toLowerCase()
    });
  }
  for (const entry of plants) {
    entries.push({
      href: `/plants#${entry.slug}`,
      title: entry.name,
      category: "Plant",
      keywords: [entry.name, entry.summary].join(" ").toLowerCase()
    });
  }
  for (const entry of systems) {
    entries.push({
      href: `/systems/${entry.slug}`,
      title: entry.name,
      category: "Watering",
      keywords: [entry.name, entry.summary].join(" ").toLowerCase()
    });
  }
  for (const entry of calculators) {
    entries.push({
      href: `/calculators/${entry.slug}`,
      title: entry.name,
      category: "Calculator",
      keywords: [entry.name, entry.description].join(" ").toLowerCase()
    });
  }

  return entries;
}

export const searchIndex: SearchEntry[] = buildIndex();

export function searchSite(query: string, limit = 8): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [];
  }

  const scored = searchIndex
    .map((entry) => {
      const titleLower = entry.title.toLowerCase();
      let score = -1;
      if (titleLower === q) {
        score = 3;
      } else if (titleLower.startsWith(q)) {
        score = 2;
      } else if (titleLower.includes(q)) {
        score = 1;
      } else if (entry.keywords.includes(q)) {
        score = 0;
      }
      return { entry, score };
    })
    .filter((result) => result.score >= 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((result) => result.entry);
}
