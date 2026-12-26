import type { SystemEntry } from "@/lib/types";

/** Watering guides. The full text is in data/pageGuides.ts. */
export const systems: SystemEntry[] = [
  {
    slug: "raised-bed-watering",
    name: "Raised bed watering",
    metaTitle: "Raised Bed Watering: How Much and How Often",
    title: "How to water a raised bed",
    summary:
      "How many gallons a raised bed needs each week, the best ways to water it, and a simple drip setup with a timer for your first bed.",
    intro:
      "Raised beds dry out faster than the ground. Aim for about an inch of water a week, more in hot weather, and check the soil two inches down before you water.",
    relatedTools: ["drip-irrigation-kits", "hose-timers", "soil-moisture-meters"],
    sources: [
      "src-umn-raised-beds",
      "src-umn-watering-vegetables",
      "src-clemson-drip",
      "src-umd-drip",
      "src-umn-mulching"
    ]
  },
  {
    slug: "container-watering-system",
    name: "Watering pots and houseplants",
    metaTitle: "How to Water Potted Plants, Even on Vacation",
    title: "How to water potted plants",
    summary:
      "How often to water outdoor pots and houseplants, when self-watering pots make sense, and how to keep plants alive while you're on vacation.",
    intro:
      "Pots hold little soil, so they dry out much faster than garden beds. Check the mix with a finger, water until it drains, and don't rely on a fixed schedule.",
    relatedTools: ["soil-moisture-meters", "drip-irrigation-kits", "hose-timers"],
    sources: [
      "src-iowa-containers",
      "src-umn-container-watering",
      "src-umn-watering-houseplants",
      "src-umd-containers",
      "src-illinois-houseplant-care",
      "src-umn-raised-beds",
      "src-umn-succulents",
      "src-clemson-drip"
    ]
  }
];
