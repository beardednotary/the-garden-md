import type { Symptom } from "@/lib/types";

export const symptoms: Symptom[] = [
  {
    slug: "yellow-leaves",
    name: "Yellow leaves",
    metaTitle: "Why Are My Plant Leaves Turning Yellow?",
    questionTitle: "Why are my plant leaves turning yellow?",
    description:
      "Find out why plant leaves turn yellow by checking which leaves changed first. How to tell overwatering, low nitrogen, and iron problems apart, and fix each one.",
    quickAnswer:
      "Too much water is the most common cause, especially indoors, so check the soil first. If the soil is fine, look at the pattern. Old leaves turning evenly yellow suggest low nitrogen, while new leaves with green veins suggest low iron.",
    aliases: [
      "Leaves turning yellow",
      "Yellowing leaves",
      "Yellow leaves with green veins",
      "Plant turning yellow"
    ],
    bodyArea: "Leaf",
    urgency: "Medium",
    relatedSymptoms: ["soil-staying-wet", "wilting", "stippled-or-webbed-leaves"],
    recommendedTools: ["soil-moisture-meters", "soil-test-kits"],
    fieldCheck:
      "Push a finger about two inches into the soil. If it's still wet several days after watering, fix that before you do anything else.",
    firstSteps: [
      "Check the soil before you add fertilizer.",
      "See whether the old leaves or the new leaves changed first.",
      "Look under the leaves for mites, insects, and sticky residue."
    ],
    patterns: [
      {
        observation: "Only the oldest, lowest leaves, and the plant is growing well",
        likelyCause: "Normal aging",
        checkFirst: "Nothing to fix"
      },
      {
        observation: "Older leaves turn evenly pale while new ones stay green",
        likelyCause: "Low nitrogen",
        checkFirst: "When you last fed it"
      },
      {
        observation: "New leaves turn yellow but their veins stay green",
        likelyCause: "Low iron or manganese, often from high soil pH",
        checkFirst: "Soil pH"
      },
      {
        observation: "Yellow leaves and soil that stays wet",
        likelyCause: "Too much water or poor drainage",
        checkFirst: "Soil two inches down"
      },
      {
        observation: "Tiny pale dots that run together",
        likelyCause: "Spider mites or similar pests",
        checkFirst: "The undersides of leaves"
      }
    ],
    sources: [
      "src-umd-yellowing-vegetables",
      "src-umd-yellowing-indoor",
      "src-uc-nutrients",
      "src-umd-nutrient-vegetables",
      "src-umd-tree-nutrients",
      "src-umn-container-watering",
      "src-umd-soil-testing",
      "src-clemson-houseplant-disorders"
    ],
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
      "A wilting plant isn't always thirsty. Check whether the soil is wet or dry, then follow the right steps for pots, garden beds, and plants that won't recover.",
    quickAnswer:
      "Feel the soil before you water. Dry soil means the plant needs a deep drink. Wet soil means the roots are in trouble, and more water will make it worse.",
    aliases: ["Drooping plants", "Wilted plants", "Underwatered plant"],
    bodyArea: "Whole plant",
    urgency: "High in hot weather",
    relatedSymptoms: ["soil-staying-wet", "yellow-leaves", "roots-growing-out-of-pot"],
    recommendedTools: ["soil-moisture-meters", "drip-irrigation-kits"],
    fieldCheck:
      "Look at the plant on a hot afternoon, then again the next morning. If it perks up overnight, it was only hot. If it's still limp in the morning, check the soil and the roots.",
    firstSteps: [
      "Push a finger two inches into the soil.",
      "If it's dry, water now. Don't wait for morning.",
      "If it's wet, stop watering and check the drainage hole and the roots."
    ],
    patterns: [
      {
        observation: "Wilting, and soil is dry two inches down",
        likelyCause: "Too little water",
        checkFirst: "How deep the dry soil goes"
      },
      {
        observation: "Wilts on hot afternoons, recovers by morning",
        likelyCause: "Heat. A short wilt does no harm",
        checkFirst: "The plant early the next day"
      },
      {
        observation: "Wilting, and soil has been wet for days",
        likelyCause: "Roots short of air, or rotting",
        checkFirst: "Drainage hole and roots"
      },
      {
        observation: "Potted plant wilts soon after every watering",
        likelyCause: "Roots have filled the pot",
        checkFirst: "Slide the plant out and look"
      },
      {
        observation: "Garden plant gets worse each day in moist soil",
        likelyCause: "A wilt disease or stem borer",
        checkFirst: "The base of the main stem"
      }
    ],
    sources: [
      "src-umd-wilting",
      "src-umd-overwatered",
      "src-umd-drought-indoor",
      "src-umn-watering-vegetables",
      "src-umn-watering-houseplants",
      "src-iowa-containers",
      "src-umd-cucumber-problems",
      "src-umd-squash-problems",
      "src-umd-tomato-problems"
    ],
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
      "Match the size, shape, and timing of the damage to find what's eating your plant leaves, then stop slugs, flea beetles, and caterpillars without guessing.",
    quickAnswer:
      "The shape of the holes tells you a lot. Tiny round holes mean flea beetles, ragged holes with slime mean slugs, and stripped leaves with droppings mean caterpillars. Find the culprit before you spray.",
    aliases: ["Chewed leaves", "Something eating my plants", "Tiny holes in leaves"],
    bodyArea: "Leaf",
    urgency: "Low to medium",
    relatedSymptoms: ["curling-leaves", "black-spot-on-leaves"],
    recommendedTools: ["garden-netting"],
    fieldCheck:
      "Go out after dark with a flashlight. Slugs and snails feed at night and hide during the day, so you may never see them otherwise.",
    firstSteps: [
      "Turn leaves over and look for insects, eggs, and droppings.",
      "Look for silvery slime trails on leaves and soil.",
      "Check whether any leaves have spots that haven't become holes yet."
    ],
    patterns: [
      {
        observation: "Tiny round holes, less than 1/8 inch",
        likelyCause: "Flea beetles",
        checkFirst: "Tiny dark beetles that jump"
      },
      {
        observation: "Ragged holes in the middle of the leaf",
        likelyCause: "Slugs or snails",
        checkFirst: "Slime trails, and under pots and boards"
      },
      {
        observation: "Large holes, or leaves stripped",
        likelyCause: "Caterpillars",
        checkFirst: "Droppings on the leaves"
      },
      {
        observation: "Uneven holes, or only the veins left",
        likelyCause: "Beetles, such as Japanese beetles",
        checkFirst: "The plant during the day"
      },
      {
        observation: "Whole leaves or shoots torn off overnight",
        likelyCause: "Deer",
        checkFirst: "Missing flower buds and new growth"
      },
      {
        observation: "Stems cut cleanly at an angle",
        likelyCause: "Rabbits",
        checkFirst: "Neat cuts, not torn ones"
      },
      {
        observation: "Spots that dry up and fall out",
        likelyCause: "A leaf spot disease",
        checkFirst: "Spots without holes"
      }
    ],
    sources: [
      "src-clemson-chewing-damage",
      "src-umd-slugs",
      "src-umd-flea-beetles",
      "src-umn-flea-beetles",
      "src-umn-cole-caterpillars",
      "src-umd-tomato-problems",
      "src-umd-row-cover",
      "src-umd-pest-protection"
    ],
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
      "White powder on leaves is usually powdery mildew. How to confirm it, which sprays work on an infection you already have, and how to stop it coming back.",
    quickAnswer:
      "It's most likely powdery mildew, a common fungus that shows up as white, dusty patches. Remove the worst leaves, let in more light and air, and use an oil spray while it's still mild.",
    aliases: ["Powdery mildew", "Powder on leaves", "White mildew"],
    bodyArea: "Leaf",
    urgency: "Medium",
    relatedSymptoms: ["black-spot-on-leaves", "yellow-leaves"],
    recommendedTools: ["neem-oil", "bypass-pruners"],
    fieldCheck:
      "Look closely at both sides of the leaf. Powdery mildew looks like dust or flour. Smooth silver patches on a zucchini leaf, with no powder, are its normal color.",
    firstSteps: [
      "Cut off the worst leaves and throw them away.",
      "Check whether the plant is shaded or crowded.",
      "If you plan to spray, do it early. Bad infections are much harder to control."
    ],
    patterns: [
      {
        observation: "White, dusty patches on leaves or shoots",
        likelyCause: "Powdery mildew",
        checkFirst: "Shade and crowding"
      },
      {
        observation: "Yellow or tan angular spots on top, gray fuzz underneath",
        likelyCause: "Downy mildew, which needs damp conditions",
        checkFirst: "The undersides of leaves"
      },
      {
        observation: "Smooth silver blotches on zucchini, with no powder",
        likelyCause: "Normal leaf color",
        checkFirst: "Nothing to fix"
      }
    ],
    sources: [
      "src-uc-mildew-vegetables",
      "src-uc-mildew-ornamentals",
      "src-clemson-powdery-mildew",
      "src-uc-roses",
      "src-umd-squash-problems"
    ],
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
      "Why plant leaves curl, and what to do about it. How to tell aphids, heat, weedkiller drift, and viruses apart, with steps for getting rid of aphids.",
    quickAnswer:
      "Look under the newest leaves first. Aphids are a common cause and easy to spot. If you find no insects, think about heat, dry soil, or a weedkiller used nearby.",
    aliases: ["Aphids", "Leaves rolling", "Leaves curling up", "Cupped leaves", "Tomato leaves curling"],
    bodyArea: "Leaf",
    urgency: "Low to medium",
    relatedSymptoms: ["sticky-residue-or-cottony-spots", "wilting", "holes-in-leaves"],
    recommendedTools: ["neem-oil", "soil-moisture-meters"],
    fieldCheck:
      "Unroll one of the curled leaves and look inside. Aphids often shelter there, where sprays can't reach them.",
    firstSteps: [
      "Look under new leaves and along soft stems for clusters of insects.",
      "Check the soil two inches down.",
      "Ask whether anyone has sprayed weedkiller nearby."
    ],
    patterns: [
      {
        observation: "New leaves curled or puckered, with small insects underneath",
        likelyCause: "Aphids",
        checkFirst: "Undersides of the newest leaves"
      },
      {
        observation: "Lower tomato leaves roll upward and feel leathery",
        likelyCause: "Leaf roll, from hot, dry weather",
        checkFirst: "Nothing to treat. Keep watering steady"
      },
      {
        observation: "Leaves twisted, narrow, and small",
        likelyCause: "Weedkiller drift",
        checkFirst: "What was sprayed nearby. It can drift many feet"
      },
      {
        observation: "Leaves crinkled, with a yellow and green pattern",
        likelyCause: "A virus",
        checkFirst: "Pull the plant out and throw it away"
      },
      {
        observation: "Houseplant leaves curl and the soil is dry",
        likelyCause: "Too little water",
        checkFirst: "Soil two inches down"
      }
    ],
    sources: [
      "src-umd-leaf-curling",
      "src-uc-aphids",
      "src-umd-tomato-problems",
      "src-umn-tomato-disorders",
      "src-umd-squash-problems",
      "src-umd-drought-indoor"
    ]
  },
  {
    slug: "plants-not-producing-fruit",
    name: "Plants not producing fruit",
    metaTitle: "Flowers but No Fruit? Why Plants Don't Set Fruit",
    questionTitle: "Why isn't my plant producing fruit?",
    description:
      "Flowers but no fruit? Check the temperature limits for tomatoes, peppers, and beans, learn why squash flowers fall off, and help more flowers set fruit.",
    quickAnswer:
      "Heat, cold, uneven watering, and too much nitrogen are the usual reasons. On squash and cucumbers, it's often a lack of pollination. In many cases, the plant recovers once the weather changes.",
    aliases: ["No fruit", "Flowers but no fruit", "Blossom drop", "Flowers falling off"],
    bodyArea: "Whole plant",
    urgency: "Low",
    relatedSymptoms: ["blossom-end-rot", "yellow-leaves"],
    recommendedTools: ["soil-moisture-meters", "drip-irrigation-kits"],
    fieldCheck:
      "Check the last two weeks of weather, including the nights. Peppers can drop flowers when nights stay above 75°F, even if the days feel fine.",
    firstSteps: [
      "Compare recent temperatures with the table below.",
      "On squash and cucumbers, check whether any female flowers are open.",
      "Think back to when you last fed the plant, and with what."
    ],
    patterns: [
      {
        observation: "Flowers open, then drop",
        likelyCause: "Heat, cold, or uneven watering",
        checkFirst: "Recent day and night temperatures"
      },
      {
        observation: "Squash or cucumber flowers drop, and none have a tiny fruit behind them",
        likelyCause: "Only male flowers so far. This is normal",
        checkFirst: "Wait for female flowers"
      },
      {
        observation: "Tiny squash or cucumbers shrivel and fall off",
        likelyCause: "Poor pollination",
        checkFirst: "Whether bees are visiting"
      },
      {
        observation: "Lots of dark green leaves, few flowers",
        likelyCause: "Too much nitrogen or too much shade",
        checkFirst: "Fertilizer and hours of sun"
      },
      {
        observation: "Pale, slow-growing plant with few flowers",
        likelyCause: "Low nitrogen",
        checkFirst: "Whether older leaves are yellow"
      }
    ],
    sources: [
      "src-umd-fruit-set",
      "src-umd-pollination",
      "src-umd-squash-growing",
      "src-umn-squash-growing",
      "src-umd-nutrient-vegetables",
      "src-umn-container-watering",
      "src-umn-raised-beds"
    ]
  },
  {
    slug: "blossom-end-rot",
    name: "Blossom end rot",
    metaTitle: "Blossom End Rot: Why Fruit Rots on the Bottom",
    questionTitle: "Why does my fruit have a dark, sunken spot on the bottom?",
    description:
      "Blossom end rot is a dark, sunken patch on the bottom of tomatoes, peppers, and squash. What causes it, how to stop it this season, and how to prevent it.",
    quickAnswer:
      "This is blossom end rot. The fruit isn't getting enough calcium, usually because of uneven watering rather than poor soil. Pick off the damaged fruit and keep the soil evenly moist.",
    aliases: [
      "Rot on bottom of tomato",
      "Black bottom on tomatoes",
      "Dark spot on fruit",
      "Sunken spot on tomato"
    ],
    bodyArea: "Fruit",
    urgency: "Low to medium",
    relatedSymptoms: ["plants-not-producing-fruit", "wilting"],
    recommendedTools: ["drip-irrigation-kits", "soil-test-kits", "soil-moisture-meters"],
    fieldCheck:
      "Turn the fruit over. Blossom end rot is always at the end opposite the stem, and it feels leathery. Damage on the sides or near the stem is something else.",
    firstSteps: [
      "Pick off the affected fruit.",
      "Think about whether the soil has swung between dry and soaked.",
      "Hold off on calcium products until you've fixed the watering."
    ],
    patterns: [
      {
        observation: "Dark, sunken, leathery patch on the bottom of the fruit",
        likelyCause: "Blossom end rot",
        checkFirst: "How evenly you've been watering"
      },
      {
        observation: "Pale, papery patch on the side facing the sun",
        likelyCause: "Sunscald",
        checkFirst: "Whether the plant has lost leaves"
      },
      {
        observation: "Round, sunken spots with dark centers on overripe fruit",
        likelyCause: "Anthracnose, a fungal disease",
        checkFirst: "Pick fruit earlier"
      },
      {
        observation: "Deep folds and scars on the bottom of early fruit",
        likelyCause: "Catfacing, linked to cold around planting time",
        checkFirst: "Nothing to treat"
      },
      {
        observation: "Cracks around the top of the fruit",
        likelyCause: "Growth cracks",
        checkFirst: "Heavy rain or watering after a dry spell"
      }
    ],
    sources: [
      "src-umd-blossom-end-rot",
      "src-umn-tomato-disorders",
      "src-umd-tomato-problems",
      "src-umd-tree-nutrients"
    ]
  },
  {
    slug: "brown-leaf-tips-and-edges",
    name: "Brown leaf tips and edges",
    metaTitle: "Brown Leaf Tips and Edges: Causes and Fixes",
    questionTitle: "Why are the tips and edges of my plant's leaves turning brown?",
    description:
      "Brown, crispy leaf tips usually mean dry air, salt buildup, or a watering problem. How to tell which it is, fix houseplants, and stop leaf scorch outdoors.",
    quickAnswer:
      "Indoors, the usual causes are dry air, too much or too little water, and salt left by fertilizer. Outdoors, it's mostly drought, or too much fertilizer. It's rarely a disease.",
    aliases: ["Brown leaf edges", "Crispy leaf tips", "Leaf scorch", "Leaf margin burn"],
    bodyArea: "Leaf",
    urgency: "Low",
    relatedSymptoms: ["wilting", "soil-staying-wet", "roots-growing-out-of-pot"],
    recommendedTools: ["humidifier", "soil-moisture-meters"],
    fieldCheck:
      "Look at the top of the soil and the rim of the pot. A white or gray crust means salt has built up, and flushing the pot is the place to start.",
    firstSteps: [
      "Push a finger two inches into the soil to see if it's too dry or too wet.",
      "Check for a crust on the soil or pot.",
      "Note whether the plant sits near a vent, heater, or air conditioner."
    ],
    patterns: [
      {
        observation: "White or gray crust on the soil or pot",
        likelyCause: "Salt from fertilizer or hard water",
        checkFirst: "How often you feed it"
      },
      {
        observation: "Crispy tips indoors, worse in winter",
        likelyCause: "Hot, dry air",
        checkFirst: "Nearby vents and heaters"
      },
      {
        observation: "Soil is dry and pulling away from the pot",
        likelyCause: "Too little water",
        checkFirst: "Soil two inches down"
      },
      {
        observation: "Garden plant browns in a hot, dry spell",
        likelyCause: "Leaf scorch from drought",
        checkFirst: "How deep the dry soil goes"
      },
      {
        observation: "Browning soon after heavy feeding",
        likelyCause: "Fertilizer burn",
        checkFirst: "How much you used"
      },
      {
        observation: "Tips turn yellow, tan, then dark brown, and it keeps spreading",
        likelyCause: "Anthracnose, a fungal disease",
        checkFirst: "Remove sick leaves and keep the rest dry"
      }
    ],
    sources: [
      "src-clemson-houseplant-disorders",
      "src-umd-temperature-humidity",
      "src-illinois-houseplant-care",
      "src-umn-watering-houseplants",
      "src-umd-fertilizer-salt",
      "src-umd-wilting",
      "src-umd-drought-indoor",
      "src-umn-mulching"
    ]
  },
  {
    slug: "black-spot-on-leaves",
    name: "Black spot on leaves",
    metaTitle: "Black Spots on Rose Leaves: Causes and Fixes",
    questionTitle: "Why does my rose have black spots on its leaves?",
    description:
      "Black spots with feathery edges on rose leaves are a fungus called black spot. How to confirm it, treat it, choose a spray, and keep it from coming back.",
    quickAnswer:
      "It's most likely black spot, the most important fungal disease of roses. Remove every spotted leaf, including fallen ones, and keep the leaves dry. Spray only if it comes back each year.",
    aliases: ["Black spots on rose leaves", "Rose black spot", "Purple spots on leaves"],
    bodyArea: "Leaf",
    urgency: "Medium",
    relatedSymptoms: ["white-powder-on-leaves", "yellow-leaves", "holes-in-leaves"],
    recommendedTools: ["bypass-pruners", "copper-fungicide"],
    fieldCheck:
      "Look at the edge of a spot. Black spot has a feathery, uneven edge and shows on the top of the leaf. If you see orange bumps underneath, it's rust.",
    firstSteps: [
      "Pick off spotted leaves and pick up fallen ones.",
      "Water the soil, not the leaves, and do it in the morning.",
      "Check whether the plant is crowded or shaded."
    ],
    patterns: [
      {
        observation: "Black spots with feathery edges, on leaves that turn yellow",
        likelyCause: "Black spot",
        checkFirst: "Lower leaves first"
      },
      {
        observation: "Spots with a gray or white center and dark red edge",
        likelyCause: "Anthracnose",
        checkFirst: "The middle of the spot"
      },
      {
        observation: "Small orange bumps under the leaf",
        likelyCause: "Rust",
        checkFirst: "The undersides of leaves"
      },
      {
        observation: "Angular purple, red, or brown spots between the veins",
        likelyCause: "Downy mildew",
        checkFirst: "Pale fuzz underneath"
      },
      {
        observation: "White or gray powder",
        likelyCause: "Powdery mildew",
        checkFirst: "Both sides of the leaf"
      }
    ],
    sources: [
      "src-umd-black-spot",
      "src-uc-black-spot",
      "src-uc-roses",
      "src-clemson-rose-diseases",
      "src-umd-tomato-problems"
    ]
  },
  {
    slug: "leggy-stretched-growth",
    name: "Leggy, stretched growth",
    metaTitle: "Leggy Seedlings and Stretched Plants: How to Fix",
    questionTitle: "Why is my plant tall, thin, and stretched out?",
    description:
      "Leggy seedlings and stretched houseplants need more light. How close to hang a grow light, how long to run it, and which window suits which plant.",
    quickAnswer:
      "It isn't getting enough light. Move seedlings under a grow light, 2 to 4 inches above their tops, for 12 to 16 hours a day. Move houseplants closer to a brighter window.",
    aliases: ["Leggy seedlings", "Stretched seedlings", "Tall, thin seedlings", "Etiolation"],
    bodyArea: "Whole plant",
    urgency: "Low",
    relatedSymptoms: ["yellow-leaves", "roots-growing-out-of-pot"],
    recommendedTools: ["grow-lights"],
    fieldCheck:
      "Look at which way the stems lean. If they all lean toward a window or lamp, the plant is reaching for light.",
    firstSteps: [
      "Check how far the plant is from its light.",
      "Move it closer, or to a brighter window.",
      "Don't add fertilizer. It won't make up for a lack of light."
    ],
    patterns: [
      {
        observation: "Seedlings with long, thin stems and small leaves",
        likelyCause: "Not enough light",
        checkFirst: "Distance from the light"
      },
      {
        observation: "The whole plant leans one way",
        likelyCause: "Light from only one side",
        checkFirst: "The nearest window or lamp"
      },
      {
        observation: "Houseplant with long gaps between leaves",
        likelyCause: "Too far from a window",
        checkFirst: "Which way the window faces"
      }
    ],
    sources: [
      "src-umn-seed-starting",
      "src-umn-lighting",
      "src-umd-seed-starting",
      "src-umd-lighting-indoor",
      "src-umd-low-light",
      "src-iowa-easy-houseplants"
    ]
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
      "Tiny black flies around houseplants are usually fungus gnats. How to confirm it, dry out the soil they breed in, and clear them with traps and Bti.",
    quickAnswer:
      "They're almost certainly fungus gnats, which breed in damp potting mix. Let the soil dry out between waterings, catch the adults on sticky traps, and give it a few weeks.",
    aliases: ["Fungus gnats", "Gnats in houseplants", "Tiny black flies in soil", "Bugs flying around plant"],
    bodyArea: "Root zone",
    urgency: "Low",
    relatedSymptoms: ["soil-staying-wet", "wilting"],
    recommendedTools: ["sticky-traps", "soil-moisture-meters"],
    fieldCheck:
      "Push a slice of raw potato into the soil, cut side down, and check it after a few days. If tiny whitish worms gather underneath, fungus gnats are breeding in that pot.",
    firstSteps: [
      "Stop watering until the top of the soil is dry.",
      "Empty any water from saucers and outer pots.",
      "Put a yellow sticky trap in each pot to see where the flies are coming from."
    ],
    patterns: [
      {
        observation: "Tiny dark flies near damp soil, lamps, or windows",
        likelyCause: "Fungus gnats",
        checkFirst: "How long the soil stays wet"
      },
      {
        observation: "Flies gather near a sink or shower",
        likelyCause: "Gnats breeding in the drain",
        checkFirst: "Cover the drain with mesh for a few days"
      },
      {
        observation: "Sturdier flies with very short antennae, near algae",
        likelyCause: "Shore flies",
        checkFirst: "Standing water and green slime"
      }
    ],
    sources: ["src-uc-fungus-gnats", "src-umd-fungus-gnats", "src-umn-watering-houseplants"]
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
      "When a houseplant suddenly drops its leaves, something has usually changed. How to find the trigger, help the plant recover, and know how long it takes.",
    quickAnswer:
      "Think about what changed in the last few weeks. A move, a cold draft, a heating vent, or a big change in watering can all cause it. Fix that one thing, then leave the plant alone to settle.",
    aliases: [
      "Plant losing leaves fast",
      "Leaves falling off suddenly",
      "Plant dropped all its leaves",
      "Ficus dropping leaves"
    ],
    bodyArea: "Whole plant",
    urgency: "Medium",
    relatedSymptoms: ["wilting", "soil-staying-wet", "roots-growing-out-of-pot"],
    recommendedTools: ["soil-moisture-meters"],
    fieldCheck:
      "Stand where the plant is when the heat or air conditioning comes on. If you can feel air blowing, move the plant.",
    firstSteps: [
      "List anything that changed: a move, a new pot, a cold night, or a missed watering.",
      "Look for vents, heaters, and drafty doors nearby.",
      "Check the soil two inches down."
    ],
    patterns: [
      {
        observation: "New home, new room, or just brought indoors",
        likelyCause: "The plant is adjusting",
        checkFirst: "Give it about three weeks"
      },
      {
        observation: "Near a vent, heater, or drafty door",
        likelyCause: "Blasts of hot or cold air",
        checkFirst: "Airflow where it sits"
      },
      {
        observation: "Leaves touch a cold window",
        likelyCause: "Chilling",
        checkFirst: "Distance from the glass"
      },
      {
        observation: "Soil is very dry, or stays wet",
        likelyCause: "Too little or too much water",
        checkFirst: "Soil two inches down"
      },
      {
        observation: "Roots have filled the pot",
        likelyCause: "The pot is too small",
        checkFirst: "Slide the plant out and look"
      }
    ],
    sources: [
      "src-clemson-houseplant-disorders",
      "src-umd-temperature-humidity",
      "src-illinois-houseplant-care",
      "src-clemson-weeping-fig",
      "src-illinois-favorite-houseplants"
    ]
  }
];
