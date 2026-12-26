import type { WeekSpan } from "@/lib/gardenMath";

export type SeedStartingCrop = {
  slug: string;
  name: string;
  plantSlug?: string;
  /** Weeks a seedling needs indoors before it's planted out. Leave out for crops sown straight outside. */
  weeksIndoors?: { min: number; max: number };
  /** When it goes outside, in weeks from the last spring frost. Negative means before it. */
  plantOut: WeekSpan;
  method: string;
  notes: string;
};

/**
 * Planting-out weeks and most seedling ages are from the University of New Hampshire's chart. Tomato
 * age is from Maryland and Minnesota. Peas, beans, and carrots are from Maryland's calendar.
 * The free PDF in public/downloads repeats ten of these crops, so update both together.
 */
export const seedStartingCrops: SeedStartingCrop[] = [
  {
    slug: "tomatoes",
    name: "Tomatoes",
    plantSlug: "tomatoes",
    weeksIndoors: { min: 5, max: 6 },
    plantOut: { from: 1, to: 2 },
    method: "Transplant",
    notes: "Frost kills them. Wait until nights stay reliably above 50°F."
  },
  {
    slug: "peppers",
    name: "Peppers",
    plantSlug: "peppers",
    weeksIndoors: { min: 8, max: 10 },
    plantOut: { from: 2, to: 2 },
    method: "Transplant",
    notes: "They need warm soil. Planted too early, they just sit there."
  },
  {
    slug: "eggplant",
    name: "Eggplant",
    weeksIndoors: { min: 8, max: 10 },
    plantOut: { from: 2, to: 3 },
    method: "Transplant",
    notes: "Treat it like a pepper. It needs a long head start and warm soil."
  },
  {
    slug: "basil",
    name: "Basil",
    weeksIndoors: { min: 6, max: 8 },
    plantOut: { from: 2, to: 2 },
    method: "Transplant",
    notes: "Very sensitive to cold. Even a light chill can blacken the leaves."
  },
  {
    slug: "cucumbers",
    name: "Cucumbers",
    plantSlug: "cucumbers",
    weeksIndoors: { min: 3, max: 4 },
    plantOut: { from: 1, to: 2 },
    method: "Transplant, or sow outside",
    notes: "The roots hate being disturbed. Use peat or paper pots, or sow outside once the soil reaches 70°F."
  },
  {
    slug: "zucchini",
    name: "Zucchini and squash",
    plantSlug: "zucchini",
    weeksIndoors: { min: 3, max: 4 },
    plantOut: { from: 2, to: 2 },
    method: "Transplant, or sow outside",
    notes: "It grows fast, so a head start is optional. Sow outside once the soil reaches 70°F."
  },
  {
    slug: "pumpkins-melons",
    name: "Pumpkins and melons",
    weeksIndoors: { min: 3, max: 4 },
    plantOut: { from: 2, to: 2 },
    method: "Transplant",
    notes: "Start them in peat or paper pots so you don't disturb the roots."
  },
  {
    slug: "broccoli",
    name: "Broccoli and Brussels sprouts",
    weeksIndoors: { min: 4, max: 6 },
    plantOut: { from: -4, to: -2 },
    method: "Transplant",
    notes: "They like cool weather, so get them out before the frost date."
  },
  {
    slug: "cabbage-kale",
    name: "Cabbage and kale",
    weeksIndoors: { min: 4, max: 6 },
    plantOut: { from: -4, to: -4 },
    method: "Transplant",
    notes: "Hardy once they've been hardened off."
  },
  {
    slug: "cauliflower",
    name: "Cauliflower",
    weeksIndoors: { min: 4, max: 6 },
    plantOut: { from: -2, to: -2 },
    method: "Transplant",
    notes: "Goes out a little later than broccoli and cabbage."
  },
  {
    slug: "onions-leeks",
    name: "Onions and leeks",
    weeksIndoors: { min: 8, max: 10 },
    plantOut: { from: -4, to: -4 },
    method: "Transplant",
    notes: "Usually the first seeds of the year. You can sow a whole tray and separate them later."
  },
  {
    slug: "lettuce",
    name: "Lettuce",
    weeksIndoors: { min: 4, max: 5 },
    plantOut: { from: -4, to: -3 },
    method: "Transplant, or sow outside",
    notes: "It bolts in heat, so an early start matters."
  },
  {
    slug: "spinach",
    name: "Spinach",
    weeksIndoors: { min: 4, max: 6 },
    plantOut: { from: -6, to: -3 },
    method: "Transplant, or sow outside",
    notes: "Very hardy. You can skip the indoor start and sow it straight outside."
  },
  {
    slug: "swiss-chard",
    name: "Swiss chard",
    weeksIndoors: { min: 4, max: 6 },
    plantOut: { from: -2, to: -2 },
    method: "Transplant, or sow outside",
    notes: "You can also sow it outside 4 weeks before your last frost."
  },
  {
    slug: "parsley",
    name: "Parsley",
    weeksIndoors: { min: 9, max: 10 },
    plantOut: { from: -3, to: -2 },
    method: "Transplant",
    notes: "Slow to get going, so it needs a long head start."
  },
  {
    slug: "peas",
    name: "Peas",
    plantOut: { from: -4, to: 2 },
    method: "Sow outside",
    notes: "Sow them as soon as the soil can be worked. They can take a light frost."
  },
  {
    slug: "radishes",
    name: "Radishes",
    plantOut: { from: -4, to: -2 },
    method: "Sow outside",
    notes: "Quick to grow, so sow a few at a time."
  },
  {
    slug: "carrots",
    name: "Carrots",
    plantOut: { from: 0, to: 6 },
    method: "Sow outside",
    notes: "They don't transplant. Thin the seedlings once they come up."
  },
  {
    slug: "beans",
    name: "Beans",
    plantOut: { from: 2, to: 2 },
    method: "Sow outside",
    notes: "They don't transplant well. Wait for warm soil, then sow until midsummer."
  }
];
