import type { GuideSection } from "@/lib/types";

/**
 * Full guide sections for symptom pages, keyed by symptom slug.
 * Every claim should be supported by an article in that symptom's `sources`.
 */
export const guides: Record<string, GuideSection[]> = {
  "stippled-or-webbed-leaves": [
    {
      id: "what-stippling-means",
      eyebrow: "The Basics",
      title: "What stippling on leaves means",
      paragraphs: [
        "Each pale dot is a spot where a tiny pest pierced the leaf and emptied the cells. The dots usually show on top of the leaf, while the pests feed underneath.",
        "As feeding goes on, the dots run together. Leaves can look faded, silvery, bronze, or yellow, and badly damaged ones may drop.",
        "Stippled leaves don't turn green again. Judge any treatment by whether the new leaves come in clean."
      ]
    },
    {
      id: "spider-mites",
      eyebrow: "Most Likely Cause",
      title: "How to confirm spider mites",
      paragraphs: [
        "Fine webbing is the clearest sign, because the other pests that stipple leaves don't make it. Early on there may be no webbing at all, so look for the mites too."
      ],
      bullets: [
        "To the naked eye they look like tiny moving dots, less than 1/20 inch long. A 10x magnifying lens makes them easy to see.",
        "They live in groups on the undersides of leaves. Their eggs look like tiny clear droplets.",
        "They build up fastest in hot, dry, dusty conditions and on plants that are short of water.",
        "Indoors, palms, English ivy, philodendrons, and alocasias are common targets. In the garden, check beans, tomatoes, cucumbers, and squash.",
        "There are no dark specks. Dark specks near the damage point to thrips or lace bugs."
      ],
      note: "Mite damage can look like drought stress, and a plant can have both. Check the soil as well as the leaves."
    },
    {
      id: "treat-spider-mites",
      eyebrow: "The Fix",
      title: "How to get rid of spider mites",
      effort: { difficulty: "Easy", time: "20 minutes, repeated for several weeks", cost: "$" },
      steps: [
        {
          title: "Rinse the plant hard.",
          body: "Aim a strong spray of water at the undersides of the leaves. It knocks mites off and breaks up the webbing. UC IPM suggests spraying infested plants at least once a day."
        },
        {
          title: "Fix the watering.",
          body: "Plants short of water suffer the worst mite damage. Water well, but don't leave the roots sitting in soggy soil."
        },
        {
          title: "Move on to soap or oil if rinsing isn't enough.",
          body: "Use a ready-made insecticidal soap or a horticultural oil such as neem. These only kill mites they touch, so cover the undersides completely."
        },
        {
          title: "Test it first, and avoid the heat.",
          body: "Try the spray on a few leaves several days ahead. Don't spray above 90°F or while the plant is dry and wilting. Skip homemade soap mixes, which can burn leaves."
        },
        {
          title: "Repeat and recheck.",
          body: "Clemson Extension says it often takes weekly sprays for several weeks. Tap a leaf over white paper each time to see whether any mites are left."
        }
      ],
      note: "For a houseplant, choose a product labeled for indoor plants. Clemson lists neem oil for houseplants that are outdoors, so take the plant outside to a shady spot to spray it."
    },
    {
      id: "what-makes-mites-worse",
      eyebrow: "Avoid",
      title: "What makes spider mites worse",
      bullets: [
        "Broad insecticides such as carbaryl, bifenthrin, and permethrin. They kill the insects and mites that eat spider mites, and outbreaks often follow.",
        "Fertilizing during a drought, which stresses the plant further.",
        "Letting dust build up on leaves and paths. Rinse plants and mulch bare soil."
      ]
    },
    {
      id: "other-pests",
      eyebrow: "Not Mites?",
      title: "If it's thrips, lace bugs, or leafhoppers",
      table: {
        headers: ["Pest", "How to tell", "What to do"],
        rows: [
          [
            "Thrips",
            "Slender, tiny insects. Damage is silvery, with small dark, tar-like specks nearby.",
            "Rinse the leaves, then use insecticidal soap."
          ],
          [
            "Lace bugs",
            "Lacy-winged insects with dark specks under the leaves. Common on azalea, rhododendron, and pieris.",
            "Spray water hard at the undersides early in the season, and repeat."
          ],
          [
            "Leafhoppers",
            "Wedge-shaped insects that jump or run sideways. They leave pale shed skins under the leaves.",
            "If there are many young ones early in the season, use insecticidal soap, horticultural oil, or neem."
          ]
        ]
      }
    }
  ],

  "sticky-residue-or-cottony-spots": [
    {
      id: "what-the-sticky-stuff-is",
      eyebrow: "The Basics",
      title: "What the sticky stuff is",
      paragraphs: [
        "It's called honeydew. Insects that drink plant sap can't use all the sugar in it, so they pass the rest as a sticky liquid. It coats the leaves and drips onto whatever is underneath.",
        "A black, soot-like film can grow on honeydew. This sooty mold doesn't infect the plant, but a thick coat blocks light. It stops coming back once the insects are gone.",
        "Ants are another clue, because they feed on honeydew. If ants keep visiting a plant, look for the insects producing it."
      ]
    },
    {
      id: "mealybugs-or-scale",
      eyebrow: "Tell Them Apart",
      title: "Mealybugs vs. scale",
      table: {
        headers: ["Clue", "Mealybugs", "Soft scale", "Armored scale"],
        rows: [
          ["Looks like", "White, cottony clumps", "Rounded, waxy bumps", "Small, flat discs"],
          ["Sticky residue", "Yes", "Yes, often a lot", "No"],
          ["Moves", "Slowly", "Adults stay put", "Adults stay put"],
          ["Cover lifts off", "No cover, just wax", "No, cover and insect come off together", "Yes, the insect is underneath"],
          ["Where to look", "Leaf joints, stems near the soil, the outside of the pot", "Stems and along leaf veins", "Stems and leaves"]
        ]
      },
      note: "If the leaves are sticky but you see neither, check new growth for aphids. If tiny white insects fly up when you touch the plant, they're whiteflies."
    },
    {
      id: "treat-mealybugs-and-scale",
      eyebrow: "The Fix",
      title: "How to get rid of mealybugs and scale",
      effort: { difficulty: "Moderate", time: "20 minutes, repeated for several weeks", cost: "$" },
      steps: [
        {
          title: "Move the plant away from others.",
          body: "Keep it apart until the pests are completely gone, which may take several weeks or more."
        },
        {
          title: "Remove everything you can see.",
          body: "Dab mealybugs with a cotton swab dipped in rubbing alcohol (70% or weaker). Scrape scale off with a fingernail, toothpick, or soft toothbrush."
        },
        {
          title: "Go easy with the alcohol.",
          body: "It can burn leaves. Test a small spot first, and touch the insects rather than wiping whole leaves."
        },
        {
          title: "Spray if they keep coming back.",
          body: "Use insecticidal soap or horticultural oil on stems, leaf joints, and undersides. Sprays work best on the young, crawling stage, because wax protects the adults."
        },
        {
          title: "Check every time you water.",
          body: "Expect to treat more than once. Look at the pot and any stakes too, since mealybugs hide there."
        }
      ],
      note: "Follow the label, and make sure it covers both your plant and indoor use. Ferns in particular are sensitive to many sprays. Clemson lists neem oil for houseplants that are outdoors, so take the plant outside to spray it."
    },
    {
      id: "when-to-give-up",
      eyebrow: "Be Realistic",
      title: "When to throw the plant out",
      paragraphs: [
        "A badly infested houseplant is often not worth saving. The University of Maryland recommends discarding heavily infested plants, because these pests are hard to clear and can spread to the rest of your collection."
      ]
    },
    {
      id: "prevention",
      eyebrow: "Prevention",
      title: "How to keep them from coming back",
      bullets: [
        "Look over new plants before you buy, especially leaf joints and undersides.",
        "Keep new plants away from the others for six weeks, and check them about once a week.",
        "Catch problems early. A few insects can be wiped off by hand."
      ]
    }
  ],

  "roots-growing-out-of-pot": [
    {
      id: "root-bound",
      eyebrow: "Confirm It",
      title: "How to tell if a plant is root-bound",
      paragraphs: [
        "A root-bound plant has filled its pot with a tight mass of roots. Water runs past them instead of soaking in, so the middle of the root ball can stay dry even when you water often.",
        "Slide the plant out to be sure. Look for these signs:"
      ],
      bullets: [
        "Roots form a solid mass or circle the outside of the root ball.",
        "Roots come out of the drainage hole or over the edge of the pot.",
        "Water runs straight through.",
        "The plant wilts soon after watering, or needs water far more often than it used to.",
        "Leaf tips or edges turn brown even though you water.",
        "You can't push a finger two inches into the soil."
      ]
    },
    {
      id: "when-to-repot",
      eyebrow: "Timing",
      title: "When to repot, and when to wait",
      table: {
        headers: ["Situation", "What to do"],
        rows: [
          ["Spring or summer, plant is growing", "Repot now. This is the best time."],
          ["Fall or winter, plant is resting", "Wait for new growth in spring if you can."],
          ["Plant is about to flower", "Wait until it has finished."],
          ["Plant is sick or struggling", "Find out what's wrong first. Don't repot an ailing plant just because roots are showing."],
          ["Plant likes a tight pot, such as amaryllis", "Leave it. Some plants do well when root-bound."]
        ]
      },
      note: "Fast growers may need a new pot every year. Slow growers may only need one every two to three years."
    },
    {
      id: "how-to-repot",
      eyebrow: "The Fix",
      title: "How to repot a root-bound plant",
      effort: { difficulty: "Moderate", time: "20 to 30 minutes", cost: "$" },
      steps: [
        {
          title: "Pick a pot 1 to 2 inches wider.",
          body: "It needs a drainage hole. Cover the hole with a piece of broken pot so the mix doesn't wash out."
        },
        {
          title: "Slide the plant out.",
          body: "Tip the pot over with your hand across the soil, and knock the rim against something solid."
        },
        {
          title: "Loosen the roots.",
          body: "Tease the outside of the root ball apart with your fingers. If it's too tight, make shallow cuts down the sides with a clean knife. Trim off dead, brown roots."
        },
        {
          title: "Set it at the same depth.",
          body: "The top of the root ball should sit about an inch below the rim. Don't pile soil higher on the stem than it was before."
        },
        {
          title: "Fill in around the sides.",
          body: "Use fresh potting mix and press it gently with your fingers. Don't pack it down."
        },
        {
          title: "Water thoroughly, then wait.",
          body: "Water until it drains out of the bottom. Don't water again until the top of the soil is dry."
        }
      ],
      links: [{ href: "/calculators/container-soil-calculator", label: "Work out how much potting mix the new pot needs" }]
    },
    {
      id: "repotting-mistakes",
      eyebrow: "Avoid",
      title: "Common repotting mistakes",
      bullets: [
        "Putting gravel or rocks in the bottom. Clemson Extension says this slows water moving through the pot.",
        "Jumping to a much bigger pot. Clemson Extension recommends going up only 1 or 2 inches at a time.",
        "Leaving the root ball as it is. Circling roots need loosening so they can spread.",
        "Using dense garden soil. Choose a potting mix made with ingredients like peat moss, perlite, and vermiculite."
      ]
    },
    {
      id: "too-big-to-repot",
      eyebrow: "Large Plants",
      title: "If the plant is too big to repot",
      paragraphs: [
        "Refresh the top instead. Scrape off the top 2 or 3 inches of soil and replace it with fresh mix, about every other year. This is called topdressing."
      ]
    }
  ],

  "soil-staying-wet": [
    {
      id: "why-wet-soil-is-a-problem",
      eyebrow: "Why It Matters",
      title: "What wet soil does to a plant",
      paragraphs: [
        "Roots need air as well as water. When soil stays full of water, there's little oxygen left, fine roots die, and rot can set in.",
        "Damaged roots can't take up water, so a plant in soggy soil can wilt just like a thirsty one. Feel the soil before you water a wilting plant.",
        "The other early sign is yellowing, usually on the lower and inner leaves first."
      ]
    },
    {
      id: "overwatering",
      eyebrow: "Potted Plants",
      title: "How to fix an overwatered plant",
      effort: { difficulty: "Easy", time: "20 minutes to check, several days to dry", cost: "$" },
      steps: [
        {
          title: "Stop watering.",
          body: "Push a finger two inches into the soil. For most plants, wait until it's dry at that depth. Succulents and cacti need far less water."
        },
        {
          title: "Clear the way out.",
          body: "Empty the saucer or outer pot, and make sure the drainage hole isn't blocked. If the pot has no hole, move the plant to one that does."
        },
        {
          title: "Check the roots if it keeps wilting.",
          body: "Slide the plant out. Brown or black roots that feel soft and mushy have root rot."
        },
        {
          title: "Decide whether to save it.",
          body: "Keep a rotting plant away from healthy ones. If most of the roots are gone, throw it out and take cuttings from healthy growth."
        },
        {
          title: "Water by need, not by the calendar.",
          body: "When the soil is dry two inches down, water until it runs out of the bottom, then empty the saucer."
        }
      ],
      note: "Lifting the pot is a good habit, because dry mix weighs much less than wet. A moisture meter can help, but Clemson Extension warns that they vary widely in accuracy. Use one to back up your finger, not to replace it."
    },
    {
      id: "poor-drainage",
      eyebrow: "Garden Beds",
      title: "How to test whether your soil drains",
      paragraphs: ["If a bed stays wet for days after rain, test it before you add anything. You need a shovel, water, and a ruler."],
      steps: [
        { title: "Dig a hole", body: "12 inches deep and 12 inches wide." },
        { title: "Fill it with water", body: "and let it soak in overnight." },
        { title: "Fill it again the next day", body: "and time how fast the water drops." },
        { title: "Read the result.", body: "All of the water should be gone within eight hours." }
      ],
      note: "Less than 1 inch an hour is too slow. The cause may be compacted soil, heavy clay, buried debris, or a high water table. To check for compaction, push a stiff wire into moist soil. It should go in about 12 inches without bending."
    },
    {
      id: "improve-drainage",
      eyebrow: "The Fix",
      title: "How to improve drainage in a garden bed",
      effort: { difficulty: "Moderate", time: "1 to 2 hours", cost: "$$" },
      bullets: [
        "Add compost. Mix it into the top 6 inches before planting, or spread 1 inch over the bed each year.",
        "Loosen packed soil with a garden fork. Push it in, rock it back and forth, then move 8 to 12 inches and repeat.",
        "Build a raised bed if the soil below is hopeless. It lifts roots above the slow-draining layer.",
        "Mulch, and keep off the bed when it's wet, so it doesn't pack down again.",
        "Or work with it. Choosing plants that tolerate wet feet is often the easiest answer."
      ],
      links: [
        { href: "/calculators/raised-bed-soil-calculator", label: "Work out how much soil a raised bed needs" },
        { href: "/calculators/compost-calculator", label: "Work out how much compost to buy" }
      ]
    },
    {
      id: "drainage-myths",
      eyebrow: "Avoid",
      title: "Fixes that don't work",
      bullets: [
        "Adding sand to clay. It can fill the gaps between particles and make drainage worse.",
        "Gypsum as a “clay buster.” The University of Maryland says it won't improve the structure of Maryland's soils.",
        "Gravel in the bottom of a pot. It slows water down instead of helping it out.",
        "Digging or tilling wet soil, which packs it tighter."
      ]
    }
  ],

  "brown-leaf-tips-and-edges": [
    {
      id: "check-the-watering",
      eyebrow: "Houseplants",
      title: "Rule out a watering problem first",
      paragraphs: [
        "Too little water and too much water can both brown the edges of leaves. Push a finger two inches into the soil. If it's bone dry, or the soil has pulled away from the pot, water it well. If it's been wet for days, let it dry out.",
        "If the watering looks right, the cause is probably salt or dry air. The brown part won't turn green again, so watch the new leaves to see whether a fix is working."
      ],
      links: [
        { href: "/diagnose/wilting#underwatering", label: "How to water a plant that got too dry" },
        { href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" }
      ]
    },
    {
      id: "salt-buildup",
      eyebrow: "The Fix",
      title: "How to flush salt out of a pot",
      effort: { difficulty: "Easy", time: "20 minutes", cost: "$" },
      steps: [
        { title: "Scrape off the crust.", body: "Lift it off the top of the soil and replace it with fresh potting mix." },
        { title: "Pour plenty of plain water through.", body: "Use a pot with a drainage hole, and let the water drain right through." },
        { title: "Empty the saucer.", body: "If the plant sits in that water, the salt goes back into the soil." },
        {
          title: "Feed less.",
          body: "Illinois Extension says most houseplants need fertilizer no more than once every 1 to 3 months, and only between March and September."
        },
        { title: "Repeat every 4 to 6 months.", body: "If the crust keeps coming back, repot in fresh mix and scrub the old pot." }
      ],
      note: "Some plants, including peace lilies, can react to the fluoride added to city water. If their tips keep browning, try rainwater."
    },
    {
      id: "low-humidity",
      eyebrow: "Dry Air",
      title: "How to raise humidity for houseplants",
      effort: { difficulty: "Easy", time: "15 minutes", cost: "$ to $$" },
      paragraphs: [
        "Most homes are too dry for tropical houseplants, especially in winter. Illinois Extension says many homes drop below 30 percent humidity then. Cacti and succulents are the exception, because they like it dry."
      ],
      bullets: [
        "Move the plant away from heating vents, radiators, and air conditioners first. It costs nothing.",
        "Group plants together. They raise the humidity around each other.",
        "Set the pot on a tray of pebbles and water, with the bottom of the pot above the water line.",
        "Run a small humidifier nearby in the heating season."
      ],
      note: "Misting isn't worth much. The effect is brief, and leaves that stay wet are more likely to get diseases.",
      products: ["humidifier"]
    },
    {
      id: "leaf-scorch",
      eyebrow: "Garden Plants",
      title: "How to stop leaf scorch outdoors",
      effort: { difficulty: "Easy", time: "30 minutes, then regular watering", cost: "$" },
      paragraphs: [
        "In the garden, brown leaf edges are called leaf scorch. The usual causes are a long dry spell or too much fertilizer. De-icing salt from a path or road can do it too."
      ],
      steps: [
        { title: "Water deeply.", body: "In hot, dry weather, vegetable plants need a deep soak at least once a week." },
        { title: "Mulch 2 to 4 inches deep.", body: "It slows drying and keeps the soil cooler. Leave a gap around the stems." },
        { title: "Measure before you feed.", body: "Work out the size of the bed and follow the label, so you don't put down too much." },
        {
          title: "Test the soil if you suspect salt.",
          body: "If a lab finds high salt, the University of Maryland suggests soaking the area with an inch of water, three to four times."
        }
      ],
      note: "Salt damage can show up late. Winter salt may not brown the leaves until hot, dry summer weather.",
      links: [{ href: "/calculators/mulch-calculator", label: "Work out how much mulch to buy" }]
    }
  ],

  wilting: [
    {
      id: "wet-or-dry",
      eyebrow: "The Basics",
      title: "Feel the soil before you water",
      paragraphs: [
        "A plant wilts when its roots can't send enough water to the leaves. Dry soil does this. So does soggy soil, because roots without air stop working. Watering the second kind makes it worse.",
        "Push a finger two inches down. If it's dry, follow the steps below. If it's wet, stop watering and use one of these guides instead."
      ],
      links: [
        { href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" },
        { href: "/diagnose/roots-growing-out-of-pot#root-bound", label: "How to tell if a plant is root-bound" }
      ]
    },
    {
      id: "underwatering",
      eyebrow: "Dry Soil",
      title: "How to water a plant that got too dry",
      effort: { difficulty: "Easy", time: "15 to 30 minutes", cost: "$" },
      steps: [
        { title: "Water now.", body: "Morning is the best time in general, but don't make a wilting plant wait for it." },
        { title: "Go slowly, at the base.", body: "Let the water soak in instead of running off. Roots need the water, not the leaves." },
        { title: "Fill a pot until it drains.", body: "Keep going until water comes out of the bottom, then empty the saucer." },
        {
          title: "Soak a pot that won't take water.",
          body: "Very dry mix shrinks from the sides, and water runs straight past it. Stand the pot in a tub of water for 20 to 30 minutes."
        },
        { title: "Then water by feel.", body: "In a garden bed, water when the soil is dry two inches down. In a pot, check the top 1 to 2 inches." }
      ],
      note: "Outdoor pots dry out fastest. In hot, windy weather, a small one may need water once or twice a day.",
      links: [{ href: "/systems/container-watering-system", label: "How to keep pots watered" }]
    },
    {
      id: "how-much-water",
      eyebrow: "Garden Beds",
      title: "How much water a garden bed needs",
      bullets: [
        "Aim for about 1 inch of water a week, counting rain. That's 62 gallons for every 100 square feet.",
        "Clay and rich soils hold water well, so one deep watering a week is fine.",
        "Sandy soil drains fast. Give it half an inch twice a week instead.",
        "Mulch slows drying, so you may need to water less often."
      ],
      links: [
        { href: "/calculators/drip-irrigation-planner", label: "Plan a drip line for your beds" },
        { href: "/calculators/mulch-calculator", label: "Work out how much mulch to buy" }
      ]
    },
    {
      id: "wilt-diseases-and-borers",
      eyebrow: "Garden Wilts",
      title: "When a garden plant keeps wilting in moist soil",
      table: {
        headers: ["Problem", "How to tell", "What to do"],
        rows: [
          [
            "Bacterial wilt (cucumbers, squash)",
            "Single leaves wilt first, then whole stems. They may recover at night, then wilt again and die.",
            "Cucumber beetles spread it. Control them early, and grow resistant varieties next time."
          ],
          [
            "Squash vine borer",
            "A hole near the base of the stem, with small piles of sawdust-like droppings.",
            "Cover young plants with mesh, and take it off when they bloom."
          ],
          [
            "Fusarium wilt (tomatoes)",
            "Lower leaves turn yellow, then brown. The inside of the stem is stained brown.",
            "Choose a resistant variety next year."
          ]
        ]
      },
      links: [{ href: "/diagnose/holes-in-leaves#netting", label: "How to cover plants with insect mesh" }]
    }
  ],

  "yellow-leaves": [
    {
      id: "check-the-soil-first",
      eyebrow: "Before You Feed It",
      title: "Check the soil before you reach for fertilizer",
      paragraphs: [
        "Wet soil turns leaves yellow too, and feeding won't help. The University of Maryland says overwatering is the number one reason indoor plants fail. If the soil is still wet several days after watering, start there.",
        "If the soil is fine, look at which leaves changed first. Older leaves point to nitrogen. New leaves point to iron or manganese."
      ],
      links: [
        { href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" },
        { href: "/diagnose/stippled-or-webbed-leaves", label: "What tiny pale dots on leaves mean" }
      ]
    },
    {
      id: "nitrogen-deficiency",
      eyebrow: "Older Leaves",
      title: "How to fix low nitrogen",
      effort: { difficulty: "Easy", time: "15 minutes", cost: "$" },
      paragraphs: [
        "Plants short of nitrogen turn evenly pale green to yellow, starting with the oldest leaves. They grow slowly, and new leaves are small.",
        "It's common in pots, because regular watering washes nutrients out. In the garden, it often shows up in early spring, when cold soil releases nutrients slowly."
      ],
      steps: [
        { title: "Rule out wet soil.", body: "Damaged roots can't take up nutrients, however much you feed." },
        { title: "Use a liquid or soluble fertilizer.", body: "It works faster than slow-release types. Apply it at the base of the plant." },
        { title: "Stick to the label.", body: "Too much can damage plants, and extra nitrogen gives you leaves instead of fruit." },
        { title: "Mix in organic matter before you plant again.", body: "Compost is an easy choice." },
        { title: "Test the soil every three years.", body: "It shows what your garden is really short of." }
      ],
      links: [
        { href: "/calculators/compost-calculator", label: "Work out how much compost to buy" },
        { href: "/diagnose/plants-not-producing-fruit", label: "What too much nitrogen does to fruiting" }
      ]
    },
    {
      id: "iron-deficiency",
      eyebrow: "New Leaves",
      title: "Yellow leaves with green veins",
      effort: { difficulty: "Moderate", time: "15 minutes, plus about two weeks for a lab result", cost: "$ to $$" },
      paragraphs: [
        "This pattern is called iron chlorosis. Manganese shortage looks much the same. There's usually plenty of iron in the soil, but when the pH is too high, the plant can't use it.",
        "In vegetables, trouble usually starts above pH 7.0. Trees and shrubs can struggle above 6.5."
      ],
      steps: [
        { title: "Test the pH before you add anything.", body: "A lab report is more accurate than a home kit, and it tells you how much to apply." },
        { title: "Lower the pH if it's high.", body: "Sulfur and iron sulfate both make soil more acidic." },
        { title: "Look for concrete.", body: "Soil next to a foundation or path can be too alkaline. Moving the plant may be easier than treating the soil." },
        { title: "Check the roots.", body: "Waterlogged or damaged roots can cause the same yellowing, even when the pH is fine." }
      ],
      note: "If the yellow areas later turn into reddish-purple blotches, magnesium is the more likely shortage.",
      links: [{ href: "/tools/soil-test-kits", label: "How to test your soil" }]
    },
    {
      id: "yellow-houseplants",
      eyebrow: "Houseplants",
      title: "Other reasons a houseplant turns yellow",
      bullets: [
        "Too little light. Move it closer to a bright window.",
        "Too little fertilizer. Feed it while it's growing, in spring and summer.",
        "A pot packed with roots. The lower leaves often yellow first.",
        "Mites or insects. Check the undersides of the leaves.",
        "Letting the soil dry out for too long. This also hits the lower leaves first."
      ],
      note: "If the plant is yellow all over, slide it out of the pot. When most of the roots are dark, soft, and dead, Clemson Extension says it's better to throw the plant away.",
      links: [{ href: "/diagnose/roots-growing-out-of-pot", label: "When and how to repot" }]
    }
  ],

  "white-powder-on-leaves": [
    {
      id: "powdery-mildew",
      eyebrow: "The Basics",
      title: "What powdery mildew is",
      paragraphs: [
        "Powdery mildew is a fungus that grows on the surface of leaves and shoots, on one or both sides. It likes shade, humid air, and temperatures of 60° to 80°F. Unlike most fungi that attack plants, it doesn't need wet leaves to spread.",
        "On squash and zucchini, it usually starts on the older leaves in midsummer. It can spread quickly and kill the plant, so act early."
      ]
    },
    {
      id: "treat-powdery-mildew",
      eyebrow: "The Fix",
      title: "How to get rid of powdery mildew",
      effort: { difficulty: "Easy", time: "20 minutes, plus repeat sprays", cost: "$" },
      steps: [
        { title: "Cut off the worst leaves.", body: "Put them in the trash or a well-kept compost pile, so they don't spread spores." },
        {
          title: "Rinse shrubs and flowers in midmorning.",
          body: "Water washes spores off, and the leaves dry again quickly. UC IPM doesn't usually recommend this for vegetables, because it can lead to other problems."
        },
        { title: "Spray an oil if it's still mild to moderate.", body: "Horticultural oil and neem oil can both clear an early infection. Cover the whole plant." },
        { title: "Don't spray in heat or drought.", body: "Oils can injure plants above 90°F, or when the soil is dry." },
        { title: "Repeat as the label says.", body: "New leaves have no protection until you spray them." }
      ],
      note: "Sulfur prevents mildew, but it won't clear a leaf that already has it. It can also damage some squash and melons. Never use sulfur and oil within two weeks of each other.",
      links: [{ href: "/tools/neem-oil", label: "How to use neem oil safely" }]
    },
    {
      id: "improve-airflow",
      eyebrow: "Prevention",
      title: "How to stop it coming back",
      effort: { difficulty: "Easy", time: "30 to 60 minutes", cost: "$" },
      bullets: [
        "Grow resistant varieties. They're available for squash, cucumbers, roses, crape myrtle, and more.",
        "Plant in full sun, and leave enough space that plants aren't crowded.",
        "Thin crowded growth, and cut off suckers. The soft new shoots catch mildew easily.",
        "Go easy on nitrogen. It pushes out lush, soft growth that mildew likes.",
        "At the end of the season, prune out infected stems and clear away fallen leaves."
      ],
      links: [{ href: "/tools#bypass-pruners", label: "What to look for in pruners" }]
    }
  ],

  "curling-leaves": [
    {
      id: "aphids",
      eyebrow: "Most Common Pest",
      title: "How to confirm aphids",
      bullets: [
        "Look under the newest leaves and along soft stems. Aphids feed in tight groups.",
        "They're small and pear-shaped, with long legs. They can be green, yellow, brown, red, or black.",
        "Most have two tiny tubes sticking out at the back.",
        "They don't rush off when you disturb them. Leafhoppers and other similar insects do.",
        "The leaves may feel sticky, and ants may be walking up and down the stems."
      ],
      note: "A few aphids do little harm to an established plant. Act when leaves start to curl or yellow, or when the plant is a seedling."
    },
    {
      id: "treat-aphids",
      eyebrow: "The Fix",
      title: "How to get rid of aphids",
      effort: { difficulty: "Easy", time: "15 minutes, repeated", cost: "$" },
      steps: [
        { title: "Spray them off with water.", body: "Use a strong stream on sturdy plants, and aim at the undersides." },
        { title: "Cut out the curled leaves.", body: "Sprays can't reach aphids hidden inside them." },
        { title: "Keep ants away.", body: "Ants protect aphids from the insects that eat them." },
        {
          title: "Use soap or oil if they keep coming back.",
          body: "Insecticidal soap, horticultural oil, and neem oil only work on the aphids they touch, so cover them well. Don't spray in very hot weather or when the plant is dry."
        },
        {
          title: "Check twice a week.",
          body: "In warm weather, a newborn aphid can be having young of its own in seven or eight days."
        }
      ],
      note: "Leave lady beetles and lacewings alone, because their young eat aphids. Broad insecticides kill them too. Go easy on fertilizer as well, since aphids like soft new growth.",
      links: [
        { href: "/tools/neem-oil", label: "How to use neem oil safely" },
        { href: "/diagnose/sticky-residue-or-cottony-spots", label: "What the sticky residue is" }
      ]
    },
    {
      id: "tomato-leaf-roll",
      eyebrow: "Tomatoes",
      title: "Why tomato leaves roll up",
      paragraphs: [
        "It's very common in midsummer. The edges of the lower leaves roll upward until they touch, and the leaves turn firm and leathery. It's thought to be the plant's way of saving water.",
        "Rolled leaves stay rolled, even after the weather cools. It doesn't noticeably cut growth or harvest, so there's nothing to treat. Some varieties do it more than others, and heavy pruning can set it off."
      ]
    }
  ],

  "holes-in-leaves": [
    {
      id: "slugs",
      eyebrow: "Slugs and Snails",
      title: "How to stop slugs",
      bullets: [
        "Lay a board or damp newspaper on the soil. Check underneath in the morning and remove what you find.",
        "Pick them off by hand after dark.",
        "Clear away weeds, debris, and anything else they can hide under during the day.",
        "Let air and sun reach the soil. Thick mulch and constant damp suit slugs.",
        "If you need bait, choose one with iron phosphate. It's considered less toxic to pets. Follow the label."
      ]
    },
    {
      id: "flea-beetles",
      eyebrow: "Flea Beetles",
      title: "When flea beetles matter",
      paragraphs: [
        "They do the most damage in spring, to seedlings and new transplants. The University of Minnesota suggests treating seedlings once there are more than five beetles per plant. By summer, most plants are strong enough to cope."
      ],
      bullets: [
        "Cover seedlings with mesh or row cover from the day you plant.",
        "Plant as late as you reasonably can. Plants grow faster in warm soil and outgrow the damage.",
        "Sow radishes first as a decoy. Flea beetles go for the earliest, tallest crop.",
        "Clear old plants and weeds in fall, so the beetles have nowhere to spend the winter."
      ]
    },
    {
      id: "caterpillars",
      eyebrow: "Caterpillars",
      title: "How to deal with caterpillars",
      bullets: [
        "Pick them off and drop them in soapy water. This is enough for tomato hornworms, which show up from mid to late summer.",
        "On cabbage, broccoli, and cauliflower, check the center of the plant for droppings.",
        "For small caterpillars, use a product with Bt. They have to eat it, so coat the leaves well.",
        "Cover young plants with mesh, so moths can't lay eggs on them."
      ]
    },
    {
      id: "netting",
      eyebrow: "Prevention",
      title: "How to cover plants with insect netting",
      effort: { difficulty: "Easy", time: "30 minutes", cost: "$$" },
      steps: [
        {
          title: "Choose fine insect mesh.",
          body: "Bird netting has holes too wide to stop insects. Fabric row cover also works, but it can run 5° to 15°F hotter underneath, so mesh is better in summer."
        },
        { title: "Cover plants the day you set them out.", body: "Once pests are on the plant, a cover traps them inside." },
        { title: "Hold it up with hoops.", body: "Space them 2 to 4 feet apart. Fabric that rubs on leaves can damage them." },
        { title: "Seal every edge.", body: "Weigh it down with boards, sandbags, or soil." },
        {
          title: "Open it when plants need bees.",
          body: "Cucumbers and most squash need pollinators once they flower. Leafy greens and beans can stay covered."
        }
      ],
      note: "Look under the cover often. Some pests spend the winter in the soil, so don't cover a crop in a bed where it had the same pest last year.",
      products: ["garden-netting"]
    }
  ],

  "black-spot-on-leaves": [
    {
      id: "black-spot",
      eyebrow: "The Basics",
      title: "What black spot does to a rose",
      paragraphs: [
        "Black spot is a fungus. It starts on the lower leaves, which turn yellow and drop. Left alone, it works its way up until the rose is nearly bare.",
        "It needs moisture to spread. Splashing water carries it from leaf to leaf, and it can only get in when leaves stay wet for more than about seven hours. That's why the way you water matters so much."
      ]
    },
    {
      id: "treat-black-spot",
      eyebrow: "The Fix",
      title: "How to treat black spot on roses",
      effort: { difficulty: "Moderate", time: "30 to 45 minutes, plus sprays if you need them", cost: "$ to $$" },
      steps: [
        { title: "Remove spotted leaves, including fallen ones.", body: "Throw them away. The fungus survives the winter in old leaves and infected stems." },
        { title: "Replace the mulch.", body: "Rake out the old layer where leaves have dropped, and lay fresh mulch before new growth starts in spring." },
        { title: "Water in the morning, at the base.", body: "Leaves that get wet then have all day to dry." },
        { title: "Open the plant up.", body: "Prune so that air can move through, and don't plant roses close together." },
        { title: "Cut out infected canes.", body: "Do this in winter or early spring. Look for dark or reddish patches on the stems." },
        {
          title: "Spray if it comes back every year.",
          body: "The University of Maryland says most rose growers there need to spray every 7 to 14 days, from the first leaves in spring through fall."
        }
      ],
      links: [
        { href: "/tools#bypass-pruners", label: "What to look for in pruners" },
        { href: "/calculators/mulch-calculator", label: "Work out how much mulch to buy" }
      ]
    },
    {
      id: "which-spray",
      eyebrow: "Sprays",
      title: "Which spray to use for black spot",
      paragraphs: [
        "Sprays protect clean leaves. They don't clear the spots you can already see, so start early and pick a product that lists black spot on roses."
      ],
      bullets: [
        "UC IPM lists neem oil, potassium bicarbonate, sulfur, and chlorothalonil as preventive options.",
        "Neem oil is a fairly weak fungicide, according to Clemson Extension. Don't rely on it for a bad case.",
        "Clemson says to use copper on dormant plants, so it's a winter or early spring spray.",
        "Switch between types of fungicide, and spray before rain, not after."
      ],
      products: ["copper-fungicide"]
    },
    {
      id: "prevent-black-spot",
      eyebrow: "Prevention",
      title: "How to avoid black spot next year",
      bullets: [
        "Plant a resistant rose. Resistance varies by region, so ask what does well near you.",
        "Give roses at least 6 to 8 hours of full sun.",
        "Be careful with miniature roses. They catch it more easily than other types."
      ]
    },
    {
      id: "spots-on-tomatoes",
      eyebrow: "Not a Rose?",
      title: "Dark spots on tomato leaves",
      table: {
        headers: ["What you see", "Likely cause"],
        rows: [
          ["Small, round, gray spots with dark edges, on the lower leaves", "Septoria leaf spot"],
          ["Brown spots with rings like a target, often with a yellow edge", "Early blight"],
          ["Tiny dark spots, 1/8 inch or less, on yellowing leaves", "Bacterial spot or speck"]
        ]
      },
      note: "The care is similar for all three. Pick off spotted leaves, keep water off the foliage, and leave room for air between plants."
    }
  ],

  "leggy-stretched-growth": [
    {
      id: "insufficient-light",
      eyebrow: "The Basics",
      title: "Why plants get leggy",
      paragraphs: [
        "A plant that's short of light grows long, thin stems and leans toward the brightest spot. Leaves end up small, pale, and far apart. Fertilizer won't fix it, because the plant needs light.",
        "Windowsills are a common cause. They look bright to us, but UMN Extension says seedlings grown on them tend to be too tall, with thin, bent stems. Tomatoes, peppers, and cabbage-family plants are especially prone to it."
      ]
    },
    {
      id: "fix-leggy-seedlings",
      eyebrow: "Seedlings",
      title: "How to stop seedlings getting leggy",
      effort: { difficulty: "Easy", time: "15 minutes to set up", cost: "$$" },
      steps: [
        { title: "Put them under a light.", body: "Any LED or fluorescent fixture works better than a window alone." },
        { title: "Hang it close.", body: "Keep it 2 to 4 inches above the tops of the plants. Distance is the most common mistake." },
        { title: "Raise it as they grow.", body: "Check every few days, so the gap stays the same." },
        { title: "Run it 12 to 16 hours a day.", body: "Use a timer. Plants need some darkness, so don't leave it on all night." },
        {
          title: "Toughen them up before planting out.",
          body: "Start with a few hours in a sheltered, shady spot. Seedlings put straight into sun and wind can scorch or die."
        }
      ],
      links: [{ href: "/calculators/seed-starting-calculator", label: "Work out when to start your seeds" }]
    },
    {
      id: "fix-leggy-houseplants",
      eyebrow: "Houseplants",
      title: "How to fix a leggy houseplant",
      paragraphs: ["Match the plant to the window first. Light drops off fast as you move away from the glass."],
      table: {
        headers: ["Window", "Light level", "Plants that suit it"],
        rows: [
          ["North", "Low", "Snake plant, ZZ plant, peace lily, cast iron plant"],
          ["East or west", "Medium", "Rubber plant, dracaena, African violet"],
          ["South", "High", "Jade plant, croton, hoya"]
        ]
      },
      bullets: [
        "Move the plant closer to the window, or to a brighter one. Do it gradually, because sudden strong sun can burn leaves.",
        "Pinch or cut back long stems. On plants like pothos, that encourages fuller growth.",
        "If no window is bright enough, use a grow light. Keep it 12 to 24 inches from leafy houseplants, and 6 to 12 inches from flowering ones."
      ]
    },
    {
      id: "choosing-a-grow-light",
      eyebrow: "Equipment",
      title: "How to choose a grow light",
      bullets: [
        "Pick a white or balanced light. It suits most plants at any stage.",
        "LEDs last longer and use less energy than fluorescent tubes.",
        "Compare PPF if it's listed, which measures the light plants can use. Lumens only tell you how bright it looks to people.",
        "Make sure it covers the whole tray, and that you can raise and lower it."
      ],
      note: "You may not need one at all. A few plants in a big, unshaded south-facing window can do fine.",
      products: ["grow-lights"]
    }
  ],

  "small-flies-around-soil": [
    {
      id: "fungus-gnats",
      eyebrow: "Confirm It",
      title: "How to tell if they're fungus gnats",
      bullets: [
        "They look like tiny, dark mosquitoes, with thin legs and long antennae.",
        "They rest on the soil, the plant, and nearby windows, and gather around lamps.",
        "The young are clear to whitish worms with shiny black heads, living in the top of damp soil.",
        "To check for them, push a slice of raw potato into the soil, cut side down. The young gather under it."
      ],
      note: "Not sure which plant they're coming from? Cover each pot, or a suspect drain, with fine mesh for several days and see where flies collect. They breed in dirty drains too."
    },
    {
      id: "control-fungus-gnats",
      eyebrow: "The Fix",
      title: "How to get rid of fungus gnats",
      effort: { difficulty: "Easy", time: "10 minutes, then a few weeks to clear", cost: "$" },
      steps: [
        { title: "Let the soil dry out.", body: "The young die in dry soil, so this is the step that matters most. Let the surface dry between waterings." },
        { title: "Empty saucers and outer pots.", body: "Standing water keeps the mix damp from below." },
        { title: "Catch the adults.", body: "Put yellow sticky traps in the pots. Fewer adults means fewer eggs." },
        {
          title: "Treat the soil if they persist.",
          body: "Use a product with Bti, such as Mosquito Bits, and follow the label. UC IPM says it may need repeating about every five days."
        },
        { title: "Keep going for a few weeks.", body: "At 75°F, a new generation takes about 17 days, so one treatment won't catch them all." }
      ],
      note: "Check that the label says Bti, or “israelensis”. The Bt sold for caterpillars doesn't work on gnats.",
      links: [{ href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" }]
    },
    {
      id: "using-sticky-traps",
      eyebrow: "Equipment",
      title: "What sticky traps can and can't do",
      paragraphs: [
        "Traps catch flying adults and show you whether numbers are falling. They don't touch the young in the soil, so they won't solve the problem alone. Cut a trap into small squares and stand them on sticks in each pot."
      ],
      products: ["sticky-traps"]
    },
    {
      id: "are-fungus-gnats-harmful",
      eyebrow: "Should You Worry?",
      title: "Do fungus gnats hurt plants?",
      paragraphs: [
        "Mostly they're just annoying. The adults don't bite or damage plants, and a few in the soil do little harm.",
        "Large numbers are different. The young also chew roots, which can stunt seedlings and young plants. If a houseplant with gnats is wilting, check the roots before you water it."
      ]
    },
    {
      id: "prevent-fungus-gnats",
      eyebrow: "Prevention",
      title: "How to keep them away",
      bullets: [
        "Water when the soil is dry, not on a set day.",
        "Use fresh, pasteurized potting mix. Avoid mixes with half-rotted compost.",
        "Use pots that drain, and fix any leaks nearby.",
        "Clean drains that have a buildup of gunk."
      ]
    }
  ],

  "sudden-leaf-drop": [
    {
      id: "temperature-stress",
      eyebrow: "Temperature",
      title: "What temperature houseplants need",
      paragraphs: [
        "Most leafy houseplants grow best at 70° to 80°F in the day and 60° to 68°F at night. They cope with normal changes at home. Sudden swings are what cause trouble."
      ],
      bullets: [
        "Keep plants away from heating and cooling vents, radiators, and outside doors.",
        "Hold your hand where the plant sits when the heat or air conditioning is running. If you can feel the air moving, so can the plant.",
        "In winter, keep leaves off cold window glass."
      ]
    },
    {
      id: "help-it-recover",
      eyebrow: "The Fix",
      title: "How to help it recover",
      effort: { difficulty: "Easy", time: "10 minutes, then a few weeks of patience", cost: "$" },
      steps: [
        { title: "Fix the one thing that changed.", body: "Move it out of the draft, or correct the watering." },
        { title: "Then stop moving it.", body: "Each new spot means adjusting all over again." },
        { title: "Water by feel.", body: "A plant with fewer leaves uses less water, so check the soil first every time." },
        { title: "Give it bright, indirect light.", body: "Low light can cause leaf drop too." },
        { title: "Hold off on fertilizer.", body: "Feed it only once it's growing again." }
      ],
      note: "Leaf drop after a move should stop within about three weeks. If it doesn't, check the roots for rot, and look under the leaves for pests.",
      links: [
        { href: "/diagnose/wilting#underwatering", label: "How to water a plant that got too dry" },
        { href: "/diagnose/soil-staying-wet#overwatering", label: "How to fix an overwatered plant" },
        { href: "/diagnose/roots-growing-out-of-pot#how-to-repot", label: "How to repot a root-bound plant" }
      ]
    },
    {
      id: "figs",
      eyebrow: "Figs",
      title: "If it's a weeping fig or fiddle-leaf fig",
      paragraphs: [
        "Figs are known for this. Clemson Extension says weeping figs react to almost any stress by shedding leaves, including moving, repotting, drafts, low light, and too much or too little water.",
        "If the new spot is a good one, a weeping fig will settle, stop dropping leaves, and grow new ones. Fiddle-leaf figs want very bright, indirect light, no drafts, and a pot that drains well."
      ],
      links: [{ href: "/plants#fiddle-leaf-fig", label: "More fiddle-leaf fig problems" }]
    }
  ],

  "plants-not-producing-fruit": [
    {
      id: "blossom-drop",
      eyebrow: "Temperature",
      title: "When it's too hot or cold for fruit",
      paragraphs: [
        "Flowers that open and then fall off are called blossom drop. Temperature is a very common reason, because very high heat can kill pollen. Compare your recent weather with this table."
      ],
      table: {
        headers: ["Crop", "Too cold", "Too hot"],
        rows: [
          ["Tomatoes", "Below 55°F", "Above 95°F"],
          ["Peppers", "Nights below 60°F", "Nights above 75°F, or days above 95°F"],
          ["Eggplant", "Nights below 55°F", "–"],
          ["Beans", "–", "Above 85°F"]
        ]
      },
      note: "You don't need to do much about a hot spell. Healthy plants usually start setting fruit again in late summer and early fall."
    },
    {
      id: "improve-fruit-set",
      eyebrow: "The Fix",
      title: "How to get more flowers to set fruit",
      effort: { difficulty: "Easy", time: "A few minutes a day while plants bloom", cost: "$" },
      steps: [
        { title: "Keep the soil evenly moist.", body: "Long dry spells and soggy soil both cause flowers to drop." },
        { title: "Stop high-nitrogen fertilizer.", body: "It gives you leaves instead of fruit." },
        { title: "Shade tomatoes and peppers late in the day.", body: "Late afternoon shade helps them keep producing through summer heat." },
        { title: "Pick often.", body: "Plants slow down when ripe vegetables are left on them." },
        { title: "Don't spray insecticides on flowering plants.", body: "They can kill the bees that some crops depend on." }
      ],
      links: [{ href: "/diagnose/wilting#how-much-water", label: "How much water a garden bed needs" }]
    },
    {
      id: "squash-and-cucumbers",
      eyebrow: "Squash and Cucumbers",
      title: "Why squash flowers fall off",
      paragraphs: [
        "These plants have separate male and female flowers. A female flower has a tiny fruit behind the petals. A male flower sits on a thin, plain stem.",
        "Male flowers often open a week or two before any females, then drop. That's normal. After that, bees have to carry pollen between them. Each flower opens for about a day, so cool, rainy weather can mean no fruit."
      ],
      steps: [
        { title: "Check that both kinds are open.", body: "If you only see male flowers, wait." },
        { title: "Pollinate by hand if bees are scarce.", body: "Pick an open male flower and touch its center to the center of an open female flower." },
        { title: "Take covers off when plants flower.", body: "Bees can't get through mesh or row cover." }
      ],
      note: "Small fruits that shrivel, or fruits that are badly misshapen, are also signs of poor pollination."
    },
    {
      id: "all-leaves-no-flowers",
      eyebrow: "No Flowers",
      title: "Lots of leaves but no flowers",
      bullets: [
        "Too much nitrogen. Stop feeding, and choose a tomato or bloom fertilizer next time.",
        "Too much shade. Tomatoes, peppers, and eggplants need at least 6 to 8 hours of sun a day.",
        "A plant that's short of food instead looks pale and grows slowly."
      ],
      links: [{ href: "/diagnose/yellow-leaves#nitrogen-deficiency", label: "How to fix low nitrogen" }]
    }
  ],

  "blossom-end-rot": [
    {
      id: "what-causes-it",
      eyebrow: "The Basics",
      title: "What causes blossom end rot",
      paragraphs: [
        "The growing fruit isn't getting enough calcium. That doesn't mean your soil is short of it. When the soil swings between dry and wet, the plant has a harder time taking calcium up.",
        "It often hits the first fruits of the season, and big plum or paste tomatoes and long peppers get it most. Cherry tomatoes rarely do. Eggplant, squash, pumpkin, and watermelon can get it too."
      ],
      bullets: [
        "Uneven or shallow watering, or drought.",
        "Too much nitrogen, which makes plants grow too fast.",
        "Low soil pH.",
        "Damaged roots, often from hoeing too close to the plant."
      ]
    },
    {
      id: "water-consistently",
      eyebrow: "The Fix",
      title: "How to stop blossom end rot",
      effort: { difficulty: "Easy", time: "15 minutes, then steady watering", cost: "$" },
      steps: [
        { title: "Pick off the affected fruit.", body: "They won't recover, and removing them lets the plant feed the healthy ones." },
        {
          title: "Water deeply and regularly.",
          body: "Soak the soil at least once a week if it doesn't rain. The University of Maryland says a full-grown tomato plant may need 2 to 3 gallons a week."
        },
        { title: "Mulch.", body: "It holds moisture in between waterings." },
        { title: "Stop high-nitrogen fertilizer.", body: "Avoid urea in particular." },
        { title: "Don't dig near the plant.", body: "Stay at least a foot from the stem, so you don't cut roots." }
      ],
      note: "Don't pull the plant out. Fruit that grows later in the season can be fine.",
      links: [
        { href: "/calculators/drip-irrigation-planner", label: "Plan a drip line for steady watering" },
        { href: "/calculators/mulch-calculator", label: "Work out how much mulch to buy" }
      ]
    },
    {
      id: "calcium-products",
      eyebrow: "Before You Buy",
      title: "Do calcium sprays and Epsom salt help?",
      bullets: [
        "Calcium sprays may give temporary relief. Steady watering is the real fix if your soil has enough calcium.",
        "Skip Epsom salt. It adds magnesium, and too much magnesium leaves less calcium for the plant.",
        "Test your soil before adding calcium. It tells you whether you're short of it, and what your pH is."
      ],
      links: [{ href: "/tools/soil-test-kits", label: "How to test your soil" }]
    },
    {
      id: "prevent-blossom-end-rot",
      eyebrow: "Next Year",
      title: "How to prevent it next season",
      bullets: [
        "Aim for a soil pH of 6.3 to 6.8.",
        "Mix a quarter cup of gypsum into each planting hole. It adds calcium without changing the pH.",
        "Fertilize by your soil test, not by habit.",
        "If one variety gets it badly, grow a different one."
      ]
    }
  ]
};
