/** Raised bed recipes. `share` is each ingredient's part of the total volume. */
export type SoilMix = {
  slug: string;
  name: string;
  bestFor: string;
  parts: Array<{ name: string; share: number; pack: string; packCubicFeet: number }>;
};

const COMPOST = { name: "Compost", pack: "1 cu ft bag", packCubicFeet: 1 };

export const soilMixes: SoilMix[] = [
  {
    slug: "topsoil-compost",
    name: "Topsoil and compost",
    bestFor: "Beds that sit on open ground. You can buy topsoil in bulk, which usually costs much less than bags.",
    parts: [
      { name: "Topsoil", share: 2 / 3, pack: "cubic yards", packCubicFeet: 27 },
      { ...COMPOST, share: 1 / 3 }
    ]
  },
  {
    slug: "mels-mix",
    name: "Mel's Mix",
    bestFor: "Square foot gardens, which are usually about 6 inches deep.",
    parts: [
      { ...COMPOST, name: "Compost, from several sources", share: 1 / 3 },
      // A 2.2 cubic foot compressed bale is sold as loosening to about 4 cubic feet.
      { name: "Peat moss or coco coir, loosened", share: 1 / 3, pack: "2.2 cu ft compressed peat bale", packCubicFeet: 4 },
      { name: "Coarse vermiculite", share: 1 / 3, pack: "4 cu ft bag", packCubicFeet: 4 }
    ]
  },
  {
    slug: "potting-mix-compost",
    name: "Potting mix and compost",
    bestFor: "Beds on a patio, driveway, or other hard surface.",
    parts: [
      { name: "Soilless potting mix", share: 1 / 2, pack: "2 cu ft bag", packCubicFeet: 2 },
      { ...COMPOST, share: 1 / 2 }
    ]
  }
];
