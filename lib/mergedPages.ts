/**
 * Pages that were merged into a fuller guide. Old path -> new path.
 *
 * next.config.ts turns this into permanent redirects, and contentHref() keeps
 * internal links pointing straight at the new page. Keep this file free of
 * "@/" imports so next.config.ts can load it.
 *
 * A "#section" must match an id on the new page: a guide section, a product
 * card (its tool slug), or a plant.
 */
export const mergedPages: Record<string, string> = {
  "/causes/spider-mites": "/diagnose/stippled-or-webbed-leaves#spider-mites",
  "/solutions/treat-spider-mites": "/diagnose/stippled-or-webbed-leaves#treat-spider-mites",

  "/causes/mealybugs-or-scale": "/diagnose/sticky-residue-or-cottony-spots#mealybugs-or-scale",
  "/solutions/treat-mealybugs-and-scale": "/diagnose/sticky-residue-or-cottony-spots#treat-mealybugs-and-scale",

  "/causes/root-bound": "/diagnose/roots-growing-out-of-pot#root-bound",
  "/solutions/repot-a-root-bound-plant": "/diagnose/roots-growing-out-of-pot#how-to-repot",

  "/causes/overwatering": "/diagnose/soil-staying-wet#overwatering",
  "/solutions/correct-overwatering": "/diagnose/soil-staying-wet#overwatering",
  "/causes/poor-drainage": "/diagnose/soil-staying-wet#poor-drainage",
  "/solutions/improve-soil-drainage": "/diagnose/soil-staying-wet#improve-drainage",

  "/causes/underwatering": "/diagnose/wilting#underwatering",
  "/solutions/correct-underwatering": "/diagnose/wilting#underwatering",

  "/causes/nitrogen-deficiency": "/diagnose/yellow-leaves#nitrogen-deficiency",
  "/causes/iron-deficiency": "/diagnose/yellow-leaves#iron-deficiency",

  "/causes/powdery-mildew": "/diagnose/white-powder-on-leaves#powdery-mildew",
  "/solutions/improve-airflow": "/diagnose/white-powder-on-leaves#improve-airflow",

  "/causes/aphids": "/diagnose/curling-leaves#aphids",

  "/solutions/protect-plants-with-netting": "/diagnose/holes-in-leaves#netting",
  "/tools/garden-netting": "/diagnose/holes-in-leaves#garden-netting",

  "/causes/black-spot": "/diagnose/black-spot-on-leaves#black-spot",
  "/solutions/remove-and-treat-black-spot": "/diagnose/black-spot-on-leaves#treat-black-spot",
  "/tools/copper-fungicide": "/diagnose/black-spot-on-leaves#copper-fungicide",

  "/causes/leaf-scorch": "/diagnose/brown-leaf-tips-and-edges#leaf-scorch",
  "/solutions/reduce-leaf-scorch": "/diagnose/brown-leaf-tips-and-edges#leaf-scorch",
  "/causes/low-humidity": "/diagnose/brown-leaf-tips-and-edges#low-humidity",
  "/solutions/increase-humidity": "/diagnose/brown-leaf-tips-and-edges#low-humidity",
  "/tools/humidifier": "/diagnose/brown-leaf-tips-and-edges#humidifier",

  "/causes/insufficient-light": "/diagnose/leggy-stretched-growth#insufficient-light",
  "/solutions/add-supplemental-light": "/diagnose/leggy-stretched-growth#choosing-a-grow-light",
  "/tools/grow-lights": "/diagnose/leggy-stretched-growth#grow-lights",

  "/causes/fungus-gnats": "/diagnose/small-flies-around-soil#fungus-gnats",
  "/solutions/control-fungus-gnats": "/diagnose/small-flies-around-soil#control-fungus-gnats",
  "/tools/sticky-traps": "/diagnose/small-flies-around-soil#sticky-traps",

  "/causes/temperature-stress": "/diagnose/sudden-leaf-drop#temperature-stress",
  "/solutions/stabilize-temperature-and-location": "/diagnose/sudden-leaf-drop#help-it-recover",

  "/causes/blossom-drop": "/diagnose/plants-not-producing-fruit#blossom-drop",
  "/solutions/improve-pollination-and-fruit-set": "/diagnose/plants-not-producing-fruit#improve-fruit-set",

  "/causes/calcium-uptake-disruption": "/diagnose/blossom-end-rot#what-causes-it",
  "/solutions/water-consistently-during-fruiting": "/diagnose/blossom-end-rot#water-consistently",

  "/solutions/spray-neem-oil": "/tools/neem-oil#how-to-use-neem-oil",
  "/solutions/test-garden-soil": "/tools/soil-test-kits#how-to-test-soil",
  "/solutions/install-drip-irrigation": "/tools/drip-irrigation-kits#how-to-install-drip",
  "/tools/bypass-pruners": "/tools#bypass-pruners",
  "/tools/raised-bed-tools": "/tools#raised-bed-tools",

  "/solutions/mulch-a-garden-bed": "/calculators/mulch-calculator#how-to-mulch",
  "/systems/planning-a-garden-irrigation-system": "/calculators/drip-irrigation-planner#plan-the-system",

  "/systems/drip-irrigation-for-one-raised-bed": "/systems/raised-bed-watering#drip-for-one-bed",
  "/tools/hose-timers": "/systems/raised-bed-watering#hose-timers",
  "/systems/vacation-watering": "/systems/container-watering-system#vacation-watering",
  "/systems": "/systems/raised-bed-watering",

  "/plants/tomatoes": "/plants#tomatoes",
  "/plants/peppers": "/plants#peppers",
  "/plants/cucumbers": "/plants#cucumbers",
  "/plants/zucchini": "/plants#zucchini",
  "/plants/roses": "/plants#roses",
  "/plants/hydrangeas": "/plants#hydrangeas",
  "/plants/pothos": "/plants#pothos",
  "/plants/snake-plant": "/plants#snake-plant",
  "/plants/peace-lily": "/plants#peace-lily",
  "/plants/fiddle-leaf-fig": "/plants#fiddle-leaf-fig",
  "/plants/succulents-and-cacti": "/plants#succulents-and-cacti",

  "/causes": "/diagnose",
  "/solutions": "/diagnose"
};

export function isMerged(path: string): boolean {
  return path in mergedPages;
}

/** The address to link to: the new page if this one was merged, otherwise the path itself. */
export function contentHref(path: string): string {
  return mergedPages[path] ?? path;
}
