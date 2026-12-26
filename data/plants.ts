import type { Plant } from "@/lib/types";

/** Sections of the /plants page. Each claim should be supported by an article in that plant's `sources`. */
export const plants: Plant[] = [
  {
    slug: "tomatoes",
    name: "Tomatoes",
    season: "Warm season",
    summary:
      "Most tomato trouble comes from uneven watering, summer heat, or leaf diseases that start at the bottom of the plant.",
    problems: [
      { sign: "Dark, sunken patch on the bottom of the fruit", cause: "Blossom end rot, from uneven watering", href: "/diagnose/blossom-end-rot", action: "Stop blossom end rot" },
      { sign: "Lower leaves roll upward and feel leathery", cause: "Leaf roll, from hot, dry weather. It does no harm", href: "/diagnose/curling-leaves#tomato-leaf-roll", action: "Why leaves roll" },
      { sign: "Gray or brown spots on the lower leaves", cause: "Septoria leaf spot or early blight", href: "/diagnose/black-spot-on-leaves#spots-on-tomatoes", action: "Identify the spots" },
      { sign: "Flowers drop without making fruit", cause: "Temperatures below 55°F or above 95°F", href: "/diagnose/plants-not-producing-fruit", action: "Get more fruit" },
      { sign: "Leaves stripped off the stems", cause: "Hornworms, from mid to late summer", href: "/diagnose/holes-in-leaves#caterpillars", action: "Deal with caterpillars" },
      { sign: "Lower leaves turn yellow, then the plant wilts", cause: "Fusarium wilt, a soil fungus", href: "/diagnose/wilting#wilt-diseases-and-borers", action: "Check for wilt disease" }
    ],
    sources: ["src-umd-tomato-problems", "src-umd-fruit-set"]
  },
  {
    slug: "peppers",
    name: "Peppers",
    season: "Warm season",
    summary:
      "Peppers are fussy about temperature. Cold soil stalls them in spring, and hot nights make them drop flowers in summer.",
    problems: [
      { sign: "Flowers and tiny peppers fall off", cause: "Nights below 60°F or above 75°F", href: "/diagnose/plants-not-producing-fruit#blossom-drop", action: "Check the temperature limits" },
      { sign: "Dark, leathery patch at the tip of the pepper", cause: "Blossom end rot. Long peppers get it most", href: "/diagnose/blossom-end-rot", action: "Stop blossom end rot" },
      { sign: "New leaves curled, puckered, or sticky", cause: "Aphids", href: "/diagnose/curling-leaves#aphids", action: "Confirm and treat aphids" },
      { sign: "Plant just sits there in spring", cause: "Soil colder than 65°F", href: "/calculators/seed-starting-calculator", action: "Time your planting" }
    ],
    sources: ["src-umd-peppers", "src-umd-fruit-set", "src-umd-blossom-end-rot", "src-umd-leaf-curling"]
  },
  {
    slug: "cucumbers",
    name: "Cucumbers",
    season: "Warm season",
    summary:
      "Mildew and cucumber beetles cause most of the trouble. Resistant varieties and plenty of space prevent a lot of it.",
    problems: [
      { sign: "White, dusty patches on the leaves", cause: "Powdery mildew", href: "/diagnose/white-powder-on-leaves", action: "Get rid of powdery mildew" },
      { sign: "Yellow, angular spots on top, gray fuzz underneath", cause: "Downy mildew. Remove sick leaves and keep the rest dry", href: "/diagnose/white-powder-on-leaves", action: "Tell the two mildews apart" },
      { sign: "Leaves wilt one at a time, then whole stems", cause: "Bacterial wilt, spread by cucumber beetles", href: "/diagnose/wilting#wilt-diseases-and-borers", action: "Check for bacterial wilt" },
      { sign: "Crooked or stubby fruit, or none at all", cause: "Poor pollination", href: "/diagnose/plants-not-producing-fruit#squash-and-cucumbers", action: "Help with pollination" }
    ],
    sources: ["src-umd-cucumber-problems", "src-umd-pollination"]
  },
  {
    slug: "zucchini",
    name: "Zucchini and summer squash",
    season: "Warm season",
    summary:
      "Expect powdery mildew by midsummer. If a healthy plant suddenly wilts, look for a borer in the stem.",
    problems: [
      { sign: "White, dusty patches on older leaves", cause: "Powdery mildew", href: "/diagnose/white-powder-on-leaves", action: "Get rid of powdery mildew" },
      { sign: "Smooth silver blotches, with no powder", cause: "Normal color for some varieties. Nothing to fix", href: "/diagnose/white-powder-on-leaves", action: "Make sure it isn't mildew" },
      { sign: "Whole plant wilts, with sawdust-like droppings at the base", cause: "Squash vine borer", href: "/diagnose/wilting#wilt-diseases-and-borers", action: "Check the stem" },
      { sign: "First flowers fall off", cause: "They're male. Female flowers come a week or two later", href: "/diagnose/plants-not-producing-fruit#squash-and-cucumbers", action: "Tell male from female" }
    ],
    sources: ["src-umd-squash-problems", "src-umd-squash-growing", "src-umn-squash-growing"]
  },
  {
    slug: "roses",
    name: "Roses",
    season: "Perennial",
    summary:
      "Sun, space, and dry leaves prevent most rose diseases. Start with a resistant variety if you're planting a new one.",
    problems: [
      { sign: "Black spots with feathery edges, and yellow leaves that drop", cause: "Black spot, a fungus", href: "/diagnose/black-spot-on-leaves", action: "Treat black spot" },
      { sign: "White or gray powder on leaves and buds", cause: "Powdery mildew", href: "/diagnose/white-powder-on-leaves", action: "Get rid of powdery mildew" },
      { sign: "Small orange bumps under the leaves", cause: "Rust. Water at the base, and clear away fallen leaves", href: "/diagnose/black-spot-on-leaves", action: "Compare rose diseases" },
      { sign: "Clusters of small insects on new shoots", cause: "Aphids", href: "/diagnose/curling-leaves#treat-aphids", action: "Get rid of aphids" }
    ],
    sources: ["src-uc-roses", "src-uc-black-spot", "src-clemson-rose-diseases", "src-uc-aphids"]
  },
  {
    slug: "hydrangeas",
    name: "Hydrangeas",
    season: "Perennial",
    summary:
      "Bigleaf hydrangeas have large leaves that lose water fast. They do best with morning sun, afternoon shade, and a deep soak at least once a week.",
    problems: [
      { sign: "Wilts in the afternoon", cause: "Too much sun, or soil that's too dry", href: "/diagnose/wilting", action: "Check why it's wilting" },
      { sign: "Brown, crispy leaf edges", cause: "Leaf scorch, from uneven watering or a hot spot", href: "/diagnose/brown-leaf-tips-and-edges#leaf-scorch", action: "Stop leaf scorch" },
      { sign: "New leaves yellow with green veins", cause: "Low iron, usually because the soil pH is too high", href: "/diagnose/yellow-leaves#iron-deficiency", action: "Fix yellow leaves" },
      { sign: "Flowers are pink and you want blue", cause: "Soil pH of 6.0 or higher. Blue needs 5.0 to 5.5", href: "/tools/soil-test-kits", action: "Test your soil" },
      { sign: "Healthy plant, but no flowers", cause: "Pruned too late. After August 1, you cut off next year's buds", href: "/tools#bypass-pruners", action: "What to look for in pruners" }
    ],
    sources: ["src-clemson-hydrangea", "src-umd-tree-nutrients"]
  },
  {
    slug: "pothos",
    name: "Pothos",
    season: "Houseplant",
    summary: "Easy to grow, and easy to overwater. Let the soil dry out before you water again.",
    problems: [
      { sign: "Yellow leaves", cause: "Too much water, or not enough fertilizer in spring and summer", href: "/diagnose/yellow-leaves", action: "Work out which it is" },
      { sign: "Brown, dry leaf tips", cause: "Dry air, or sun that's too strong", href: "/diagnose/brown-leaf-tips-and-edges", action: "Fix brown tips" },
      { sign: "Patterned leaves turn plain green", cause: "Not enough light", href: "/diagnose/leggy-stretched-growth#fix-leggy-houseplants", action: "Give it more light" },
      { sign: "Roots coming out of the bottom", cause: "It has outgrown its pot", href: "/diagnose/roots-growing-out-of-pot", action: "Repot it" }
    ],
    sources: ["src-clemson-pothos", "src-iowa-easy-houseplants"]
  },
  {
    slug: "snake-plant",
    name: "Snake plant",
    season: "Houseplant",
    summary:
      "Iowa State Extension says the only way to kill a snake plant is to overwater it. Every two to four weeks is enough while it's growing.",
    problems: [
      { sign: "Soft, soggy leaves", cause: "Root rot, from watering too often", href: "/diagnose/soil-staying-wet#overwatering", action: "Save an overwatered plant" },
      { sign: "Pale or brown burnt patches", cause: "Hot, direct sun", href: "/diagnose/leggy-stretched-growth#fix-leggy-houseplants", action: "Find the right window" },
      { sign: "Very slow growth", cause: "Low light. It copes, but it needs even less water there", href: "/diagnose/leggy-stretched-growth#fix-leggy-houseplants", action: "Find a brighter spot" }
    ],
    sources: ["src-iowa-easy-houseplants", "src-clemson-beginner-houseplants"]
  },
  {
    slug: "peace-lily",
    name: "Peace lily",
    season: "Houseplant",
    summary:
      "It flops when it's thirsty and recovers after a drink. If it flops while the soil is wet, the roots are the problem.",
    problems: [
      { sign: "Whole plant droops, and the soil is dry", cause: "Thirst. It should perk up after you water", href: "/diagnose/wilting#underwatering", action: "Water it properly" },
      { sign: "Whole plant droops, and the soil is wet", cause: "Root rot, from too much water", href: "/diagnose/soil-staying-wet#overwatering", action: "Save an overwatered plant" },
      { sign: "Brown leaf tips or edges", cause: "Too much fertilizer, or soil that got too dry", href: "/diagnose/brown-leaf-tips-and-edges#salt-buildup", action: "Flush the pot" },
      { sign: "No flowers", cause: "Too little light, or the plant is under a year old", href: "/diagnose/leggy-stretched-growth#fix-leggy-houseplants", action: "Give it more light" },
      { sign: "Tiny flies around the pot", cause: "Fungus gnats, breeding in damp soil", href: "/diagnose/small-flies-around-soil", action: "Get rid of fungus gnats" }
    ],
    sources: ["src-clemson-peace-lily", "src-iowa-easy-houseplants"]
  },
  {
    slug: "fiddle-leaf-fig",
    name: "Fiddle-leaf fig",
    season: "Houseplant",
    summary:
      "Rather easy in the right spot, and difficult in the wrong one. It wants very bright, indirect light, no drafts, and a pot that drains well.",
    problems: [
      { sign: "Drops leaves suddenly", cause: "A move, a draft, or a change in watering", href: "/diagnose/sudden-leaf-drop", action: "Find the trigger" },
      { sign: "Brown leaf edges", cause: "Hot, dry air or a watering problem", href: "/diagnose/brown-leaf-tips-and-edges", action: "Fix brown edges" },
      { sign: "Yellow leaves, and soil that stays wet", cause: "Too much water", href: "/diagnose/soil-staying-wet#overwatering", action: "Save an overwatered plant" }
    ],
    sources: ["src-illinois-favorite-houseplants", "src-clemson-houseplant-disorders"]
  },
  {
    slug: "succulents-and-cacti",
    name: "Succulents and cacti",
    season: "Houseplant",
    summary:
      "Give them lots of light and very little water. Let the soil dry out completely between waterings, in a pot with a drainage hole.",
    problems: [
      { sign: "Soft, rotting stem or leaves", cause: "Soil that stays wet", href: "/diagnose/soil-staying-wet#overwatering", action: "Deal with wet soil" },
      { sign: "Leaves shrivel", cause: "Too dry for too long. Water thoroughly, then let it drain", href: "/diagnose/wilting#underwatering", action: "Water a dry pot" },
      { sign: "Tall, stretched growth", cause: "Not enough light", href: "/diagnose/leggy-stretched-growth#fix-leggy-houseplants", action: "Give it more light" },
      { sign: "Rough, corky bumps", cause: "Too much water in low light, often in winter", href: "/systems/container-watering-system#houseplants", action: "Water it less often" }
    ],
    sources: ["src-umn-succulents", "src-clemson-houseplant-disorders"]
  }
];
