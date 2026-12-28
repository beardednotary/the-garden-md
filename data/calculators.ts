import type { Calculator } from "@/lib/types";

export const calculators: Calculator[] = [
  {
    slug: "raised-bed-soil-calculator",
    name: "Raised bed soil calculator",
    metaTitle: "Raised Bed Soil Calculator with Mel's Mix",
    description:
      "Find out how many bags or cubic yards of soil your raised bed needs, what to mix for it, and whether bags or bulk costs less.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "length x width x depth in inches / 12 = cubic feet",
    config: {
      kind: "volume",
      inputTitle: "Your raised bed",
      material: "soil",
      defaults: { length: 8, width: 4, depth: 12 },
      presetLabel: "Common depths:",
      depthPresets: [
        { label: "6 inches", inches: 6 },
        { label: "8 inches", inches: 8 },
        { label: "12 inches", inches: 12 },
        { label: "18 inches", inches: 18 }
      ],
      bagSizes: [1.5, 1, 2],
      showSoilMixes: true
    },
    sources: ["src-umn-raised-beds", "src-umd-raised-beds", "src-osu-compost", "src-sfg-mels-mix"],
    relatedContent: [
      { href: "/systems/raised-bed-watering", label: "How to water a raised bed" },
      { href: "/calculators/compost-calculator", label: "Compost calculator" }
    ]
  },
  {
    slug: "container-soil-calculator",
    name: "Pot volume calculator",
    metaTitle: "Pot Volume and Potting Soil Calculator (Liters)",
    description:
      "Measure a round or square pot to get its volume in liters (litres), gallons, and quarts, and how many bags of potting mix to buy.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "round pots: 3.14 x depth / 3 x (R x R + R x r + r x r), where R and r are half the top and base widths",
    config: { kind: "container" },
    sources: ["src-umd-containers", "src-ncsu-containers", "src-umd-repotting", "src-americanhort-nursery-stock"],
    relatedContent: [
      { href: "/systems/container-watering-system", label: "How to water potted plants" },
      { href: "/diagnose/soil-staying-wet", label: "What to do when soil stays wet" }
    ]
  },
  {
    slug: "mulch-calculator",
    name: "Mulch calculator",
    metaTitle: "Mulch Calculator: Bags and Cubic Yards",
    description:
      "Work out how many bags or cubic yards of mulch you need, then see how deep to spread it, which type to use, and what to avoid.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "area x depth in inches / 12 = cubic feet",
    config: {
      kind: "volume",
      inputTitle: "The area to cover",
      material: "mulch",
      defaults: { length: 10, width: 4, depth: 3 },
      presetLabel: "Common depths:",
      depthPresets: [
        { label: "2 inches", inches: 2 },
        { label: "3 inches", inches: 3 },
        { label: "4 inches", inches: 4 }
      ],
      bagSizes: [2, 1.5, 3]
    },
    sources: ["src-umn-mulching", "src-umd-slugs"]
  },
  {
    slug: "compost-calculator",
    name: "Compost calculator",
    metaTitle: "Compost Calculator for Raised Beds and Gardens",
    description:
      "Work out how much compost to buy for a new bed, an existing bed, a planter, or a lawn, in bags, cubic yards, or liters.",
    relatedTools: ["raised-bed-tools"],
    formulaLabel: "area x depth in inches / 12 = cubic feet",
    config: {
      kind: "volume",
      inputTitle: "The area to cover",
      material: "compost",
      defaults: { length: 8, width: 4, depth: 1 },
      presetLabel: "Use it for:",
      depthPresets: [
        { label: "New bed (3 inches)", inches: 3 },
        { label: "Yearly top-up (1 inch)", inches: 1 },
        { label: "Lawn (1/4 inch)", inches: 0.25 }
      ],
      bagSizes: [1, 1.5, 2]
    },
    sources: ["src-osu-compost", "src-umn-raised-beds"],
    relatedContent: [
      { href: "/calculators/raised-bed-soil-calculator", label: "Raised bed soil calculator" },
      { href: "/calculators/mulch-calculator", label: "Mulch calculator" }
    ]
  },
  {
    slug: "drip-irrigation-planner",
    name: "Drip irrigation planner",
    metaTitle: "Drip Irrigation Calculator: Tubing and Run Time",
    description:
      "Work out how much drip tubing and how many emitters your beds need, and how long to run the system each time you water.",
    relatedTools: ["hose-timers", "drip-irrigation-kits"],
    formulaLabel: "square feet x inches of water x 0.623 = gallons, then gallons / gallons per hour = hours",
    config: { kind: "drip" },
    sources: ["src-clemson-drip", "src-umd-drip", "src-psu-drip-run-time", "src-dripdepot-tubing"],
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
      "Enter your last spring frost date to see when to start seeds indoors, and when to plant 19 kinds of vegetables and herbs outside.",
    relatedTools: ["grow-lights"],
    formulaLabel: "planting-out date - weeks needed indoors = date to sow",
    config: { kind: "seedStarting" },
    context:
      "Start too early and seedlings get leggy and outgrow their pots. Start too late and you lose part of the season. A last frost date is only an average, so a cold snap can still come after it.",
    sources: [
      "src-unh-when-to-plant",
      "src-umd-when-to-plant",
      "src-umd-seed-starting",
      "src-umn-seed-starting",
      "src-noaa-last-freeze"
    ],
    relatedContent: [
      { href: "/diagnose/leggy-stretched-growth#fix-leggy-seedlings", label: "How to stop seedlings getting leggy" },
      { href: "/plants", label: "Common problems by plant" }
    ]
  }
];
