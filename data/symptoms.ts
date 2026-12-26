import type { Symptom } from "@/lib/types";

export const symptoms: Symptom[] = [
  {
    slug: "yellow-leaves",
    name: "Yellow leaves",
    metaTitle: "Why Are My Plant Leaves Turning Yellow?",
    questionTitle: "Why are my plant leaves turning yellow?",
    description:
      "Yellow leaves are a symptom, not a diagnosis. Start by checking moisture, leaf pattern, and which leaves changed first.",
    quickAnswer:
      "Yellow leaves can result from watering problems, nutrient deficiencies, disease, pests, or normal aging.",
    aliases: ["Leaves turning yellow", "Yellowing leaves", "Plant turning yellow"],
    bodyArea: "Leaf",
    urgency: "Medium",
    commonCauses: ["overwatering", "nitrogen-deficiency", "poor-drainage", "iron-deficiency", "powdery-mildew"],
    relatedSymptoms: ["wilting", "curling-leaves", "soil-staying-wet"],
    recommendedTools: ["soil-moisture-meters", "raised-bed-tools", "soil-test-kits"],
    fieldCheck:
      "Push a finger about two inches into the soil. If the soil remains wet several days after watering, poor drainage or excess watering may be involved.",
    firstSteps: [
      "Check the soil before adding fertilizer.",
      "Notice whether old leaves or new leaves changed first.",
      "Look for spots, powder, or distorted growth before treating for pests."
    ],
    patterns: [
      {
        observation: "Lower leaves yellow",
        likelyCause: "Natural aging or nitrogen deficiency",
        checkFirst: "Compare older leaves to new growth"
      },
      {
        observation: "Yellow leaves with wet soil",
        likelyCause: "Overwatering or poor drainage",
        checkFirst: "Check soil moisture and drainage"
      },
      {
        observation: "Yellowing between veins",
        likelyCause: "Iron or other nutrient issue",
        checkFirst: "Look at leaf pattern and newest growth"
      },
      {
        observation: "Yellow leaves with white coating",
        likelyCause: "Powdery mildew",
        checkFirst: "Inspect leaf surfaces for powder"
      }
    ],
    sources: ["src-umd-yellowing-vegetables", "src-umd-yellowing-indoor", "src-uc-nutrients"],
    images: [
      {
        src: "/images/diagnose/yellow-leaves-1.jpg",
        alt: "Uniformly yellowish older citrus leaves next to greener new foliage, a sign of nitrogen deficiency",
        credit: "Photo: David Rosen, UC IPM",
        creditUrl: "https://ipm.ucanr.edu/home-and-landscape/common-nutrient-deficiency-symptoms/"
      },
      {
        src: "/images/diagnose/yellow-leaves-2.jpg",
        alt: "Maple leaves with yellow tissue between still-green veins, a sign of iron or manganese deficiency",
        credit: "Photo: HortScience, Inc., Pleasanton, CA",
        creditUrl: "https://ipm.ucanr.edu/home-and-landscape/common-nutrient-deficiency-symptoms/"
      }
    ]
  },
  {
    slug: "wilting",
    name: "Wilting",
    metaTitle: "Why Is My Plant Wilting? Wet vs. Dry Soil Causes",
    questionTitle: "Why are my plants wilting?",
    description:
      "Wilting can come from soil that is too dry, too wet, too hot, or from damaged roots. Soil condition matters more than the leaf posture alone.",
    quickAnswer:
      "Start by checking the root zone before assuming your plant needs more water.",
    aliases: ["Drooping plants", "Wilted plants"],
    bodyArea: "Whole plant",
    urgency: "High in hot weather",
    commonCauses: ["underwatering", "overwatering", "poor-drainage"],
    relatedSymptoms: ["yellow-leaves", "curling-leaves"],
    recommendedTools: ["soil-moisture-meters"],
    fieldCheck:
      "Check the soil in the morning and again late in the day. Temporary afternoon wilt behaves differently from ongoing root-zone stress.",
    firstSteps: [
      "Check the soil before watering again.",
      "Watch whether the plant rebounds overnight.",
      "Inspect roots or drainage if wilting happens in wet soil."
    ],
    patterns: [
      {
        observation: "Wilt with dry soil",
        likelyCause: "Underwatering or heat stress",
        checkFirst: "Check root-zone moisture depth"
      },
      {
        observation: "Wilt with wet soil",
        likelyCause: "Overwatering or drainage trouble",
        checkFirst: "Confirm how long the soil stays wet"
      }
    ],
    sources: ["src-umd-wilting", "src-umd-overwatered"],
    images: [
      {
        src: "/images/diagnose/wilting.jpg",
        alt: "Soybean leaves wilting and developing brown, necrotic patches",
        credit: "Photo: Adriana Murillo-Williams, Penn State",
        creditUrl: "https://extension.psu.edu/your-plants-look-sick-now-what"
      }
    ]
  },
  {
    slug: "holes-in-leaves",
    name: "Holes in leaves",
    metaTitle: "What's Eating Holes in My Plant Leaves?",
    questionTitle: "What is causing holes in my plant leaves?",
    description:
      "Leaf holes usually point to physical feeding damage or abrasion, not a nutrient problem.",
    quickAnswer:
      "Look for the pattern of damage before reaching for a spray. Clean holes, ragged edges, and nighttime damage suggest different causes.",
    aliases: ["Chewed leaves"],
    bodyArea: "Leaf",
    urgency: "Low to medium",
    commonCauses: [],
    relatedSymptoms: ["curling-leaves"],
    recommendedTools: ["garden-netting", "neem-oil"],
    fieldCheck:
      "Inspect leaves early in the morning and again at dusk. Some pests hide during the day.",
    firstSteps: [
      "Look under leaves before treating anything.",
      "Note whether damage is on tender new growth or older leaves.",
      "Protect the plant only after you know what is causing the damage."
    ],
    patterns: [
      {
        observation: "Ragged holes in the middle of the leaf, damage appearing overnight",
        likelyCause: "Slugs or snails",
        checkFirst: "Look for silvery slime trails, and check under mulch, pots, and boards"
      },
      {
        observation: "Many tiny round holes, especially on young plants",
        likelyCause: "Flea beetles",
        checkFirst: "Look for tiny dark beetles that jump when disturbed"
      },
      {
        observation: "Large irregular holes, or leaves stripped quickly",
        likelyCause: "Caterpillars or beetles",
        checkFirst: "Check leaf undersides and look for droppings"
      },
      {
        observation: "Discolored spots that turn into holes",
        likelyCause: "A leaf spot disease rather than a pest",
        checkFirst: "Look for spots on leaves that don't have holes yet"
      }
    ],
    sources: ["src-clemson-chewing-damage", "src-umd-slugs", "src-umd-flea-beetles"],
    images: [
      {
        src: "/images/diagnose/holes-in-leaves.jpg",
        alt: "Cherry leaf with irregular holes chewed by a forktailed bush katydid",
        credit: "Photo: Jack Kelly Clark, UC IPM",
        creditUrl: "https://ipm.ucanr.edu/agriculture/pear/katydids/"
      }
    ]
  },
  {
    slug: "soil-staying-wet",
    name: "Soil staying wet",
    metaTitle: "Soil Staying Wet Too Long? Causes and Fixes",
    questionTitle: "Why is my soil staying wet too long?",
    description:
      "Soil that stays wet for days is either getting too much water or draining too slowly. Test which one it is, then fix overwatered pots and soggy garden beds.",
    quickAnswer:
      "Soil stays wet when water goes in faster than it can drain or dry out. Stop watering first. Then check the pot's drainage hole, or run a simple drainage test in the garden.",
    aliases: ["Soggy soil", "Soil too wet", "Overwatered plant", "Poor drainage"],
    bodyArea: "Root zone",
    urgency: "Medium",
    commonCauses: ["poor-drainage", "overwatering"],
    relatedSymptoms: ["yellow-leaves", "wilting"],
    recommendedTools: ["soil-moisture-meters", "raised-bed-tools"],
    fieldCheck:
      "Check below the surface as well as on top. Push a finger or a wooden stick a few inches down. Soil can look dry on top and still be wet around the roots.",
    firstSteps: [
      "Stop watering until you know how fast the soil dries.",
      "For a pot, check the drainage hole and empty the saucer.",
      "For a garden bed, look for low spots, hard-packed soil, and downspouts that empty nearby."
    ],
    patterns: [
      {
        observation: "A pot stays wet for days after watering",
        likelyCause: "Overwatering or a blocked drainage hole",
        checkFirst: "Check the hole and the saucer"
      },
      {
        observation: "A garden bed stays wet for days after rain",
        likelyCause: "Poor drainage",
        checkFirst: "Dig a test hole and time how fast it drains"
      },
      {
        observation: "Soil is only wet after you water",
        likelyCause: "Watering too often",
        checkFirst: "Check the soil two inches down before each watering"
      },
      {
        observation: "Water pools on the surface",
        likelyCause: "Compacted soil, heavy clay, or a low spot",
        checkFirst: "Push a stiff wire into the soil when it's moist"
      }
    ],
    sources: [
      "src-umd-soil-drainage",
      "src-umd-soil-problems",
      "src-umd-overwatered",
      "src-umd-root-rots",
      "src-umd-indoor-watering",
      "src-clemson-indoor-watering",
      "src-clemson-repotting"
    ]
  },
  {
    slug: "white-powder-on-leaves",
    name: "White powder on leaves",
    metaTitle: "White Powder on Plant Leaves: Causes and Fixes",
    questionTitle: "Why is there white powder on my plant leaves?",
    description:
      "A white or dusty coating often points to powdery mildew, especially where air movement is poor.",
    quickAnswer:
      "Confirm that the coating sits on the leaf surface before treating it like a nutrient issue.",
    aliases: ["Powder on leaves", "White mildew"],
    bodyArea: "Leaf",
    urgency: "Medium",
    commonCauses: ["powdery-mildew"],
    relatedSymptoms: ["yellow-leaves"],
    recommendedTools: ["bypass-pruners", "neem-oil"],
    fieldCheck:
      "Compare shaded and crowded plants to more open ones. Mildew often shows up first where airflow is limited.",
    firstSteps: [
      "Remove heavily affected leaves first.",
      "Reduce crowding before buying treatments.",
      "Avoid wetting foliage late in the day."
    ],
    patterns: [
      {
        observation: "White coating with crowded foliage",
        likelyCause: "Powdery mildew",
        checkFirst: "Check airflow and plant spacing"
      }
    ],
    sources: ["src-uc-mildew-ornamentals", "src-uc-mildew-vegetables"],
    images: [
      {
        src: "/images/diagnose/white-powder-on-leaves.jpg",
        alt: "Phlox leaves covered in white powdery mildew patches",
        credit: "Photo: Bruce Watt, University of Maine, Bugwood.org (CC BY-NC)",
        creditUrl: "https://extension.psu.edu/diagnosing-poor-plant-health"
      }
    ]
  },
  {
    slug: "curling-leaves",
    name: "Curling leaves",
    metaTitle: "Why Are My Plant Leaves Curling?",
    questionTitle: "Why are my plant leaves curling?",
    description:
      "Curling leaves usually point to water stress, heat, or sap-feeding pests. The direction of the curl matters less than what you find when you check the plant closely.",
    quickAnswer:
      "Check the undersides of new growth for pests before assuming curling is a watering or heat problem.",
    aliases: ["Leaves rolling", "Cupped leaves", "Leaves curling up"],
    bodyArea: "Leaf",
    urgency: "Low to medium",
    commonCauses: ["aphids", "underwatering"],
    relatedSymptoms: ["yellow-leaves", "holes-in-leaves", "wilting"],
    recommendedTools: ["neem-oil", "soil-moisture-meters"],
    fieldCheck:
      "Inspect the undersides of curling leaves and the newest growth tips for clusters of small insects before treating for anything else.",
    firstSteps: [
      "Check soil moisture before treating for pests.",
      "Inspect the undersides of curled leaves and stems for aphids or other insects.",
      "Note whether curling is limited to new growth or spread across the whole plant."
    ],
    patterns: [
      {
        observation: "Curling with visible insects underneath",
        likelyCause: "Aphids or other sap-feeding pests",
        checkFirst: "Inspect undersides of new growth and stems"
      },
      {
        observation: "Curling with dry soil and hot weather",
        likelyCause: "Heat or water stress",
        checkFirst: "Check root-zone moisture depth"
      },
      {
        observation: "Curling with no pests and moist soil",
        likelyCause: "Environmental stress or a viral issue that needs monitoring",
        checkFirst: "Compare against nearby plants of the same type"
      }
    ],
    sources: ["src-umd-leaf-curling", "src-uc-aphids"]
  },
  {
    slug: "plants-not-producing-fruit",
    name: "Plants not producing fruit",
    metaTitle: "Flowers but No Fruit? Why Plants Don't Set Fruit",
    questionTitle: "Why isn't my plant producing fruit?",
    description:
      "Fruit set problems usually come down to bloom-time temperature, watering consistency, or excess nitrogen rather than a disease or pest.",
    quickAnswer:
      "Watch whether flowers open and drop without swelling into fruit before changing your fertilizer routine.",
    aliases: ["No fruit", "Flowers but no fruit", "Blossom drop"],
    bodyArea: "Whole plant",
    urgency: "Low",
    commonCauses: ["blossom-drop", "nitrogen-deficiency"],
    relatedSymptoms: ["yellow-leaves"],
    recommendedTools: ["soil-moisture-meters"],
    fieldCheck:
      "Watch a few flowers over several days. If they open, dry up, and drop without any fruit swelling behind them, that points to blossom drop rather than a nutrient problem.",
    firstSteps: [
      "Check bloom-period temperatures before changing fertilizer.",
      "Review recent fertilizing history for excess nitrogen.",
      "Confirm pollinator activity, or hand-pollinate, if flowers are dropping."
    ],
    patterns: [
      {
        observation: "Flowers open and drop without swelling",
        likelyCause: "Blossom drop from heat or inconsistent watering",
        checkFirst: "Check bloom-period temperatures and watering"
      },
      {
        observation: "Lush, dark green growth with few flowers",
        likelyCause: "Excess nitrogen favoring leaves over fruit",
        checkFirst: "Review recent fertilizing history"
      },
      {
        observation: "Pale, stunted plant with few flowers",
        likelyCause: "Nitrogen deficiency limiting overall vigor",
        checkFirst: "Compare against healthy plants of the same age"
      }
    ],
    sources: ["src-umd-fruit-set", "src-umd-nutrient-vegetables"]
  },
  {
    slug: "blossom-end-rot",
    name: "Blossom end rot",
    metaTitle: "Blossom End Rot: Why Fruit Rots on the Bottom",
    questionTitle: "Why does my fruit have a dark, sunken spot on the bottom?",
    description:
      "Blossom end rot is a dark, leathery, sunken spot at the blossom end of tomatoes and peppers. It happens when too little calcium reaches the growing fruit, often because of uneven watering rather than a lack of calcium in the soil. Low soil pH and heavy nitrogen feeding can add to it.",
    quickAnswer:
      "Check your recent watering pattern before assuming the soil is short on calcium.",
    aliases: ["Rot on bottom of tomato", "Dark spot on fruit", "Sunken spot on tomato"],
    bodyArea: "Fruit",
    urgency: "Low to medium",
    commonCauses: ["calcium-uptake-disruption"],
    relatedSymptoms: ["wilting"],
    recommendedTools: ["soil-moisture-meters", "drip-irrigation-kits"],
    fieldCheck:
      "Look at the fruit itself, not the soil. A dark, sunken, leathery patch specifically at the blossom end (opposite the stem) is the identifying sign.",
    firstSteps: [
      "Review whether watering has swung between very dry and very wet recently.",
      "Water more consistently before adding any calcium product.",
      "Remove affected fruit so the plant can direct energy elsewhere."
    ],
    patterns: [
      {
        observation: "Dark, sunken spot at the blossom end only",
        likelyCause: "Calcium uptake disruption from inconsistent watering",
        checkFirst: "Review recent watering pattern"
      },
      {
        observation: "Damage on multiple sides of the fruit or on the stem end",
        likelyCause: "Physical damage or a pest, not blossom end rot",
        checkFirst: "Inspect the fruit for entry holes or insects"
      }
    ],
    sources: ["src-umd-blossom-end-rot", "src-umn-tomato-disorders"]
  },
  {
    slug: "brown-leaf-tips-and-edges",
    name: "Brown leaf tips and edges",
    metaTitle: "Brown Leaf Tips and Edges: Causes and Fixes",
    questionTitle: "Why are the tips and edges of my plant's leaves turning brown?",
    description:
      "Browning that starts at the tips and margins usually points to leaf scorch from heat, wind, drought, or fertilizer salt buildup outdoors, or low humidity on indoor tropical houseplants, rather than disease.",
    quickAnswer:
      "Check recent watering, fertilizing, and indoor humidity before treating this as a disease.",
    aliases: ["Brown leaf edges", "Crispy leaf tips", "Leaf margin burn"],
    bodyArea: "Leaf",
    urgency: "Low",
    commonCauses: ["leaf-scorch", "low-humidity"],
    relatedSymptoms: ["wilting", "yellow-leaves"],
    recommendedTools: ["soil-moisture-meters", "raised-bed-tools", "humidifier"],
    fieldCheck:
      "Check whether the browning is confined to tips and margins, with otherwise normal leaf color and shape. Scorch does not typically cause spots or a powdery coating.",
    firstSteps: [
      "Review recent heat, wind, or missed watering.",
      "Review recent fertilizing history for a possible salt buildup.",
      "For indoor plants, check whether the room is especially dry, particularly during heating season."
    ],
    patterns: [
      {
        observation: "Browning limited to tips and margins outdoors",
        likelyCause: "Leaf scorch from heat, wind, or drought",
        checkFirst: "Check recent watering and weather"
      },
      {
        observation: "Browning after a recent heavy feeding",
        likelyCause: "Fertilizer salt burn",
        checkFirst: "Review recent fertilizing history"
      },
      {
        observation: "Crispy tips on an indoor tropical plant, worse in winter",
        likelyCause: "Low indoor humidity",
        checkFirst: "Check room humidity, especially near heating vents"
      }
    ],
    sources: ["src-clemson-houseplant-disorders", "src-umd-fertilizer-salt", "src-umd-wilting"]
  },
  {
    slug: "black-spot-on-leaves",
    name: "Black spot on leaves",
    metaTitle: "Black Spots on Rose Leaves: Causes and Fixes",
    questionTitle: "Why does my rose have black spots on its leaves?",
    description:
      "Circular black or purple spots with feathered edges, often ringed by yellowing, point to black spot, a fungal disease especially common on roses in humid conditions.",
    quickAnswer:
      "Confirm the fringed, dark spots and check whether affected leaves are dropping before treating for a pest.",
    aliases: ["Black spots on rose leaves", "Purple spots on leaves"],
    bodyArea: "Leaf",
    urgency: "Medium",
    commonCauses: ["black-spot"],
    relatedSymptoms: ["yellow-leaves", "white-powder-on-leaves"],
    recommendedTools: ["bypass-pruners", "copper-fungicide"],
    fieldCheck:
      "Look closely at the spot edges. Black spot has a feathered, irregular border, unlike the more uniform coating of powdery mildew.",
    firstSteps: [
      "Remove and dispose of affected leaves, including fallen ones, rather than composting them.",
      "Improve airflow and avoid wetting foliage when watering.",
      "If sanitation and airflow are not enough on their own, use a fungicide labeled for black spot on roses."
    ],
    patterns: [
      {
        observation: "Dark spots with feathered edges and yellowing around them",
        likelyCause: "Black spot fungal disease",
        checkFirst: "Inspect spot edges and check for early leaf drop"
      },
      {
        observation: "Uniform white or gray dusty coating instead of spots",
        likelyCause: "Powdery mildew rather than black spot",
        checkFirst: "Compare the coating to a defined dark spot"
      }
    ],
    sources: ["src-umd-black-spot", "src-uc-black-spot", "src-clemson-rose-diseases"]
  },
  {
    slug: "leggy-stretched-growth",
    name: "Leggy, stretched growth",
    metaTitle: "Leggy Seedlings and Stretched Plants: How to Fix",
    questionTitle: "Why is my plant tall, thin, and stretched out?",
    description:
      "Thin, pale, widely spaced stems reaching toward a light source usually mean the plant is not getting enough light, most often seedlings started indoors.",
    quickAnswer:
      "Check how much direct light the plant actually gets where it currently sits before changing anything else.",
    aliases: ["Leggy seedlings", "Stretched seedlings", "Etiolation"],
    bodyArea: "Whole plant",
    urgency: "Low",
    commonCauses: ["insufficient-light"],
    relatedSymptoms: ["yellow-leaves"],
    recommendedTools: ["grow-lights"],
    fieldCheck:
      "Compare stem spacing and color to a healthy plant of the same age. Wide gaps between leaves and pale, thin stems point to insufficient light rather than a nutrient issue.",
    firstSteps: [
      "Check how many hours of direct light the plant gets in its current spot.",
      "Move the plant closer to a light source or add a supplemental grow light.",
      "Avoid adding fertilizer as a first response, since more light is usually the actual fix."
    ],
    patterns: [
      {
        observation: "Pale, thin stems with wide gaps between leaves",
        likelyCause: "Insufficient light",
        checkFirst: "Check daily hours of direct light"
      },
      {
        observation: "Stretching toward one direction consistently",
        likelyCause: "A single, uneven light source",
        checkFirst: "Check for a nearby window or light fixture on one side"
      }
    ],
    sources: ["src-umn-lighting", "src-umd-low-light"]
  },
  {
    slug: "roots-growing-out-of-pot",
    name: "Roots growing out of the pot",
    metaTitle: "Roots Growing Out of the Pot: What to Do",
    questionTitle: "Why are roots growing out of my plant's pot?",
    description:
      "Roots coming out of the drainage holes usually mean a plant is root-bound. See how to confirm it, when to repot, and how to do it step by step.",
    quickAnswer:
      "Roots coming out of the drainage holes usually mean the plant has filled its pot. Slide it out to check. If the roots form a solid mass, move it to a pot 1 to 2 inches wider in spring or summer.",
    aliases: ["Root-bound plant", "Pot-bound plant", "Roots coming out of drainage holes", "Plant outgrew its pot"],
    bodyArea: "Root zone",
    urgency: "Low",
    commonCauses: ["root-bound"],
    relatedSymptoms: ["wilting", "yellow-leaves"],
    recommendedTools: ["soil-moisture-meters"],
    fieldCheck:
      "Gently slide the plant out of its pot. Roots packed into a solid mass, or circling the outside of the root ball, confirm it's root-bound.",
    firstSteps: [
      "Look at the drainage holes and the soil surface for roots.",
      "Water the plant and watch. If water runs straight through, the roots may have filled the pot.",
      "Think back to the last repotting. Fast growers can fill a pot in a year."
    ],
    patterns: [
      {
        observation: "Roots coming out of the drainage holes",
        likelyCause: "The plant has filled its pot",
        checkFirst: "Slide it out and look at the root ball"
      },
      {
        observation: "Water runs straight through the pot",
        likelyCause: "Roots are packed too tightly to soak it up",
        checkFirst: "Check whether the middle of the root ball is dry"
      },
      {
        observation: "The plant wilts soon after watering",
        likelyCause: "Root-bound, or the roots are damaged",
        checkFirst: "Look for a solid mass of roots, or soft brown ones"
      }
    ],
    sources: [
      "src-umd-pot-bound",
      "src-umd-repotting",
      "src-clemson-repotting",
      "src-umd-indoor-watering",
      "src-umd-root-rots"
    ]
  },
  {
    slug: "stippled-or-webbed-leaves",
    name: "Stippled or webbed leaves",
    metaTitle: "Stippled Leaves: Causes, Webbing and Fixes",
    questionTitle: "What causes stippled leaves or webbing on plants?",
    description:
      "Stippled leaves have fine pale dots where tiny pests have fed. Webbing points to spider mites. Learn to tell mites from thrips and lace bugs, then treat them.",
    quickAnswer:
      "Stippling is a scatter of tiny pale dots left by pests feeding on the leaf. If there's fine webbing too, it's spider mites. If there are dark specks instead, look for thrips or lace bugs.",
    aliases: ["Stippling on leaves", "Speckled leaves", "Tiny webs on plant", "Dusty-looking leaves"],
    bodyArea: "Leaf",
    urgency: "Medium",
    commonCauses: ["spider-mites"],
    relatedSymptoms: ["curling-leaves", "yellow-leaves"],
    recommendedTools: ["neem-oil"],
    fieldCheck:
      "Hold a plain white sheet of paper under a leaf and tap it firmly. Tiny specks that start moving are likely mites. They may already have left by the time you notice the damage, so find live ones before you treat.",
    firstSteps: [
      "Look at the undersides of the leaves, with a magnifying lens if you have one. That's where most of these pests feed.",
      "Move a houseplant away from the others while you check, so nothing on it can spread.",
      "Feel the soil. Plants that are short of water suffer the worst mite damage."
    ],
    patterns: [
      {
        observation: "Pale dots with fine webbing",
        likelyCause: "Spider mites",
        checkFirst: "Tap a leaf over white paper and look for moving specks"
      },
      {
        observation: "Silvery patches with small dark, tar-like specks",
        likelyCause: "Thrips",
        checkFirst: "Look for tiny, slender insects near the damage"
      },
      {
        observation: "Pale dots on azalea, rhododendron, or pieris",
        likelyCause: "Lace bugs",
        checkFirst: "Look under the leaves for lacy-winged insects and dark specks"
      },
      {
        observation: "Pale dots, and insects that jump or run sideways",
        likelyCause: "Leafhoppers",
        checkFirst: "Look for wedge-shaped insects and pale shed skins under the leaves"
      }
    ],
    sources: [
      "src-uc-spider-mites",
      "src-umn-spider-mites",
      "src-umd-mites",
      "src-clemson-houseplant-insects",
      "src-umd-thrips",
      "src-uc-lace-bugs",
      "src-umd-lace-bugs",
      "src-uc-leafhoppers"
    ]
  },
  {
    slug: "small-flies-around-soil",
    name: "Small flies around the soil",
    metaTitle: "Small Flies Around Houseplant Soil: Fungus Gnats",
    questionTitle: "Why are there small flies around my houseplant's soil?",
    description:
      "Small dark flies hovering near the soil surface are almost always fungus gnats, drawn to potting soil that has stayed damp for too long.",
    quickAnswer:
      "Let the top of the soil dry out more between waterings before treating for anything else.",
    aliases: ["Gnats in houseplants", "Fruit flies in soil", "Bugs flying around plant"],
    bodyArea: "Root zone",
    urgency: "Low",
    commonCauses: ["fungus-gnats"],
    relatedSymptoms: ["soil-staying-wet"],
    recommendedTools: ["sticky-traps", "soil-moisture-meters"],
    fieldCheck:
      "Check whether the top inch of soil has stayed damp for several days. Fungus gnats need consistently moist soil to breed.",
    firstSteps: [
      "Let the soil surface dry out more between waterings.",
      "Set out a sticky trap to confirm and reduce the adult population.",
      "Avoid watering on a fixed schedule; check the soil first instead."
    ],
    patterns: [
      {
        observation: "Small flies near the soil, worse after watering",
        likelyCause: "Fungus gnats breeding in consistently moist soil",
        checkFirst: "Check how damp the top inch of soil has stayed"
      }
    ],
    sources: ["src-umd-fungus-gnats", "src-uc-fungus-gnats"]
  },
  {
    slug: "sticky-residue-or-cottony-spots",
    name: "Sticky residue or cottony spots",
    metaTitle: "Sticky Leaves or White Cottony Spots on Plants",
    questionTitle: "Why are my plant's leaves sticky or covered in cottony spots?",
    description:
      "Sticky leaves and white cottony spots usually mean mealybugs, scale, or another sap-feeding insect. See how to tell them apart and get rid of them.",
    quickAnswer:
      "Sticky leaves usually mean an insect is feeding on the plant's sap. White, cottony clumps are most likely mealybugs. Small brown bumps that don't move are most likely scale.",
    aliases: ["Sticky leaves on a houseplant", "White fuzzy spots on plant", "Cotton-like substance on plants", "Brown bumps on stem"],
    bodyArea: "Stem",
    urgency: "Medium",
    commonCauses: ["mealybugs-or-scale"],
    relatedSymptoms: ["curling-leaves", "yellow-leaves"],
    recommendedTools: ["neem-oil"],
    fieldCheck:
      "Look closely at the leaf joints and along the stems. Then try lifting a bump with your fingernail. Dirt wipes away, while scale comes off as a small waxy disc or dome.",
    firstSteps: [
      "Move the plant away from others while you check and treat it.",
      "Look for the insect, not just the residue. Check leaf joints, stems, and the undersides of leaves.",
      "Check the plants that were sitting next to it, and anything you bought recently."
    ],
    patterns: [
      {
        observation: "White, cottony clumps where leaves meet stems",
        likelyCause: "Mealybugs",
        checkFirst: "Check leaf joints, undersides, and stems near the soil"
      },
      {
        observation: "Rounded brown bumps and sticky leaves",
        likelyCause: "Soft scale",
        checkFirst: "Look along stems and leaf veins"
      },
      {
        observation: "Flat bumps, but nothing sticky",
        likelyCause: "Armored scale",
        checkFirst: "Lift the cover with a fingernail to find the insect below"
      },
      {
        observation: "Sticky leaves and small, soft insects on new growth",
        likelyCause: "Aphids",
        checkFirst: "Check shoot tips and the undersides of leaves"
      },
      {
        observation: "Tiny white insects that fly up when you touch the plant",
        likelyCause: "Whiteflies",
        checkFirst: "Check the undersides of lower leaves"
      },
      {
        observation: "Black, soot-like film on the leaves",
        likelyCause: "Sooty mold growing on sticky residue",
        checkFirst: "Find the insect making the residue"
      }
    ],
    sources: [
      "src-uc-mealybugs",
      "src-umd-mealybugs",
      "src-uc-scales",
      "src-umd-scale",
      "src-clemson-houseplant-insects",
      "src-uc-sooty-mold"
    ]
  },
  {
    slug: "sudden-leaf-drop",
    name: "Sudden leaf drop",
    metaTitle: "Why Is My Plant Suddenly Dropping Leaves?",
    questionTitle: "Why did my plant suddenly drop its leaves?",
    description:
      "A houseplant dropping several leaves at once, without gradual yellowing first, usually points to a sudden environmental change rather than a slow watering or nutrient problem.",
    quickAnswer:
      "Check for cold drafts, heating vents, or a recent move before assuming it's a watering problem.",
    aliases: ["Plant losing leaves fast", "Leaves falling off suddenly", "Plant dropped all its leaves"],
    bodyArea: "Whole plant",
    urgency: "Medium",
    commonCauses: ["temperature-stress", "underwatering", "overwatering"],
    relatedSymptoms: ["wilting", "yellow-leaves"],
    recommendedTools: ["soil-moisture-meters"],
    fieldCheck:
      "Check the plant's location for nearby drafts, exterior doors, or heating and cooling vents before checking the soil.",
    firstSteps: [
      "Check for cold drafts, heating vents, or air conditioning blowing directly on the plant.",
      "Note whether the drop followed a recent move or a sudden temperature swing.",
      "Check soil moisture to rule out a watering extreme before assuming it's temperature-related."
    ],
    patterns: [
      {
        observation: "Leaf drop after a move or temperature swing",
        likelyCause: "Temperature stress or shock",
        checkFirst: "Check for drafts, vents, or a recent location change"
      },
      {
        observation: "Leaf drop with consistently dry or consistently wet soil",
        likelyCause: "Underwatering or overwatering",
        checkFirst: "Check soil moisture at the root zone"
      }
    ],
    sources: ["src-clemson-houseplant-disorders", "src-umd-temperature-humidity"]
  }
];
