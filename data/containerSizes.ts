/** Smallest pot for each vegetable, in gallons, from the University of Maryland. */
export const vegetablePotSizes: Array<{ name: string; gallons: number }> = [
  { name: "Leaf lettuce", gallons: 0.5 },
  { name: "Beets", gallons: 0.5 },
  { name: "Bush beans", gallons: 2 },
  { name: "Carrots", gallons: 2 },
  { name: "Swiss chard", gallons: 2 },
  { name: "Cherry tomatoes", gallons: 2 },
  { name: "Cabbage", gallons: 5 },
  { name: "Cucumbers", gallons: 5 },
  { name: "Eggplant", gallons: 5 },
  { name: "Peppers", gallons: 5 },
  { name: "Standard tomatoes", gallons: 5 },
  { name: "Summer squash", gallons: 10 }
];

/** What each nursery pot class may hold, in cubic inches, from the American Standard for Nursery Stock (2025). */
export const nurseryPots: Array<{ name: string; min: number; max: number }> = [
  { name: "4-inch or quart", min: 31, max: 63 },
  { name: "#1", min: 152, max: 251 },
  { name: "#2", min: 320, max: 474 },
  { name: "#3", min: 628, max: 742 },
  { name: "#5", min: 785, max: 1242 },
  { name: "#7", min: 1337, max: 1790 },
  { name: "#10", min: 2080, max: 2646 },
  { name: "#15", min: 2768, max: 3696 }
];

/** Common potting mix bags, in US dry quarts. */
export const pottingMixBags = [8, 16, 25, 50];
