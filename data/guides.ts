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
  ]
};
