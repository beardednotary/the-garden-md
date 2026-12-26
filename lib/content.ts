import { calculators } from "@/data/calculators";
import { guides } from "@/data/guides";
import { pageGuides } from "@/data/pageGuides";
import { plants } from "@/data/plants";
import { sources } from "@/data/sources";
import { symptoms } from "@/data/symptoms";
import { systems } from "@/data/systems";
import { tools } from "@/data/tools";
import { isMerged } from "@/lib/mergedPages";

export {
  calculators,
  plants,
  sources,
  symptoms,
  systems,
  tools
};

export const siteUrl = "https://thegardenmd.com";

export function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

/** Tools that still have their own page. The rest are product cards inside a guide. */
export const publishedTools = tools.filter((entry) => !isMerged(`/tools/${entry.slug}`));

export function getGuide(symptomSlug: string) {
  return guides[symptomSlug] ?? [];
}

/** Guide sections for a tool, calculator, or watering page. */
export function getPageGuide(path: string) {
  return pageGuides[path] ?? [];
}

export function getSources(ids: string[] = []) {
  return ids.map((id) => getSource(id)).filter(isDefined);
}

export function getSymptom(slug: string) {
  return symptoms.find((entry) => entry.slug === slug);
}

export function getTool(slug: string) {
  return tools.find((entry) => entry.slug === slug);
}

export function getCalculator(slug: string) {
  return calculators.find((entry) => entry.slug === slug);
}

export function getSystem(slug: string) {
  return systems.find((entry) => entry.slug === slug);
}

export function getSource(id: string) {
  return sources.find((entry) => entry.id === id);
}
