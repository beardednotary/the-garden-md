import { nurseryPots, pottingMixBags, vegetablePotSizes } from "@/data/containerSizes";
import {
  bagsNeeded,
  CUBIC_FEET_PER_YARD,
  DRY_QUARTS_PER_CUBIC_FOOT,
  GALLONS_PER_CUBIC_FOOT,
  layerVolume,
  LITERS_PER_CUBIC_FOOT,
  planDrip,
  roundPotVolume
} from "@/lib/gardenMath";
import type { GuideSection } from "@/lib/types";

const show = (value: number, digits = value < 10 ? 1 : 0) =>
  value.toLocaleString("en-US", { maximumFractionDigits: digits });

/** Square feet that a volume covers at a depth in inches. */
const coverage = (cubicFeet: number, depth: number) => (cubicFeet * 12) / depth;

const SOIL_BAG = 1.5;

function bedCell(length: number, width: number, depth: number) {
  const volume = layerVolume(length * width, depth);
  return `${show(volume)} cubic feet (${show(volume * LITERS_PER_CUBIC_FOOT, 0)} liters), ${bagsNeeded(volume, SOIL_BAG)} bags`;
}

/** A typical tapered pot: as deep as it's wide, base three-quarters as wide, filled to an inch below the rim. */
const typicalPot = (width: number) => roundPotVolume(width, width * 0.75, width - 1);

const exampleDrip = planDrip({
  bedLength: 8,
  bedWidth: 4,
  beds: 1,
  linesPerBed: 3,
  emitterSpacing: 12,
  emitterFlow: 0.5,
  inchesPerWeek: 1,
  daysPerWeek: 3
});

/** A nursery pot's smallest and largest volume, from cubic inches to another unit. */
const potRange = (min: number, max: number, perCubicFoot: number, digits?: number) =>
  `${show((min / 1728) * perCubicFoot, digits)} to ${show((max / 1728) * perCubicFoot, digits)}`;

const gallons = (count: number) => (count === 0.5 ? "Half a gallon" : `${count} gallons`);

/**
 * Guide sections for the calculator pages, keyed by page path. Every claim should be supported by an
 * article in that page's `sources`. Tables use the calculators' own math, so the two always agree.
 */
