/**
 * Pages that were merged into a fuller guide. Old path -> new path.
 *
 * next.config.ts turns this into permanent redirects, and contentHref() keeps
 * internal links pointing straight at the new page. Keep this file free of
 * "@/" imports so next.config.ts can load it.
 *
 * A "#section" must match a section id in data/guides.ts.
 */
export const mergedPages: Record<string, string> = {
  "/causes/spider-mites": "/diagnose/stippled-or-webbed-leaves#spider-mites",
  "/solutions/treat-spider-mites": "/diagnose/stippled-or-webbed-leaves#treat-spider-mites",

  "/causes/mealybugs-or-scale": "/diagnose/sticky-residue-or-cottony-spots#mealybugs-or-scale",
  "/solutions/treat-mealybugs-and-scale": "/diagnose/sticky-residue-or-cottony-spots#treat-mealybugs-and-scale",

  "/causes/root-bound": "/diagnose/roots-growing-out-of-pot#root-bound",
  "/solutions/repot-a-root-bound-plant": "/diagnose/roots-growing-out-of-pot#how-to-repot",

  "/causes/overwatering": "/diagnose/soil-staying-wet#overwatering",
  "/solutions/correct-overwatering": "/diagnose/soil-staying-wet#overwatering",
  "/causes/poor-drainage": "/diagnose/soil-staying-wet#poor-drainage",
  "/solutions/improve-soil-drainage": "/diagnose/soil-staying-wet#improve-drainage"
};

export function isMerged(path: string): boolean {
  return path in mergedPages;
}

/** The address to link to: the new page if this one was merged, otherwise the path itself. */
export function contentHref(path: string): string {
  return mergedPages[path] ?? path;
}
