import type { Solution } from "@/lib/types";

export const solutions: Solution[] = [
  {
    slug: "correct-underwatering",
    name: "Correct underwatering",
    metaTitle: "How to Fix an Underwatered Plant",
    difficulty: "Easy",
    time: "15 minutes to assess, a few days to confirm",
    cost: "$",
    summary:
      "Most underwatering fixes are about watering more deeply and more consistently, not just more often.",
    steps: [
      "Water deeply enough to reach the full root zone rather than wetting only the surface.",
      "Check containers and sandy soil more often, since they dry out faster than garden beds.",
      "Add mulch or shift to drip irrigation if the plant dries out again within a day or two."
    ],
    requiredTools: ["soil-moisture-meters", "hose-timers"],
    helpsWith: ["wilting", "curling-leaves"],
    sources: ["src-umn-watering-vegetables", "src-umd-drought-indoor"]
  },
  {
    slug: "correct-overwatering",
    name: "Correct overwatering",
    metaTitle: "How to Fix an Overwatered Plant",
    difficulty: "Easy",
    time: "20 minutes to assess, several days to confirm",
    cost: "$",
    summary:
      "Start by changing watering frequency before buying anything else. Most overwatering fixes are about timing and drainage.",
    steps: [
      "Pause watering until the top layer of soil dries to an appropriate depth for the plant.",
      "Check whether the container or bed can actually drain.",
      "Resume watering deeply but less often once the soil profile improves."
    ],
    requiredTools: ["soil-moisture-meters"],
    helpsWith: ["yellow-leaves", "wilting", "soil-staying-wet"],
    sources: ["src-umd-overwatered", "src-clemson-indoor-watering"]
  },
  {
    slug: "improve-soil-drainage",
    name: "Improve soil drainage",
    metaTitle: "How to Improve Soil Drainage in a Garden Bed",
    difficulty: "Moderate",
    time: "1 to 2 hours",
    cost: "$$",
    summary:
      "Drainage problems usually need a physical fix such as better soil structure, better bed design, or a different watering method.",
    steps: [
      "Loosen compacted areas and clear blocked drainage paths.",
      "Add suitable organic matter where it improves structure rather than creating a perched layer.",
      "Switch to slower, more controlled watering if runoff or saturation is recurring."
    ],
    requiredTools: ["raised-bed-tools"],
    helpsWith: ["soil-staying-wet", "yellow-leaves"],
    sources: ["src-umd-soil-drainage"]
  },
  {
    slug: "install-drip-irrigation",
    name: "Install drip irrigation",
    metaTitle: "How to Install Drip Irrigation in a Garden Bed",
    difficulty: "Easy",
    time: "2 hours",
    cost: "$$",
    summary:
      "Drip irrigation helps prevent both drought stress and constant wet foliage by delivering water more consistently at the soil line.",
    steps: [
      "Map each bed or container run before buying parts.",
      "Use a pressure regulator and timer suited to the water source.",
      "Test emitter placement before covering lines with mulch."
    ],
    requiredTools: ["hose-timers", "drip-irrigation-kits"],
    helpsWith: ["wilting", "soil-staying-wet"],
    sources: ["src-clemson-drip", "src-umd-drip"]
  },
  {
    slug: "improve-airflow",
    name: "Improve airflow",
    metaTitle: "How to Improve Airflow Around Plants",
    difficulty: "Easy",
    time: "30 to 60 minutes",
    cost: "$",
    summary:
      "Crowded growth traps humidity and makes some fungal and pest problems harder to manage.",
    steps: [
      "Thin dense growth where leaves are touching constantly.",
      "Prune damaged or heavily infected material first.",
      "Adjust spacing or support systems for better long-term airflow."
    ],
    requiredTools: ["bypass-pruners"],
    helpsWith: ["white-powder-on-leaves", "curling-leaves", "black-spot-on-leaves"],
    sources: ["src-uc-mildew-ornamentals", "src-uc-black-spot"]
  },
  {
    slug: "spray-neem-oil",
    name: "Spray neem oil",
    metaTitle: "How to Use Neem Oil on Plants",
    difficulty: "Easy",
    time: "20 minutes plus repeat applications",
    cost: "$",
    summary:
      "Neem oil can help with mild powdery mildew or aphid pressure, but it works best after airflow and spacing are already fixed, not instead of fixing them.",
    steps: [
      "Improve airflow and remove heavily affected growth first.",
      "Dilute and apply according to the label, covering both sides of the leaves.",
      "Reapply on the label's schedule and avoid spraying in full sun or near bloom time when pollinators are active."
    ],
    requiredTools: ["neem-oil"],
    helpsWith: ["white-powder-on-leaves", "holes-in-leaves", "curling-leaves", "black-spot-on-leaves"],
    sources: ["src-uc-mildew-vegetables", "src-uc-aphids"]
  },
  {
    slug: "test-garden-soil",
    name: "Test garden soil",
    metaTitle: "How to Test Your Garden Soil",
    difficulty: "Easy",
    time: "15 minutes plus lab turnaround if used",
    cost: "$ to $$",
    summary:
      "A soil test helps separate nutrient guesses from actual nutrient problems.",
    steps: [
      "Take 10 to 12 small samples from around the bed, 6 to 8 inches deep, and mix them together.",
      "Test in spring before planting, or in fall after harvest.",
      "Use the results to guide future amendments instead of reacting to one symptom."
    ],
    requiredTools: ["raised-bed-tools", "soil-test-kits"],
    helpsWith: ["yellow-leaves", "plants-not-producing-fruit"],
    sources: ["src-umd-soil-testing", "src-umn-soil-testing"]
  },
  {
    slug: "mulch-a-garden-bed",
    name: "Mulch a garden bed",
    metaTitle: "How to Mulch a Garden Bed",
    difficulty: "Easy",
    time: "1 hour",
    cost: "$$",
    summary:
      "Mulch moderates soil temperature and moisture swings, which can reduce stress-related symptoms.",
    steps: [
      "Pull mulch back slightly from stems and crowns.",
      "Apply an even layer without smothering small plants.",
      "Refresh only as needed rather than piling it up continuously."
    ],
    requiredTools: ["raised-bed-tools"],
    helpsWith: ["wilting"],
    sources: ["src-umn-mulching"]
  },
  {
    slug: "protect-plants-with-netting",
    name: "Protect plants with netting",
    metaTitle: "How to Protect Plants with Garden Netting",
    difficulty: "Easy",
    time: "30 minutes",
    cost: "$$",
    summary:
      "Fine insect mesh can keep many chewing pests off a crop, as long as it goes on early, sits on a frame, and is sealed at the edges.",
    steps: [
      "Choose fine insect mesh for insects. Bird netting has holes too wide to stop them.",
      "Cover the crop soon after planting, over hoops or a frame so the mesh does not rub the leaves.",
      "Secure the edges well enough to keep pests from slipping underneath.",
      "Remove or adjust as plants flower if pollinator access is needed."
    ],
    requiredTools: ["garden-netting"],
    helpsWith: ["holes-in-leaves"],
    sources: ["src-umd-row-cover"]
  },
  {
    slug: "improve-pollination-and-fruit-set",
    name: "Improve pollination and fruit set",
    metaTitle: "How to Stop Blossom Drop and Get More Fruit",
    difficulty: "Easy",
    time: "Ongoing during bloom",
    cost: "$",
    summary:
      "Small changes during bloom can reduce blossom drop and improve how many flowers actually turn into fruit.",
    steps: [
      "Keep watering consistent during flowering instead of letting the plant dry out between waterings.",
      "Avoid high-nitrogen fertilizer once flowering starts, since it favors leafy growth over fruit set.",
      "Hand-pollinate or gently shake flowering stems in the morning if pollinator activity is low."
    ],
    requiredTools: ["soil-moisture-meters"],
    helpsWith: ["plants-not-producing-fruit"],
    sources: ["src-umd-fruit-set"]
  },
  {
    slug: "water-consistently-during-fruiting",
    name: "Water consistently during fruiting",
    metaTitle: "How to Prevent Blossom End Rot",
    difficulty: "Easy",
    time: "Ongoing during fruit development",
    cost: "$",
    summary:
      "Blossom end rot usually responds to steadier watering rather than added calcium, since the underlying problem is delivery, not supply.",
    steps: [
      "Water on a regular schedule instead of letting the soil swing between bone dry and soaked.",
      "Mulch to buffer soil moisture, especially in containers and raised beds.",
      "Hold off on calcium sprays until a soil test confirms an actual deficiency rather than a watering problem."
    ],
    requiredTools: ["soil-moisture-meters", "drip-irrigation-kits"],
    helpsWith: ["blossom-end-rot"],
    sources: ["src-umd-blossom-end-rot", "src-umn-tomato-disorders"]
  },
  {
    slug: "reduce-leaf-scorch",
    name: "Reduce leaf scorch",
    metaTitle: "How to Prevent Leaf Scorch",
    difficulty: "Easy",
    time: "20 minutes to assess, ongoing to prevent",
    cost: "$",
    summary:
      "Scorched tissue will not turn green again, so the goal is preventing more of it rather than reversing existing damage.",
    steps: [
      "Water deeply during heat or wind events instead of skipping a scheduled watering.",
      "Mulch to reduce soil temperature swings and moisture loss.",
      "Cut back on fertilizer for a season if recent heavy feeding lines up with when scorch appeared."
    ],
    requiredTools: ["soil-moisture-meters", "raised-bed-tools"],
    helpsWith: ["brown-leaf-tips-and-edges"],
    sources: ["src-umd-wilting", "src-umd-fertilizer-salt", "src-umn-mulching"]
  },
  {
    slug: "remove-and-treat-black-spot",
    name: "Remove and treat black spot",
    metaTitle: "How to Treat Black Spot on Roses",
    difficulty: "Moderate",
    time: "30 to 45 minutes, plus a seasonal spray schedule",
    cost: "$$",
    summary:
      "Sanitation matters as much as any spray, since black spot spores overwinter in fallen leaves and reinfect the plant the following season.",
    steps: [
      "Remove and dispose of infected leaves, including any that have already dropped, rather than composting them.",
      "If the disease keeps returning, use a fungicide labeled for black spot on roses, starting as the first leaves emerge in spring and following the label schedule.",
      "Water at the base of the plant instead of overhead to keep foliage drier."
    ],
    requiredTools: ["bypass-pruners", "copper-fungicide"],
    helpsWith: ["black-spot-on-leaves"],
    sources: ["src-umd-black-spot", "src-clemson-rose-diseases"]
  },
  {
    slug: "add-supplemental-light",
    name: "Add supplemental light",
    metaTitle: "How to Fix Leggy Plants with a Grow Light",
    difficulty: "Easy",
    time: "15 minutes to set up",
    cost: "$$",
    summary:
      "A basic grow light positioned close to the plant fixes legginess more reliably than moving a tray to a slightly brighter windowsill.",
    steps: [
      "Position a full-spectrum light a few inches above the seedlings or affected plant.",
      "Run the light for 12 to 16 hours a day rather than leaving it on constantly.",
      "Raise the light as plants grow to keep the distance consistent."
    ],
    requiredTools: ["grow-lights"],
    helpsWith: ["leggy-stretched-growth"],
    sources: ["src-umn-seed-starting", "src-umn-lighting"]
  },
  {
    slug: "increase-humidity",
    name: "Increase humidity",
    metaTitle: "How to Increase Humidity for Houseplants",
    difficulty: "Easy",
    time: "15 minutes to set up",
    cost: "$$",
    summary:
      "A small humidifier or grouping plants together is a better bet than misting, which may not raise humidity in any useful way.",
    steps: [
      "Group humidity-loving plants together, since they raise the local humidity around each other.",
      "Run a small humidifier near the plant, especially during heating season.",
      "Avoid placing the plant directly next to a heating vent or drafty window."
    ],
    requiredTools: ["humidifier"],
    helpsWith: ["brown-leaf-tips-and-edges"],
    sources: ["src-umd-temperature-humidity"]
  },
  {
    slug: "repot-a-root-bound-plant",
    name: "Repot a root-bound plant",
    metaTitle: "How to Repot a Root-Bound Plant",
    difficulty: "Moderate",
    time: "20 to 30 minutes",
    cost: "$",
    summary:
      "Moving up one pot size, not several, gives the roots room to grow without leaving so much extra soil that it stays wet too long.",
    steps: [
      "Choose a new pot only 1 to 2 inches larger in diameter than the current one.",
      "Gently loosen circling roots around the outside of the root ball before repotting.",
      "Water thoroughly after repotting, then wait until the top of the soil dries before watering again."
    ],
    requiredTools: [],
    helpsWith: ["roots-growing-out-of-pot"],
    sources: ["src-clemson-repotting", "src-umd-repotting"]
  },
  {
    slug: "treat-spider-mites",
    name: "Treat spider mites",
    metaTitle: "How to Get Rid of Spider Mites on Plants",
    difficulty: "Easy",
    time: "20 minutes plus repeat applications",
    cost: "$",
    summary:
      "Knocking mites off with water comes first. Keeping the plant properly watered also matters, since drought-stressed plants tolerate mites poorly.",
    steps: [
      "Rinse the plant well, especially the undersides of leaves, to knock down the population before spraying.",
      "Apply neem oil or a similar treatment, covering the undersides of leaves where mites concentrate.",
      "Reapply on the label's schedule and isolate the plant from others until the infestation clears."
    ],
    requiredTools: ["neem-oil"],
    helpsWith: ["stippled-or-webbed-leaves"],
    sources: ["src-uc-spider-mites", "src-umd-mites", "src-clemson-houseplant-insects"]
  },
  {
    slug: "control-fungus-gnats",
    name: "Control fungus gnats",
    metaTitle: "How to Get Rid of Fungus Gnats in Houseplants",
    difficulty: "Easy",
    time: "10 minutes, plus a few weeks to fully clear",
    cost: "$",
    summary:
      "Fungus gnats breed in wet soil, so drying out the top layer between waterings matters more than any trap.",
    steps: [
      "Let the top inch or two of soil dry out completely between waterings.",
      "Set out yellow sticky traps to catch adults and track whether the population is dropping.",
      "Avoid letting water sit in a saucer under the pot."
    ],
    requiredTools: ["sticky-traps"],
    helpsWith: ["small-flies-around-soil"],
    sources: ["src-umd-fungus-gnats", "src-uc-fungus-gnats"]
  },
  {
    slug: "treat-mealybugs-and-scale",
    name: "Treat mealybugs and scale",
    metaTitle: "How to Get Rid of Mealybugs and Scale",
    difficulty: "Moderate",
    time: "20 minutes plus repeat treatment",
    cost: "$",
    summary:
      "Manually removing what you can see first makes any spray treatment far more effective against these pests.",
    steps: [
      "Wipe off visible mealybugs or scale with a cotton swab dipped in rubbing alcohol.",
      "Apply neem oil to the whole plant, including stems and leaf joints, after manual removal.",
      "Isolate the plant and recheck weekly, since both pests often need more than one treatment."
    ],
    requiredTools: ["neem-oil"],
    helpsWith: ["sticky-residue-or-cottony-spots"],
    sources: ["src-uc-mealybugs", "src-clemson-houseplant-insects"]
  },
  {
    slug: "stabilize-temperature-and-location",
    name: "Stabilize temperature and location",
    metaTitle: "How to Stop Sudden Leaf Drop in Houseplants",
    difficulty: "Easy",
    time: "10 minutes",
    cost: "$",
    summary:
      "Most sudden leaf drop stops once the plant is moved away from the specific stress that caused it, without needing any product.",
    steps: [
      "Move the plant away from drafty windows, exterior doors, and heating or cooling vents.",
      "Avoid moving the plant again immediately afterward; give it a few weeks to settle before relocating further.",
      "Keep watering consistent while the plant recovers, since added stress can slow recovery."
    ],
    requiredTools: [],
    helpsWith: ["sudden-leaf-drop"],
    sources: ["src-umd-temperature-humidity", "src-clemson-houseplant-disorders"]
  }
];