export const calculatorGuides: Record<string, GuideSection[]> = {
  "/calculators/raised-bed-soil-calculator": [
    {
      id: "common-bed-sizes",
      eyebrow: "Quick Answers",
      title: "How much soil common raised beds need",
      table: {
        headers: ["Bed in feet", "6 inches deep", "12 inches deep"],
        rows: [
          [4, 2],
          [4, 4],
          [6, 3],
          [8, 3],
          [8, 4],
          [10, 4],
          [12, 4]
        ].map(([length, width]) => [`${width} x ${length}`, bedCell(length, width, 6), bedCell(length, width, 12)])
      },
      note: "Bag counts are for 1.5 cubic foot bags. A cubic yard is 27 cubic feet, or 18 of those bags."
    },
    {
      id: "how-deep",
      eyebrow: "Before You Buy",
      title: "How deep a raised bed should be",
      table: {
        headers: ["Where the bed sits", "Depth to fill"],
        rows: [
          ["On open ground", "At least 8 inches of new mix. Roots keep growing into the soil below"],
          ["On a patio, growing leafy greens, beans, or cucumbers", "At least 8 inches"],
          ["On a patio, growing peppers, tomatoes, or squash", "12 to 24 inches"]
        ]
      },
      note: "Beds on a hard surface dry out faster, because the roots can't reach any water below the bed."
    },
    {
      id: "soil-mixes",
      eyebrow: "Choosing",
      title: "Which soil mix to use",
      table: {
        headers: ["Mix", "Recipe", "Good to know"],
        rows: [
          [
            "Topsoil and compost",
            "One-half to two-thirds topsoil, and the rest compost made from plants",
            "Best for beds on open ground. Look for loam or sandy loam"
          ],
          [
            "Potting mix and compost",
            "Half and half",
            "Best on a patio. It dries out quickly, so expect to water more"
          ],
          ["Mel's Mix", "One-third each of compost, peat or coir, and coarse vermiculite", "Made for square foot gardens"]
        ]
      },
      note: "Don't fill a bed with compost alone. It dries out quickly, and it can repel water once it's dry. Go easy on composted manure too, because it adds a lot of phosphorus."
    },
    {
      id: "mels-mix",
      eyebrow: "Recipe",
      title: "How to make Mel's Mix",
      paragraphs: [
        "Mel's Mix comes from the Square Foot Gardening method. It's equal parts compost, peat moss or coco coir, and coarse vermiculite, measured by volume. These amounts fill a bed 6 inches deep."
      ],
      table: {
        headers: ["Bed in feet", "Total mix", "Of each ingredient"],
        rows: [
          [4, 2],
          [4, 4],
          [8, 4]
        ].map(([length, width]) => {
          const total = layerVolume(length * width, 6);
          return [
            `${width} x ${length}`,
            `${show(total)} cubic feet`,
            `${show(total / 3)} cubic feet, or ${show((total / 3) * (GALLONS_PER_CUBIC_FOOT / 5), 0)} five-gallon buckets`
          ];
        })
      },
      bullets: [
        "Blend several kinds of compost if you're buying it in bags. The method's founder suggested five.",
        "Loosen peat before you measure it. It's sold squashed into a bale, so go by the expanded volume on the label.",
        "Peat has drawbacks. The University of Minnesota says peat and coir can dry a raised bed out, and that peat raises environmental concerns."
      ]
    },
    {
      id: "how-to-fill",
      eyebrow: "How To",
      title: "How to fill a raised bed",
      effort: { difficulty: "Moderate", time: "An afternoon", cost: "$$ to $$$" },
      steps: [
        {
          title: "Deal with the grass.",
          body: "Cover it with plain cardboard, with the tape taken off, and 2 to 4 inches of compost. It dies in 8 to 12 weeks, and the cardboard rots away."
        },
        {
          title: "Loosen the ground.",
          body: "Push a garden fork in and rock it back and forth across the whole bed. You don't need to turn the soil over."
        },
        { title: "Mix as you fill.", body: "Blend the ingredients together so you don't end up with separate layers." },
        { title: "Expect it to sink.", body: "The compost keeps breaking down, so the level drops. Top the bed up when it does." },
        { title: "Add compost each year.", body: "Use a quarter inch to 1 inch, mixed into the top of the bed." }
      ],
      links: [
        { href: "/calculators/compost-calculator", label: "Work out how much compost to buy" },
        { href: "/systems/raised-bed-watering", label: "How to water a raised bed" }
      ]
    },
    {
      id: "spend-less",
      eyebrow: "Budget",
      title: "How to spend less on soil",
      bullets: [
        "Buy topsoil in bulk. By the cubic yard, it's usually much cheaper than bags. Compare your local prices in the calculator above.",
        "Order everything at once. Delivery is often a flat fee, whatever the amount.",
        "Check topsoil before you pay. It should be dark and crumbly and smell of earth. Ask the seller for a soil test.",
        "In beds over 2 feet tall, fill the bottom with layers of sticks and leaves, and save the good mix for the top."
      ]
    }
  ],
  "/calculators/container-soil-calculator": [
    {
      id: "common-pot-sizes",
      eyebrow: "Quick Answers",
      title: "How much soil common pots hold",
      table: {
        headers: ["Width at top", "Liters", "Gallons", "Quarts to buy"],
        rows: [6, 8, 10, 12, 14, 16, 18, 20, 24].map((width) => {
          const volume = typicalPot(width);
          return [
            `${width} inches`,
            show(volume * LITERS_PER_CUBIC_FOOT),
            show(volume * GALLONS_PER_CUBIC_FOOT),
            show(volume * DRY_QUARTS_PER_CUBIC_FOOT)
          ];
        })
      },
      note: "This is for a round pot that's as deep as it is wide, with a base three-quarters as wide as the top, filled to an inch below the rim. Pots vary a lot, so measure yours for a closer answer."
    },
    {
      id: "nursery-pot-sizes",
      eyebrow: "Nursery Pots",
      title: "What a 1, 3, or 5 gallon nursery pot really holds",
      paragraphs: [
        "The number on a nursery pot is a size class. The industry standard allows a range for each one, so a #1 pot, often called a 1 gallon, can hold as little as two-thirds of a gallon."
      ],
      table: {
        headers: ["Pot", "Liters", "Gallons", "Quarts to fill it"],
        rows: nurseryPots.map(({ name, min, max }) => [
          name,
          potRange(min, max, LITERS_PER_CUBIC_FOOT),
          potRange(min, max, GALLONS_PER_CUBIC_FOOT, 1),
          potRange(min, max, DRY_QUARTS_PER_CUBIC_FOOT)
        ])
      },
      note: "Measure a nursery pot before you reuse it for vegetables. A pepper needs 5 gallons, and a #5 pot can be as small as 3.4. A T after the number, as in #5T, means the pot holds the full amount."
    },
    {
      id: "pot-size-by-vegetable",
      eyebrow: "Choosing",
      title: "What size pot each vegetable needs",
      table: {
        headers: ["Plant", "Smallest pot", "In liters"],
        rows: [
          ...vegetablePotSizes.map((entry) => ({ name: entry.name, size: entry.gallons })),
          { name: "Basil, cilantro, thyme, and mint", size: 2 },
          { name: "Rosemary, sage, parsley, and dill", size: 5 }
        ].map(({ name, size }) => [
          name,
          gallons(size),
          `${show((size / GALLONS_PER_CUBIC_FOOT) * LITERS_PER_CUBIC_FOOT)} liters`
        ])
      },
      note: "These are the University of Maryland's minimums. Bigger is better for tomatoes, which grow larger and fruit more in a bigger pot. Compact varieties can manage with less."
    },
    {
      id: "bag-sizes",
      eyebrow: "Shopping",
      title: "Quarts, liters, and cubic feet on the bag",
      paragraphs: [
        "Potting mix is sold in dry quarts, which are about 16% bigger than the liquid quarts used for milk. There are 25.7 dry quarts in a cubic foot."
      ],
      table: {
        headers: ["Bag", "Cubic feet", "Liters"],
        rows: pottingMixBags.map((quarts) => [
          `${quarts} quarts`,
          show(quarts / DRY_QUARTS_PER_CUBIC_FOOT, 2),
          show((quarts / DRY_QUARTS_PER_CUBIC_FOOT) * LITERS_PER_CUBIC_FOOT, 0)
        ])
      }
    },
    {
      id: "how-to-fill-a-pot",
      eyebrow: "How To",
      title: "How to fill a pot",
      effort: { difficulty: "Easy", time: "15 minutes", cost: "$" },
      steps: [
        { title: "Check for drainage holes.", body: "Every pot needs them, or the roots can drown." },
        {
          title: "Skip the gravel.",
          body: "Rocks or broken pots piled in the bottom don't help drainage. They can keep the mix above them soggy."
        },
        { title: "Use potting mix.", body: "Garden soil is too dense for a pot, and it can bring in weeds and disease." },
        { title: "Wet the mix first.", body: "Work water in with your hands until it feels like a wrung-out sponge." },
        {
          title: "Leave a gap at the top.",
          body: "Stop about an inch below the rim, or a little more in a big pot, so water can pool and soak in. The mix settles after the first watering."
        }
      ],
      links: [{ href: "/systems/container-watering-system", label: "How to water potted plants" }]
    },
    {
      id: "size-for-repotting",
      eyebrow: "Repotting",
      title: "What size pot to move up to",
      paragraphs: [
        "Go up 1 to 2 inches in width at a time. To see how much mix you need, work out the new pot, then subtract the old one. The root ball already fills that space."
      ],
      links: [{ href: "/diagnose/roots-growing-out-of-pot#how-to-repot", label: "How to repot a root-bound plant" }]
    }
  ],
  "/calculators/mulch-calculator": [
    {
      id: "coverage",
      eyebrow: "Quick Answers",
      title: "How far a bag of mulch goes",
      table: {
        headers: ["Depth", "2 cubic foot bag", "Cubic yard"],
        rows: [2, 3, 4].map((depth) => [
          `${depth} inches`,
          `${show(coverage(2, depth))} square feet`,
          `${show(coverage(CUBIC_FEET_PER_YARD, depth))} square feet`
        ])
      },
      note: "A cubic yard is the same as 13.5 of the 2 cubic foot bags."
    },
    {
      id: "how-to-mulch",
      eyebrow: "How To",
      title: "How to mulch a garden bed",
      effort: { difficulty: "Easy", time: "About an hour for a small bed", cost: "$$" },
      steps: [
        { title: "Weed first.", body: "Mulch stops new weeds from sprouting. It won't kill the ones already growing." },
        { title: "Spread it 2 to 4 inches deep.", body: "Any thinner and weeds get through. Any thicker and less air reaches the soil." },
        { title: "Leave a gap around stems.", body: "Mulch piled against a plant invites disease and pests. Keep it 6 inches away from tree trunks." },
        { title: "Top it up as it breaks down.", body: "Check the depth first. You may only need a thin layer." }
      ]
    },
    {
      id: "which-mulch",
      eyebrow: "Choosing",
      title: "Which mulch to use",
      table: {
        headers: ["Mulch", "Best for", "Watch out for"],
        rows: [
          ["Wood chips or bark", "Trees, shrubs, and perennials", "Breaks down slowly, so it lasts"],
          ["Straw", "Vegetable beds", "Buy weed-free straw"],
          ["Compost", "Beds that need feeding", "Breaks down fast"],
          ["Grass clippings", "Thin layers between rows", "Thick layers mat and block air"],
          ["Stone or gravel", "Paths and unplanted areas", "Can heat the soil, and doesn't improve it"]
        ]
      },
      links: [{ href: "/calculators/compost-calculator", label: "Work out how much compost to buy" }]
    },
    {
      id: "why-mulch",
      eyebrow: "Is It Worth It?",
      title: "What mulch does for a garden",
      bullets: [
        "It slows drying, so you water less often and the soil stays more even.",
        "It blocks light from weed seeds, which means far fewer weeds.",
        "It keeps roots cooler in summer and protects them from sudden freezes.",
        "Wood, straw, and compost improve the soil as they rot."
      ],
      note: "One downside is slugs, which like damp mulch. If they're a problem, keep the layer thin around seedlings.",
      links: [{ href: "/diagnose/holes-in-leaves#slugs", label: "How to stop slugs" }]
    }
  ],
  "/calculators/compost-calculator": [
    {
      id: "how-much-compost",
      eyebrow: "Quick Answers",
      title: "How much compost to use",
      table: {
        headers: ["Where", "How deep", "What to do with it"],
        rows: [
          ["New vegetable bed", "3 to 4 inches", "Mix it into the top 8 to 12 inches of soil"],
          ["Existing vegetable bed", "1/4 inch to 1 inch a year", "Mix it into the top of the bed"],
          ["New shrubs and flowers", "3 to 4 inches", "Mix it into the top 6 to 8 inches"],
          ["New lawn", "1 to 2 inches", "Rake or till it in before you sow"],
          ["Existing lawn", "1/4 to 1/2 inch", "Mow short, aerate, then spread it over the grass"]
        ]
      },
      note: "These amounts come from Oregon State University."
    },
    {
      id: "coverage",
      eyebrow: "Reference",
      title: "Bags of compost by area",
      table: {
        headers: ["Area", "1 inch deep", "3 inches deep"],
        rows: [32, 50, 100, 200, 500].map((area) => [
          `${area} square feet`,
          ...[1, 3].map((depth) => {
            const volume = layerVolume(area, depth);
            return `${bagsNeeded(volume, 1)} bags, or ${show(volume / CUBIC_FEET_PER_YARD, 1)} cubic yards`;
          })
        ])
      },
      note: "These are 1 cubic foot bags. A 4 x 8 foot bed is 32 square feet."
    },
    {
      id: "compost-in-raised-beds",
      eyebrow: "Raised Beds and Planters",
      title: "How much compost goes in a raised bed",
      paragraphs: [
        "Aim for a quarter to a half of the mix. Oregon State suggests up to 25% when you're mixing it with soil you've dug up. The University of Minnesota suggests one-third to one-half with bought topsoil."
      ],
      links: [{ href: "/calculators/raised-bed-soil-calculator#soil-mixes", label: "Compare raised bed soil mixes" }]
    },
    {
      id: "too-much-compost",
      eyebrow: "Avoid",
      title: "Can you use too much compost?",
      bullets: [
        "Yes. Heavy layers every year build up salts and phosphorus, and salt can burn the roots of seedlings.",
        "Beds filled with nothing but compost dry out quickly, and can repel water once they're dry.",
        "Composted manure is higher in phosphorus than compost made from plants. Use it only if a soil test says you need it.",
        "Compost is a weak fertilizer. Vegetables, fruit, and lawns often still need feeding."
      ]
    },
    {
      id: "good-compost",
      eyebrow: "Shopping",
      title: "How to spot good compost",
      bullets: [
        "It looks like dark, crumbly topsoil.",
        "It smells earthy. A smell of ammonia or sulfur means it isn't finished.",
        "It has no trash, rocks, or big chunks in it.",
        "Ask what it's made from. Mushroom and manure composts can be salty, which hurts seedlings and blueberries."
      ],
      note: "Bags make sense for small jobs. For big ones, ask about bulk. Delivery is often a flat fee, whatever the amount."
    }
  ],
  "/calculators/drip-irrigation-planner": [
    {
      id: "plan-the-system",
      eyebrow: "Before You Buy",
      title: "How to plan a garden irrigation system",
      effort: { difficulty: "Moderate", time: "An hour to plan", cost: "$$" },
      steps: [
        { title: "Sketch the garden.", body: "Mark each bed, its size, and the distance to the spigot." },
        { title: "Group plants by how much they drink.", body: "Vegetables need water far more often than shrubs. Give each group its own valve, so one schedule doesn't have to suit everything." },
        { title: "Check your soil.", body: "It decides how far apart the emitters go. See the table below." },
        { title: "Pick a type of drip for each bed.", body: "Soaker hoses and emitters suit small beds. Tubing and tape suit long rows." },
        { title: "Enter your beds in the calculator above.", body: "Use one line per row of plants. In a wide bed, space lines 18 to 24 inches apart, or 9 to 12 inches in sandy soil." }
      ],
      links: [
        { href: "/tools/drip-irrigation-kits#which-type", label: "Compare the types of drip" },
        { href: "/tools/drip-irrigation-kits#how-to-install-drip", label: "How to install a drip kit" }
      ]
    },
    {
      id: "emitter-spacing",
      eyebrow: "Reference",
      title: "How far apart to space emitters",
      table: {
        headers: ["Plants", "Sandy soil", "Clay soil"],
        rows: [
          ["Vegetables and annual fruit", "6 to 10 inches", "8 to 12 inches"],
          ["Perennial fruit", "12 inches", "24 inches"],
          ["Trees and shrubs", "12 inches", "24 inches"]
        ]
      },
      note: "Pick the closest spacing in the calculator. Tighter spacing means more emitters, so the same amount of water takes less time."
    },
    {
      id: "run-time",
      eyebrow: "Settings",
      title: "How long to run drip irrigation",
      paragraphs: [
        "Most vegetables need 1 to 1.5 inches of water a week, counting rain. An inch of water over one square foot is 0.623 gallons.",
        "To get the run time, work out the gallons your bed needs, then divide by how many gallons an hour your emitters give. The calculator above does this for you."
      ],
      table: {
        headers: ["Step", "Example: a 4 x 8 foot bed"],
        rows: [
          ["Water for the week", `32 square feet x 1 inch x 0.623 = ${show(exampleDrip.gallonsPerWeek)} gallons`],
          ["Flow", `${exampleDrip.emitters} emitters x 0.5 gallons an hour = ${show(exampleDrip.gallonsPerHour)} gallons an hour`],
          ["Run time for the week", `${show(exampleDrip.gallonsPerWeek)} / ${show(exampleDrip.gallonsPerHour)} = ${show(exampleDrip.minutesPerWeek / 60)} hours, or about ${show(exampleDrip.minutesPerWeek)} minutes`],
          ["Three days a week", `About ${show(exampleDrip.minutesPerSession)} minutes each time`]
        ]
      },
      note: "Split the week's water into several runs so it soaks in and doesn't drain past the roots. Then check the soil a few inches down. It should be moist, not soaked."
    },
    {
      id: "tubing-limits",
      eyebrow: "Reference",
      title: "How long a drip line can be",
      table: {
        headers: ["Tubing", "Longest run", "Most water it can carry"],
        rows: [
          ["1/4 inch", "30 feet", "30 gallons an hour"],
          ["1/2 inch", "200 feet", "200 gallons an hour"],
          ["3/4 inch", "480 feet", "480 gallons an hour"]
        ]
      },
      note: "These are Drip Depot's limits. Past them, the emitters at the far end get less water than the ones near the spigot. If you go over, use wider tubing or split the garden into zones."
    },
    {
      id: "parts-list",
      eyebrow: "Shopping List",
      title: "Parts people forget",
      bullets: [
        "Pressure regulator. Use 25 psi for soaker hoses and emitters, or 10 to 12 psi for drip tape.",
        "Filter. It's a must with well water, and a good idea with city water.",
        "Backflow preventer, to keep garden water out of your drinking water.",
        "Valves, if beds need different amounts of water.",
        "End caps, barbs, and tees to join the lines.",
        "A timer, if you want it to run without you."
      ],
      links: [{ href: "/systems/raised-bed-watering#hose-timers", label: "What to look for in a hose timer" }]
    }
  ],
  "/calculators/seed-starting-calculator": [
    {
      id: "find-your-frost-date",
      eyebrow: "Start Here",
      title: "How to find your last frost date",
      paragraphs: [
        "In the US, look up your town on NOAA's last freeze map, which is linked in the sources below. Your state's extension office will have local dates too.",
        "The map shows the day when the chance of another freeze drops below 50%. That means it still freezes after that date in about half of all years. For tomatoes, peppers, and basil, check the forecast before you plant, or wait another week or two."
      ]
    },
    {
      id: "how-the-dates-work",
      eyebrow: "The Method",
      title: "How to work out when to start seeds",
      steps: [
        {
          title: "Find when the plant can go outside.",
          body: "Tomatoes go out 1 to 2 weeks after the last frost. Lettuce goes out 3 to 4 weeks before it."
        },
        { title: "Find how long the seedling needs indoors.", body: "Tomatoes need 5 to 6 weeks. Peppers need 8 to 10." },
        {
          title: "Count back from the day it goes outside.",
          body: "A tomato planted out 2 weeks after the last frost, at 6 weeks old, is sown 4 weeks before the frost date."
        }
      ],
      note: "A common mistake is counting back from the frost date itself. For tomatoes, that starts them a week or two early. For lettuce, it's three or four weeks late."
    },
    {
      id: "indoors-or-outside",
      eyebrow: "Choosing",
      title: "Which seeds to start indoors",
      table: {
        headers: ["Start indoors", "Either way works", "Sow straight outside"],
        rows: [
          ["Tomatoes, peppers, eggplant", "Cucumbers, zucchini, squash", "Beans, peas"],
          ["Broccoli, cabbage, cauliflower", "Lettuce, spinach", "Carrots, radishes"],
          ["Onions, leeks, basil", "Swiss chard", "Beets, parsnips"]
        ]
      },
      links: [
        { href: "/diagnose/leggy-stretched-growth#fix-leggy-seedlings", label: "How to stop seedlings getting leggy" },
        { href: "/diagnose/leggy-stretched-growth#choosing-a-grow-light", label: "How to choose a grow light" }
      ]
    },
    {
      id: "harden-off",
      eyebrow: "How To",
      title: "How to harden off seedlings",
      effort: { difficulty: "Easy", time: "A few minutes a day for 2 weeks", cost: "$" },
      steps: [
        { title: "Start two weeks before planting.", body: "Seedlings raised indoors can scorch, wilt, or die if they go straight into sun and wind." },
        { title: "Put them outside for a few hours.", body: "Pick a warm afternoon and a shady spot out of the wind. Bring them in before it cools down." },
        { title: "Add a little each day.", body: "Leave them out longer, with a bit more direct sun." },
        { title: "Leave them out overnight.", body: "By the end of two weeks they can stay out, unless it's going to freeze." },
        { title: "Plant on a cloudy day.", body: "Late afternoon works too. It's easier on them than full sun." }
      ]
    }
  ]
};
