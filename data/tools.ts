import type { ToolEntry } from "@/lib/types";

const AMAZON_TAG = "gardenmd-20";

function amazonProductUrl(asin: string) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}

export const tools: ToolEntry[] = [
  {
    slug: "soil-moisture-meters",
    name: "Soil moisture meters",
    metaTitle: "How to Test Soil Moisture with a Moisture Meter",
    category: "Testing",
    typicalPrice: "$15 to $40",
    useCases: ["Checking wet soil", "Comparing container moisture", "Avoiding repeat overwatering"],
    worksFor: ["soil-staying-wet", "wilting", "yellow-leaves"],
    avoidIf: ["Your pots are small enough to check with a finger"],
    features: ["Long enough probe", "Clear analog dial", "No required battery"],
    description:
      "How to use a soil moisture meter, why the readings can be wrong, and when your finger does the job just as well.",
    featuredProduct: "XLUX Plant Soil Moisture Meter (battery-free)",
    affiliateUrl: amazonProductUrl("B0H25GXM85"),
    sources: ["src-clemson-indoor-watering", "src-umn-watering-houseplants"],
    relatedContent: [
      { href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" },
      { href: "/diagnose/wilting", label: "Why plants wilt" },
      { href: "/systems/container-watering-system", label: "How to water potted plants" }
    ]
  },
  {
    slug: "hose-timers",
    name: "Hose timers",
    metaTitle: "Hose Timers: What to Look For",
    category: "Irrigation",
    typicalPrice: "$25 to $60",
    useCases: ["Vacation watering", "Consistent bed irrigation", "Drip scheduling"],
    worksFor: ["wilting", "blossom-end-rot"],
    avoidIf: ["Your beds need very different amounts of water. Look for a timer with several outlets"],
    features: ["Clear scheduling controls", "Manual override", "Reliable battery compartment"],
    description:
      "A basic timer helps keep watering consistent, especially for raised beds and containers that dry unevenly.",
    featuredProduct: "Orbit 62056 One-Outlet Single-Dial Hose Faucet Timer",
    affiliateUrl: amazonProductUrl("B004ROPSOI")
  },
  {
    slug: "bypass-pruners",
    name: "Bypass pruners",
    metaTitle: "Bypass Pruners: What to Look For",
    category: "Pruning",
    typicalPrice: "$20 to $55",
    useCases: ["Removing infected growth", "Thinning crowded plants", "Routine garden cleanup"],
    worksFor: ["black-spot-on-leaves", "white-powder-on-leaves"],
    avoidIf: ["You need to cut branches thicker than about an inch. Use loppers"],
    features: ["Comfortable grip", "Replaceable blade you can sharpen", "Easy lock"],
    description:
      "Bypass pruners cut like scissors, so they crush the stem less than anvil pruners. Use them for removing diseased leaves and thinning crowded plants.",
    featuredProduct: "Felco F-2 Classic Manual Hand Pruner",
    affiliateUrl: amazonProductUrl("B00023RYS6"),
    sources: ["src-umd-pruning-tools"]
  },
  {
    slug: "garden-netting",
    name: "Garden netting",
    metaTitle: "Garden Netting for Insects: What to Look For",
    category: "Protection",
    typicalPrice: "$10 to $35",
    useCases: ["Keeping beetles and caterpillars off crops", "Covering young plants", "Bird protection"],
    worksFor: ["holes-in-leaves"],
    avoidIf: ["The pests are already on the plant", "You need heavy-duty wildlife exclusion"],
    features: ["Fine insect mesh rather than wide bird netting", "Enough width to reach the ground on every side", "Reusable, UV-stabilized material"],
    description:
      "Fine insect mesh can keep beetles and caterpillars off crops if it goes on early and is sealed at the edges. Wide-hole bird netting stops birds, not insects.",
    featuredProduct: "KLEWEE Garden Netting (fine mesh)",
    affiliateUrl: amazonProductUrl("B0CYZG3683")
  },
  {
    slug: "raised-bed-tools",
    name: "Raised bed tools",
    metaTitle: "Raised Bed Tools: What to Look For",
    category: "Bed prep",
    typicalPrice: "$20 to $80",
    useCases: ["Mixing soil", "Adjusting drainage", "Routine maintenance"],
    worksFor: ["soil-staying-wet"],
    avoidIf: ["You only need one specific hand tool"],
    features: ["Sturdy handle", "Rust-resistant head", "Comfortable working height"],
    description:
      "A small set of dependable bed tools goes further than a large set of low-quality gadgets.",
    featuredProduct: "FLORA GUARD 6-Piece Garden Tool Set",
    affiliateUrl: amazonProductUrl("B071W8GDW5")
  },
  {
    slug: "soil-test-kits",
    name: "Soil test kits",
    metaTitle: "How to Test Garden Soil: Home Kit or Lab?",
    category: "Testing",
    typicalPrice: "$12 to $25",
    useCases: ["Checking pH before amending soil", "Confirming a nutrient deficiency", "Planning fertilizer use"],
    worksFor: ["yellow-leaves"],
    avoidIf: ["You need exact numbers. Use a lab instead"],
    features: ["Separate pH and N-P-K tests", "Clear color-comparison chart", "Enough capsules for repeat testing"],
    description:
      "How to take a proper soil sample, when a home kit is good enough, when to pay for a lab test, and what to do with the results.",
    featuredProduct: "Luster Leaf 1601 Rapitest Soil Test Kit",
    affiliateUrl: amazonProductUrl("B00WIRPQLQ"),
    sources: ["src-umd-soil-testing", "src-umn-soil-testing", "src-uc-nutrients", "src-umd-nutrient-vegetables", "src-umd-fertilizer-salt"]
  },
  {
    slug: "neem-oil",
    name: "Neem oil",
    metaTitle: "How to Use Neem Oil on Plants Safely",
    category: "Pest & Disease",
    typicalPrice: "$12 to $20",
    useCases: ["Aphids, spider mites, and mild powdery mildew", "Getting an infection under control early"],
    worksFor: ["curling-leaves", "white-powder-on-leaves", "stippled-or-webbed-leaves", "sticky-residue-or-cottony-spots"],
    avoidIf: ["The plant is badly infested", "The pests are hidden inside curled leaves"],
    features: ["A concentrate you mix yourself, or a ready-to-use spray for a few plants", "A label that lists your plant", "Labeled for edible plants if you grow vegetables"],
    description:
      "How to use neem oil without burning your plants. Which pests and diseases it works on, how to mix and test it, and when not to spray.",
    featuredProduct: "Bonide Captain Jack's Neem Oil, 16 oz Concentrate",
    affiliateUrl: amazonProductUrl("B006QYSAPQ"),
    sources: ["src-npic-neem", "src-uc-mildew-vegetables", "src-uc-aphids", "src-uc-spider-mites", "src-uc-mealybugs", "src-clemson-houseplant-insects", "src-clemson-rose-diseases"]
  },
  {
    slug: "drip-irrigation-kits",
    name: "Drip irrigation kits",
    metaTitle: "Drip Irrigation Kits: Choose, Install, and Run",
    category: "Irrigation",
    typicalPrice: "$30 to $60",
    useCases: ["Setting up a first drip system", "Fitting one raised bed", "Reducing wet-foliage disease risk"],
    worksFor: ["wilting", "blossom-end-rot", "plants-not-producing-fruit"],
    avoidIf: ["You already have a multi-zone system and only need parts"],
    features: ["Includes tubing, emitters, and stakes", "Sized for a single bed", "Compatible with a standard hose timer"],
    description:
      "How to choose a drip irrigation kit, install it in an afternoon, and set how long it should run for sandy or clay soil.",
    featuredProduct: "Rain Bird GARDENKIT Raised Bed Drip Irrigation Kit",
    affiliateUrl: amazonProductUrl("B0BCH7PYCD"),
    context:
      "Drip puts water at the roots, slowly and evenly. Leaves stay dry, which helps prevent disease, and very little is lost to evaporation or runoff. The University of Maryland puts it at 90 to 95 percent of the water reaching the soil. A kit sized for your bed saves you from working out which parts fit together.",
    sources: ["src-clemson-drip", "src-umd-drip"],
    relatedContent: [
      { href: "/calculators/drip-irrigation-planner", label: "Drip irrigation planner" },
      { href: "/systems/raised-bed-watering", label: "How to water a raised bed" },
      { href: "/diagnose/wilting#underwatering", label: "How to water a plant that got too dry" }
    ]
  },
  {
    slug: "copper-fungicide",
    name: "Copper fungicide",
    metaTitle: "Copper Fungicide for Plants: When to Use It",
    category: "Pest & Disease",
    typicalPrice: "$12 to $22",
    useCases: ["Treating black spot on roses", "Broad-spectrum fungal disease control", "Organic-approved fungicide use"],
    worksFor: ["black-spot-on-leaves"],
    avoidIf: ["You haven't confirmed it's a fungus", "You want to clear spots that are already there"],
    features: ["Concentrate you dilute yourself", "OMRI-listed for organic gardening", "Labeled for roses, vegetables, and fruit trees"],
    description:
      "Clemson Extension suggests using copper on dormant roses. Clean up fallen leaves and open up the plant before you reach for any spray.",
    featuredProduct: "Bonide Captain Jack Copper Fungicide, 16 oz Concentrate",
    affiliateUrl: amazonProductUrl("B0CVQR4FND")
  },
  {
    slug: "grow-lights",
    name: "Grow lights",
    metaTitle: "Grow Lights for Seedlings: What to Look For",
    category: "Propagation",
    typicalPrice: "$25 to $45",
    useCases: ["Starting seedlings indoors", "Overwintering leggy houseplants", "Supplementing a dim windowsill"],
    worksFor: ["leggy-stretched-growth"],
    avoidIf: ["Your plants already get several hours of direct sun where they sit"],
    features: ["Full-spectrum output", "Linkable fixtures for multiple trays", "Individual on/off switches"],
    description:
      "A basic white light hung close to seedlings prevents leggy growth. Look for a fixture that covers the whole tray.",
    featuredProduct: "Barrina T5 Grow Lights, 2ft 40W Full Spectrum, 4-Pack",
    affiliateUrl: amazonProductUrl("B0814LNBHH")
  },
  {
    slug: "sticky-traps",
    name: "Sticky traps",
    metaTitle: "Sticky Traps for Fungus Gnats: What They Do",
    category: "Pest & Disease",
    typicalPrice: "$8 to $15",
    useCases: ["Monitoring and reducing fungus gnats", "Catching whiteflies and fruit flies", "Confirming a flying-pest problem before treating"],
    worksFor: ["small-flies-around-soil"],
    avoidIf: ["Your soil-dwelling pest problem doesn't involve flying adults"],
    features: ["Bright yellow color specifically attracts flying pests", "No odor or spray", "Doubles as a way to monitor whether a treatment is working"],
    description:
      "Traps catch adult gnats and show how bad the problem is. They won't fix the damp soil the gnats breed in.",
    featuredProduct: "Kensizer 20-Pack Yellow Sticky Traps",
    affiliateUrl: amazonProductUrl("B07KRRJT5J")
  },
  {
    slug: "humidifier",
    name: "Humidifier",
    metaTitle: "Humidifiers for Houseplants: What to Look For",
    category: "Propagation",
    typicalPrice: "$25 to $40",
    useCases: ["Raising humidity for tropical houseplants", "Countering dry indoor heating season air", "Preventing crispy leaf tips and edges"],
    worksFor: ["brown-leaf-tips-and-edges"],
    avoidIf: ["Your plants are cacti or succulents", "The soil is staying wet, which is a watering problem"],
    features: ["Cool mist output", "Sized for a single room or plant grouping", "Quiet enough to run continuously"],
    description:
      "A small humidifier near a cluster of tropical houseplants is a more dependable way to raise humidity than misting.",
    featuredProduct: "LEVOIT Top Fill Cool Mist Humidifier, 1.8L",
    affiliateUrl: amazonProductUrl("B07QWJG68W")
  }
];
