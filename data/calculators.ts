import type { Calculator } from "@/lib/types";

export const calculators: Calculator[] = [
  {
    slug: "raised-bed-soil-calculator",
    name: "Raised bed soil calculator",
    metaTitle: "Raised Bed Soil Calculator with Mel's Mix",
    description:
      "Estimate cubic feet, cubic yards, and common bag counts for a rectangular raised bed, including a Mel's Mix breakdown for Square Foot Gardening.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "length x width x (depth / 12)",
    config: { kind: "volume", bagSizeCubicFeet: 1.5, bagLabel: "1.5 cu ft soil bags", showMelsMixBreakdown: true }
  },
  {
    slug: "container-soil-calculator",
    name: "Container soil calculator",
    metaTitle: "Pot Volume and Potting Soil Calculator",
    description:
      "Estimate how much potting mix you need for a round or rectangular container before you fill it.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "container volume adjusted to cubic feet",
    config: { kind: "container" }
  },
  {
    slug: "mulch-calculator",
    name: "Mulch calculator",
    metaTitle: "Mulch Calculator: Bags and Cubic Yards",
    description:
      "Work out how many bags or cubic yards of mulch you need, then see how deep to spread it, which type to use, and what to avoid.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "area x mulch depth",
    config: { kind: "volume", bagSizeCubicFeet: 2, bagLabel: "2 cu ft mulch bags" },
    sources: ["src-umn-mulching", "src-umd-slugs"]
  },
  {
    slug: "compost-calculator",
    name: "Compost calculator",
    metaTitle: "Compost Calculator for Garden Beds",
    description:
      "Estimate how much compost to blend into a bed without overapplying it.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "area x compost depth",
    config: { kind: "volume", bagSizeCubicFeet: 1, bagLabel: "1 cu ft compost bags" }
  },
  {
    slug: "drip-irrigation-planner",
    name: "Drip irrigation planner",
    metaTitle: "Drip Irrigation Calculator for Garden Beds",
    description:
      "Work out how much drip tubing and how many emitters your beds need, then plan the timer, pressure regulator, and spacing for your soil.",
    relatedTools: ["hose-timers", "drip-irrigation-kits"],
    formulaLabel: "bed length x rows with allowance for bends and connections",
    config: { kind: "drip" },
    sources: ["src-clemson-drip", "src-umd-drip"],
    relatedContent: [
      { href: "/tools/drip-irrigation-kits", label: "Drip irrigation kits" },
      { href: "/systems/raised-bed-watering", label: "How to water a raised bed" },
      { href: "/systems/container-watering-system", label: "How to water potted plants" }
    ]
  },
  {
    slug: "seed-starting-calculator",
    name: "Seed starting calculator",
    metaTitle: "Seed Starting Calculator by Last Frost Date",
    description:
      "Enter your last spring frost date to see when to start seeds indoors and when it's safe to move common crops outside.",
    relatedTools: ["grow-lights"],
    formulaLabel: "last frost date +/- weeks per crop",
    config: { kind: "seedStarting" },
    context:
      "Start too early and seedlings get leggy and outgrow their pots. Start too late and you lose part of the season. The ranges here are wide on purpose, because a last frost date is an average, not a promise. A late cold snap can still come after it.",
    sources: ["src-umn-seed-starting", "src-umd-seed-starting"],
    relatedContent: [
      { href: "/diagnose/leggy-stretched-growth#fix-leggy-seedlings", label: "How to stop seedlings getting leggy" },
      { href: "/plants", label: "Common problems by plant" }
    ]
  }
];
