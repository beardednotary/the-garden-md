import type { GuideSection } from "@/lib/types";

/**
 * Guide sections for tool, calculator, and watering pages, keyed by page path.
 * Every claim should be supported by an article in that page's `sources`.
 */
export const pageGuides: Record<string, GuideSection[]> = {
  "/tools/soil-moisture-meters": [
    {
      id: "meter-finger-or-weight",
      eyebrow: "Do You Need One?",
      title: "Three ways to check if soil is dry",
      table: {
        headers: ["Method", "How it works", "Best for"],
        rows: [
          ["Your finger", "Push it into the soil. If it's dry at your fingertip, water", "Most pots. It's free, and Clemson Extension calls touch the most accurate gauge"],
          ["Lifting the pot", "A dry pot is much lighter than a freshly watered one", "Small and medium pots"],
          ["A moisture meter", "A probe gives you a reading from deeper in the soil", "Deep pots, where your finger can't reach the roots"]
        ]
      }
    },
    {
      id: "how-to-use-a-moisture-meter",
      eyebrow: "How To",
      title: "How to use a moisture meter",
      effort: { difficulty: "Easy", time: "2 minutes", cost: "$" },
      steps: [
        { title: "Learn what your meter calls wet and dry.", body: "Test it right after you water a pot, and again when the soil feels dry to your finger. Those two readings are your guide." },
        { title: "Push the probe down to the roots.", body: "Most plastic pots dry from the top down, so a reading near the surface can say dry while there's still water below." },
        { title: "Check two or three spots.", body: "One odd reading may just be an air pocket or a stone." },
        { title: "Confirm it with your finger.", body: "If the two disagree, trust your finger." },
        { title: "Wipe the probe and put it away.", body: "Don't leave it standing in the pot." }
      ]
    },
    {
      id: "why-readings-are-wrong",
      eyebrow: "Good to Know",
      title: "Why a meter can be wrong",
      paragraphs: [
        "Clemson Extension says these meters vary widely in accuracy. Fertilizer and the type of soil can both change the reading, even when the amount of water is the same.",
        "That's why it helps to compare readings from the same pot over time. A number from one pot doesn't tell you much about another."
      ],
      links: [
        { href: "/systems/container-watering-system#houseplants", label: "How to water houseplants" },
        { href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" }
      ]
    }
  ],

  "/tools/neem-oil": [
    {
      id: "what-neem-oil-works-on",
      eyebrow: "Before You Buy",
      title: "What neem oil works on",
      table: {
        headers: ["Problem", "Does neem help?"],
        rows: [
          ["Aphids and spider mites", "Yes, if the spray touches them"],
          ["Powdery mildew", "Yes, while it's mild to moderate"],
          ["Mealybugs and scale", "Mostly on the young. Wax protects the adults"],
          ["Black spot on roses", "A little. It's a weak fungicide, and only prevents new spots"],
          ["Pests hidden inside curled leaves", "No. Cut those leaves off instead"]
        ]
      },
      links: [
        { href: "/diagnose/curling-leaves#treat-aphids", label: "How to get rid of aphids" },
        { href: "/diagnose/stippled-or-webbed-leaves#treat-spider-mites", label: "How to get rid of spider mites" },
        { href: "/diagnose/white-powder-on-leaves#treat-powdery-mildew", label: "How to get rid of powdery mildew" }
      ]
    },
    {
      id: "how-to-use-neem-oil",
      eyebrow: "How To",
      title: "How to use neem oil without hurting the plant",
      effort: { difficulty: "Easy", time: "20 minutes, plus repeat sprays", cost: "$" },
      steps: [
        { title: "Read the label.", body: "Check that it covers your plant, and whether it can be used indoors. If not, take the plant outside to a shady spot." },
        { title: "Mix it as directed.", body: "Stronger isn't better. Oils can burn leaves." },
        { title: "Test a few leaves first.", body: "Wait several days to see whether they're damaged before you spray the rest." },
        { title: "Cover both sides of the leaves.", body: "It only works on pests it touches, and most of them hide underneath." },
        { title: "Repeat as the label says.", body: "One spray rarely clears a problem." }
      ]
    },
    {
      id: "when-not-to-use-neem-oil",
      eyebrow: "Avoid",
      title: "When not to spray",
      bullets: [
        "When it's above 90°F, or the plant is dry and wilting.",
        "Within two weeks of using sulfur. The two together can injure plants.",
        "While the plant is in bloom and bees are visiting.",
        "Near ponds. Neem is slightly toxic to fish, and one of its main ingredients is more so.",
        "On pets. The National Pesticide Information Center reports that some cats treated with neem for fleas became very ill, and some died."
      ]
    }
  ],

  "/tools/soil-test-kits": [
    {
      id: "kit-or-lab",
      eyebrow: "Before You Buy",
      title: "Home kit or lab test?",
      table: {
        headers: ["Compare", "Home kit", "Lab test"],
        rows: [
          ["Cost", "$12 to $25 for several tests", "About $11 to $30 each, plus postage"],
          ["Speed", "Same day", "About two weeks"],
          ["Accuracy", "A rough guide", "More complete and accurate"],
          ["Fertilizer advice", "General", "Written for your soil"]
        ]
      },
      note: "The University of Maryland says labs are more complete and accurate than home kits. A kit is fine for a quick look at pH. Use a lab before you spend much on lime, sulfur, or fertilizer."
    },
    {
      id: "how-to-test-soil",
      eyebrow: "How To",
      title: "How to take a good soil sample",
      effort: { difficulty: "Easy", time: "15 minutes", cost: "$ to $$" },
      steps: [
        { title: "Pick your moment.", body: "Test in spring before you plant, or in fall after you harvest." },
        { title: "Treat each area separately.", body: "A vegetable bed, a lawn, and a flower border can be very different." },
        { title: "Take 10 to 12 small samples from each area.", body: "Go 6 to 8 inches deep in garden beds and 4 inches deep in lawns." },
        { title: "Mix them in a clean bucket.", body: "Pull out stones and roots, and let wet soil dry." },
        { title: "Test it or send it.", body: "Follow the kit's directions, or mail about a cup of soil in a sealed bag to the lab." }
      ],
      note: "Repeat every three years or so, and whenever you turn a new patch into a garden."
    },
    {
      id: "using-the-results",
      eyebrow: "Next Step",
      title: "What to do with the results",
      bullets: [
        "Look at pH first. Most plants do best between 6 and 7.5, and vegetables around 6.5.",
        "If pH is above 7, plants can turn yellow even when there's plenty of iron in the soil.",
        "Add only what the test says is low. Extra fertilizer can burn plants and wash into streams.",
        "Change one thing at a time, and test again before you repeat it."
      ],
      links: [
        { href: "/diagnose/yellow-leaves#iron-deficiency", label: "Why leaves turn yellow with green veins" },
        { href: "/diagnose/yellow-leaves#nitrogen-deficiency", label: "How to fix low nitrogen" }
      ]
    }
  ],

  "/tools/drip-irrigation-kits": [
    {
      id: "which-type",
      eyebrow: "Before You Buy",
      title: "Which type of drip do you need?",
      table: {
        headers: ["Type", "Best for", "Good to know"],
        rows: [
          ["Soaker hose", "Small gardens and raised beds", "Simplest to install, but least precise"],
          ["Drip emitters", "Plants that are far apart or unevenly spaced", "You put one at the base of each plant"],
          ["Drip tubing", "Longer rows", "Thick and durable, with emitters built in"],
          ["Drip tape", "Long, straight rows", "Cheaper, but doesn't last as long"]
        ]
      },
      links: [{ href: "/calculators/drip-irrigation-planner", label: "Work out how much tubing you need" }]
    },
    {
      id: "how-to-install-drip",
      eyebrow: "How To",
      title: "How to install a drip kit",
      effort: { difficulty: "Easy", time: "About 2 hours", cost: "$$" },
      steps: [
        { title: "Start at the spigot.", body: "If you use a timer, it goes on first. Make sure there's a backflow preventer, so garden water can't run back into your drinking water." },
        { title: "Add the pressure regulator and filter.", body: "House pressure is too high for drip parts, and grit blocks emitters." },
        { title: "Run the main line along the edge of the bed.", body: "It should cross the ends of your rows." },
        { title: "Lay a line along each row.", body: "Connect each one to the main line with a barb or tee." },
        { title: "Set the emitters.", body: "For vegetables, space them 6 to 10 inches apart in sandy soil, or 8 to 12 inches in clay." },
        { title: "Cap the ends and test it.", body: "Turn on the water and check that every emitter drips. Fix leaks before you cover anything." },
        { title: "Cover the lines with mulch.", body: "It slows drying and protects the tubing from the sun." }
      ]
    },
    {
      id: "how-long-to-run-it",
      eyebrow: "Settings",
      title: "How long to run it",
      table: {
        headers: ["Soil", "Start with", "Why"],
        rows: [
          ["Sandy", "20 minutes, twice a day", "It drains fast, so short and often works best"],
          ["Clay", "30 minutes, every other day", "It holds water for longer"]
        ]
      },
      note: "These are Clemson Extension's starting points for vegetables. Check the soil a few inches down after a day or two, then adjust. It should be moist, not soaked, and plants shouldn't wilt in the afternoon."
    },
    {
      id: "care",
      eyebrow: "Upkeep",
      title: "Keeping a kit going for years",
      bullets: [
        "Clean the filter regularly.",
        "Walk the lines every few weeks and look for dry spots, which usually mean a blocked emitter.",
        "Adjust the timer as the weather warms up and cools down.",
        "Store tubing out of the sun over winter, in a metal container if you can. Rodents chew it."
      ]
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
      note: "The calculator assumes 12 inches. If you space emitters 6 inches apart, double the number it gives you."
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

  "/calculators/mulch-calculator": [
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

  "/systems/raised-bed-watering": [
    {
      id: "how-much-water",
      eyebrow: "The Basics",
      title: "How much water a raised bed needs",
      paragraphs: [
        "Start with about 1 inch of water a week, counting rain. This table turns that into gallons for common bed sizes."
      ],
      table: {
        headers: ["Bed size", "Gallons per week"],
        rows: [
          ["4 x 4 feet", "10"],
          ["3 x 6 feet", "11"],
          ["4 x 8 feet", "20"],
          ["4 x 12 feet", "30"]
        ]
      },
      note: "Raised beds dry out faster than the ground, and the taller the bed, the more often it needs water. In hot weather, check the soil every day. When it's dry two inches down, water."
    },
    {
      id: "ways-to-water",
      eyebrow: "Options",
      title: "Ways to water a raised bed",
      table: {
        headers: ["Method", "Good for", "Watch out for"],
        rows: [
          ["Hose or watering can", "One or two beds", "Easy to give too little. Water the soil, not the leaves"],
          ["Soaker hose", "Most beds. It's cheap and simple", "Lay it in curves so no area is missed"],
          ["Drip kit", "Steady watering with a timer", "Works best on low beds. Tap pressure may struggle with tall ones"],
          ["Ollas (buried clay pots)", "A few days away", "They need refilling"]
        ]
      }
    },
    {
      id: "drip-for-one-bed",
      eyebrow: "First Project",
      title: "A simple drip setup for one bed",
      effort: { difficulty: "Easy", time: "About 2 hours", cost: "$$" },
      steps: [
        { title: "Connect the parts at the spigot.", body: "Timer first, then the pressure regulator, then the filter." },
        { title: "Bring the line up and over the side.", body: "Run it along one end of the bed." },
        { title: "Lay lines down the length.", body: "In a 4-foot-wide bed, two or three lines are enough for most soils. Sandy mixes need them closer." },
        { title: "Test before you mulch.", body: "Run it for 20 to 30 minutes, then dig down and see how far the water went." },
        { title: "Adjust, then cover.", body: "Change the run time until the soil is moist but not soggy, then cover the lines with mulch." }
      ],
      links: [
        { href: "/calculators/drip-irrigation-planner", label: "Work out how much tubing you need" },
        { href: "/tools/drip-irrigation-kits", label: "What to look for in a drip kit" }
      ]
    },
    {
      id: "choosing-a-timer",
      eyebrow: "Equipment",
      title: "Do you need a timer?",
      paragraphs: [
        "It's optional, but it's the easiest way to keep watering even. It attaches straight to the spigot, before everything else.",
        "A timer can't tell when it has rained or turned hot, so check the soil and change the settings through the season."
      ],
      products: ["hose-timers"]
    },
    {
      id: "raised-bed-watering-mistakes",
      eyebrow: "Avoid",
      title: "Common mistakes",
      bullets: [
        "A quick sprinkle every day. It wets the top and leaves the roots dry.",
        "Watering in the evening from overhead. Leaves that stay wet are more likely to get diseases.",
        "Skipping mulch. Bare soil dries much faster.",
        "Forgetting the edges, which are easy for a hose or drip line to miss."
      ],
      links: [
        { href: "/calculators/mulch-calculator", label: "Work out how much mulch to buy" },
        { href: "/calculators/raised-bed-soil-calculator", label: "Work out how much soil a raised bed needs" }
      ]
    }
  ],

  "/systems/container-watering-system": [
    {
      id: "outdoor-pots",
      eyebrow: "Outdoors",
      title: "How often to water outdoor pots",
      table: {
        headers: ["Pot and weather", "How often"],
        rows: [
          ["Small pot, hot and windy", "Once or twice a day"],
          ["Most pots in summer", "Check every day"],
          ["Large pot, cool weather", "Once or twice a week"]
        ]
      },
      bullets: [
        "Poke a finger into the mix. Water when it's dry 1 to 2 inches down.",
        "Keep watering until it runs out of the bottom.",
        "Don't let the mix dry out completely. It shrinks, and water runs straight past it.",
        "Add mulch on top. It works in pots too."
      ],
      note: "If a pot has dried out so much that water won't soak in, stand it in a tub of water for 20 to 30 minutes."
    },
    {
      id: "houseplants",
      eyebrow: "Indoors",
      title: "How to water houseplants",
      bullets: [
        "Go by the soil, not the calendar. Feel the top few inches, or lift the pot. A dry pot is much lighter.",
        "Water until it drains, then empty the saucer.",
        "If the plant sits inside a decorative pot, take it out to water and let it drain first.",
        "Water less in winter, when most plants grow slowly.",
        "Group plants with similar needs, so you aren't watering a cactus on a fern's schedule."
      ],
      links: [{ href: "/tools/soil-moisture-meters", label: "How to use a moisture meter" }]
    },
    {
      id: "self-watering-pots",
      eyebrow: "Less Work",
      title: "Self-watering pots and drip lines",
      paragraphs: [
        "A self-watering pot has a reservoir under the mix. Water moves up as the plant needs it, and extra runs out of an overflow hole. The University of Maryland calls them an excellent choice for edible plants.",
        "For a row of outdoor pots, a drip line works well, with an emitter in each pot and a timer at the spigot. Put pots of a similar size on the same line, because small ones dry out much faster."
      ],
      bullets: [
        "Make sure there's an overflow hole. Without one, rain can drown the roots.",
        "Don't use a self-watering pot for succulents and cacti. Their soil needs to dry out completely.",
        "Skip gravel in the bottom. It doesn't help drainage."
      ],
      links: [
        { href: "/calculators/drip-irrigation-planner", label: "Plan a drip line" },
        { href: "/systems/raised-bed-watering#hose-timers", label: "What to look for in a hose timer" }
      ]
    },
    {
      id: "vacation-watering",
      eyebrow: "Going Away",
      title: "How to keep plants watered on vacation",
      table: {
        headers: ["What you have", "What to do", "How long it lasts"],
        rows: [
          [
            "Houseplants",
            "Put each plant inside a large, clear plastic bag, and set it in a shallow pan of pebbles and water. Keep it out of direct sun.",
            "7 to 8 days"
          ],
          ["Garden beds", "Bury ollas and fill them, or put a drip line on a timer.", "A few days for ollas"],
          ["Outdoor pots", "Put a drip line on a timer, or use self-watering pots.", "Depends on heat and pot size"]
        ]
      },
      steps: [
        { title: "Set timers up a week or two early.", body: "You want to find leaks and blocked emitters while you're still at home." },
        { title: "Water well the day before you go.", body: "Let pots drain. Don't leave them standing in water." },
        { title: "Group pots in the shade.", body: "They dry out more slowly there, and they're easier for someone else to water." },
        { title: "For longer trips, ask someone to check.", body: "Leave a note saying which plants need water, and which should be left alone." }
      ]
    }
  ]
};
